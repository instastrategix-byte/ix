/**
 * Small, strict XML well-formedness parser. It supports the subset of XML
 * used by sitemaps (declaration, processing instructions, comments, CDATA,
 * elements, attributes, the five predefined entities and character
 * references) and reports the first fatal error with a line and column.
 * DOCTYPE declarations are rejected — sitemaps must not use them.
 */

export type XmlElement = {
  name: string;
  attributes: Record<string, string>;
  children: XmlElement[];
  text: string;
  line: number;
};

export class XmlParseError extends Error {
  constructor(message: string, public line: number, public column: number) {
    super(message);
    this.name = "XmlParseError";
  }
}

const NAME_START = /[A-Za-z_:À-￿]/;
const NAME_CHAR = /[A-Za-z0-9_:.\-·À-￿]/;
const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

export function parseXml(source: string): XmlElement {
  const src = source.replace(/^﻿/, "");
  let pos = 0;
  let line = 1;
  let lineStart = 0;

  const fail = (message: string): never => {
    throw new XmlParseError(message, line, pos - lineStart + 1);
  };
  const advance = (n: number) => {
    for (let i = 0; i < n; i++) {
      if (src.charCodeAt(pos) === 10) {
        line++;
        lineStart = pos + 1;
      }
      pos++;
    }
  };
  const startsWith = (s: string) => src.startsWith(s, pos);
  const skipWs = () => {
    while (pos < src.length && /\s/.test(src[pos])) advance(1);
  };
  const readUntil = (end: string, what: string) => {
    const idx = src.indexOf(end, pos);
    if (idx === -1) fail(`Unterminated ${what}.`);
    const value = src.slice(pos, idx);
    advance(idx - pos + end.length);
    return value;
  };
  const readName = () => {
    if (pos >= src.length || !NAME_START.test(src[pos])) fail(`Expected a name but found “${src[pos] ?? "end of file"}”.`);
    const start = pos;
    while (pos < src.length && NAME_CHAR.test(src[pos])) advance(1);
    return src.slice(start, pos);
  };
  const decode = (raw: string): string =>
    raw.replace(/&([^;\s&<]*)(;?)/g, (match, ref: string, semi: string) => {
      if (!semi) fail(`Unescaped “&” — write it as “&amp;”. Near: “${raw.slice(raw.indexOf(match), raw.indexOf(match) + 30)}”.`);
      if (ref.startsWith("#x")) {
        const cp = parseInt(ref.slice(2), 16);
        if (!/^[0-9a-fA-F]+$/.test(ref.slice(2)) || cp > 0x10ffff) fail(`Invalid character reference “&${ref};”.`);
        return String.fromCodePoint(cp);
      }
      if (ref.startsWith("#")) {
        const cp = parseInt(ref.slice(1), 10);
        if (!/^\d+$/.test(ref.slice(1)) || cp > 0x10ffff) fail(`Invalid character reference “&${ref};”.`);
        return String.fromCodePoint(cp);
      }
      if (!(ref in ENTITIES)) fail(`Undefined entity “&${ref};”. Only &amp; &lt; &gt; &quot; &apos; are predefined in XML.`);
      return ENTITIES[ref];
    });

  const skipMisc = () => {
    for (;;) {
      skipWs();
      if (startsWith("<!--")) {
        advance(4);
        const c = readUntil("-->", "comment");
        if (c.includes("--")) fail("“--” is not allowed inside a comment.");
      } else if (startsWith("<?")) {
        advance(2);
        const target = readName();
        if (target.toLowerCase() === "xml") fail("The XML declaration must be the very first thing in the file (no whitespace or BOM-less text before it).");
        readUntil("?>", "processing instruction");
      } else if (startsWith("<!DOCTYPE")) {
        fail("DOCTYPE declarations are not allowed in sitemaps.");
      } else return;
    }
  };

  // Prolog
  if (startsWith("<?xml")) {
    advance(5);
    const decl = readUntil("?>", "XML declaration");
    if (!/version\s*=\s*["']1\.[0-9]["']/.test(decl)) fail("XML declaration is missing version=\"1.0\".");
    const enc = decl.match(/encoding\s*=\s*["']([^"']+)["']/);
    if (enc && enc[1].toLowerCase() !== "utf-8") fail(`Sitemaps must be UTF-8 encoded; declaration says “${enc[1]}”.`);
  }
  skipMisc();
  if (pos >= src.length) fail("No root element found.");
  if (src[pos] !== "<") fail("Content found before the root element.");

  const parseElement = (): XmlElement => {
    const elementLine = line;
    advance(1); // <
    const name = readName();
    const attributes: Record<string, string> = {};
    for (;;) {
      const hadWs = /\s/.test(src[pos] ?? "");
      skipWs();
      if (startsWith("/>")) {
        advance(2);
        return { name, attributes, children: [], text: "", line: elementLine };
      }
      if (startsWith(">")) {
        advance(1);
        break;
      }
      if (pos >= src.length) fail(`Unterminated start tag <${name}>.`);
      if (!hadWs) fail(`Expected whitespace between attributes in <${name}>.`);
      const attr = readName();
      skipWs();
      if (src[pos] !== "=") fail(`Attribute “${attr}” in <${name}> has no value.`);
      advance(1);
      skipWs();
      const quote = src[pos];
      if (quote !== '"' && quote !== "'") fail(`Attribute “${attr}” value must be quoted.`);
      advance(1);
      const raw = readUntil(quote, `attribute value for “${attr}”`);
      if (raw.includes("<")) fail(`“<” is not allowed in attribute values.`);
      if (attr in attributes) fail(`Duplicate attribute “${attr}” in <${name}>.`);
      attributes[attr] = decode(raw);
    }

    const children: XmlElement[] = [];
    let text = "";
    for (;;) {
      if (pos >= src.length) fail(`Element <${name}> opened on line ${elementLine} is never closed.`);
      if (startsWith("</")) {
        advance(2);
        const close = readName();
        skipWs();
        if (src[pos] !== ">") fail(`Malformed closing tag </${close}.`);
        advance(1);
        if (close !== name) {
          fail(`Mismatched closing tag: expected </${name}> (opened on line ${elementLine}) but found </${close}>.`);
        }
        return { name, attributes, children, text, line: elementLine };
      }
      if (startsWith("<!--")) {
        advance(4);
        readUntil("-->", "comment");
      } else if (startsWith("<![CDATA[")) {
        advance(9);
        text += readUntil("]]>", "CDATA section");
      } else if (startsWith("<?")) {
        advance(2);
        readUntil("?>", "processing instruction");
      } else if (startsWith("<")) {
        children.push(parseElement());
      } else {
        const next = src.indexOf("<", pos);
        const end = next === -1 ? src.length : next;
        const raw = src.slice(pos, end);
        text += decode(raw);
        advance(end - pos);
      }
    }
  };

  const root = parseElement();
  skipMisc();
  if (pos < src.length) fail("Content found after the root element. A document can only have one root.");
  return root;
}

/** Local part of a possibly prefixed name: "image:loc" → "loc". */
export function localName(name: string): string {
  const i = name.indexOf(":");
  return i === -1 ? name : name.slice(i + 1);
}

export function prefixOf(name: string): string {
  const i = name.indexOf(":");
  return i === -1 ? "" : name.slice(0, i);
}
