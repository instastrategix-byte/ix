import { localName, parseXml, prefixOf, XmlParseError, type XmlElement } from "./xml";

/**
 * XML sitemap validator based on the sitemaps.org 0.9 protocol and Google's
 * documented sitemap requirements. It checks only the XML supplied — it does
 * not fetch the listed URLs.
 */

export const SITEMAP_NS = "http://www.sitemaps.org/schemas/sitemap/0.9";
export const MAX_URLS = 50_000;
export const MAX_BYTES = 50 * 1024 * 1024;
const CHANGEFREQ = ["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"];

export type SitemapIssue = { level: "error" | "warning" | "info"; message: string; line?: number; url?: string };
export type SitemapEntry = { loc: string; line: number; lastmod?: string; changefreq?: string; priority?: string; valid: boolean };

export type SitemapResult = {
  kind: "urlset" | "sitemapindex" | "unknown";
  entries: SitemapEntry[];
  issues: SitemapIssue[];
  duplicates: { loc: string; lines: number[] }[];
  hosts: string[];
  extensions: string[];
  byteSize: number;
  parseError?: { message: string; line: number; column: number };
};

/** W3C Datetime (the profile of ISO 8601 that sitemaps require). */
export function isW3cDatetime(value: string): boolean {
  const m = value.match(
    /^(\d{4})(?:-(\d{2})(?:-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(Z|[+-]\d{2}:\d{2}))?)?)?$/
  );
  if (!m) return false;
  const [, , mo, d, h, mi, s] = m;
  if (mo && (+mo < 1 || +mo > 12)) return false;
  if (d) {
    const days = new Date(Date.UTC(+m[1], +mo, 0)).getUTCDate();
    if (+d < 1 || +d > days) return false;
  }
  if (h && (+h > 23 || +mi > 59 || (s !== undefined && +s > 59))) return false;
  return true;
}

export function checkLoc(loc: string): { ok: boolean; problems: string[]; host?: string } {
  const problems: string[] = [];
  if (!loc) return { ok: false, problems: ["Empty <loc>."] };
  if (loc.length > 2048) problems.push(`URL is ${loc.length} characters; the maximum is 2,048.`);
  if (/\s/.test(loc)) problems.push("URL contains whitespace — encode spaces as %20.");
  let url: URL;
  try {
    url = new URL(loc);
  } catch {
    return { ok: false, problems: [...problems, "Not a valid absolute URL (include the protocol, e.g. https://)."] };
  }
  if (!/^https?:$/.test(url.protocol)) problems.push(`Protocol “${url.protocol}” is not allowed; use http or https.`);
  if (url.hash) problems.push("URL contains a #fragment, which crawlers ignore — list the URL without it.");
  if (/[^\x21-\x7E]/.test(loc)) problems.push("URL contains non-ASCII characters; sitemaps require them to be percent-encoded.");
  const hard = problems.filter((p) => !p.startsWith("URL contains a #") && !p.startsWith("URL contains non-ASCII"));
  return { ok: hard.length === 0, problems, host: url.host };
}

function childText(el: XmlElement, name: string): { value: string; count: number; line?: number } {
  const matches = el.children.filter((c) => !prefixOf(c.name) && c.name === name);
  return { value: matches[0]?.text ?? "", count: matches.length, line: matches[0]?.line };
}

export function validateSitemap(xml: string): SitemapResult {
  const byteSize = new TextEncoder().encode(xml).length;
  const result: SitemapResult = { kind: "unknown", entries: [], issues: [], duplicates: [], hosts: [], extensions: [], byteSize };

  if (!xml.trim()) {
    result.issues.push({ level: "error", message: "No XML supplied." });
    return result;
  }
  if (byteSize > MAX_BYTES) {
    result.issues.push({ level: "error", message: "Sitemap exceeds 50 MB uncompressed. Split it and use a sitemap index." });
  }

  let root: XmlElement;
  try {
    root = parseXml(xml);
  } catch (e) {
    if (e instanceof XmlParseError) {
      result.parseError = { message: e.message, line: e.line, column: e.column };
      result.issues.push({ level: "error", message: `XML is not well-formed: ${e.message}`, line: e.line });
      return result;
    }
    throw e;
  }

  if (!/^\s*<\?xml/.test(xml.replace(/^﻿/, ""))) {
    result.issues.push({ level: "info", message: "No XML declaration. It is optional, but <?xml version=\"1.0\" encoding=\"UTF-8\"?> is conventional." });
  }

  const rootLocal = localName(root.name);
  if (prefixOf(root.name)) {
    result.issues.push({ level: "warning", message: `Root element uses a prefix (“${root.name}”). Use the default namespace for sitemap elements.`, line: root.line });
  }
  if (rootLocal !== "urlset" && rootLocal !== "sitemapindex") {
    result.issues.unshift({ level: "error", message: `Root element must be <urlset> or <sitemapindex>, found <${root.name}>.`, line: root.line });
    return result;
  }
  result.kind = rootLocal;
  const ns = root.attributes.xmlns;
  if (!ns) {
    result.issues.push({ level: "error", message: `Missing xmlns="${SITEMAP_NS}" on <${rootLocal}>.`, line: root.line });
  } else if (ns.replace(/\/$/, "") !== SITEMAP_NS) {
    result.issues.push({ level: "error", message: `Wrong namespace “${ns}”. It must be exactly ${SITEMAP_NS}.`, line: root.line });
  } else if (ns !== SITEMAP_NS) {
    result.issues.push({ level: "warning", message: "Namespace has a trailing slash; use the exact value without it.", line: root.line });
  }
  result.extensions = Object.keys(root.attributes)
    .filter((a) => a.startsWith("xmlns:"))
    .map((a) => a.slice(6));

  const itemName = rootLocal === "urlset" ? "url" : "sitemap";
  const seen = new Map<string, number[]>();
  const hosts = new Set<string>();
  let googleIgnoredWarned = false;

  for (const child of root.children) {
    if (prefixOf(child.name)) continue;
    if (child.name !== itemName) {
      result.issues.push({ level: "error", message: `Unexpected <${child.name}> inside <${rootLocal}>; only <${itemName}> is allowed.`, line: child.line });
      continue;
    }
    const loc = childText(child, "loc");
    const rawLoc = loc.value;
    const trimmed = rawLoc.trim();
    const entry: SitemapEntry = { loc: trimmed, line: child.line, valid: true };

    if (loc.count === 0) {
      result.issues.push({ level: "error", message: `<${itemName}> is missing its required <loc>.`, line: child.line });
      entry.valid = false;
    } else {
      if (loc.count > 1) {
        result.issues.push({ level: "error", message: `<${itemName}> has ${loc.count} <loc> elements; exactly one is allowed.`, line: child.line });
        entry.valid = false;
      }
      if (rawLoc !== trimmed && trimmed) {
        result.issues.push({ level: "warning", message: "Leading/trailing whitespace inside <loc>.", line: loc.line, url: trimmed });
      }
      const check = checkLoc(trimmed);
      for (const p of check.problems) {
        result.issues.push({ level: check.ok ? "warning" : "error", message: p, line: loc.line, url: trimmed || undefined });
      }
      if (!check.ok) entry.valid = false;
      if (check.host) hosts.add(check.host);
      if (trimmed) seen.set(trimmed, [...(seen.get(trimmed) ?? []), child.line]);
    }

    const lastmod = childText(child, "lastmod");
    if (lastmod.count) {
      entry.lastmod = lastmod.value.trim();
      if (!isW3cDatetime(entry.lastmod)) {
        result.issues.push({ level: "error", message: `Invalid <lastmod> “${entry.lastmod}”. Use W3C Datetime, e.g. 2026-03-14 or 2026-03-14T09:30:00+00:00.`, line: lastmod.line, url: trimmed });
      } else if (Date.parse(entry.lastmod.length === 4 ? `${entry.lastmod}-01-01` : entry.lastmod) > Date.now() + 86_400_000) {
        result.issues.push({ level: "warning", message: `<lastmod> ${entry.lastmod} is in the future.`, line: lastmod.line, url: trimmed });
      }
    }

    if (itemName === "url") {
      const cf = childText(child, "changefreq");
      if (cf.count) {
        entry.changefreq = cf.value.trim();
        if (!CHANGEFREQ.includes(entry.changefreq)) {
          result.issues.push({ level: "error", message: `Invalid <changefreq> “${entry.changefreq}”. Allowed: ${CHANGEFREQ.join(", ")}.`, line: cf.line, url: trimmed });
        }
      }
      const pr = childText(child, "priority");
      if (pr.count) {
        entry.priority = pr.value.trim();
        const n = Number(entry.priority);
        if (!/^(0(\.\d+)?|1(\.0+)?)$/.test(entry.priority) || Number.isNaN(n)) {
          result.issues.push({ level: "error", message: `Invalid <priority> “${entry.priority}”. It must be a number from 0.0 to 1.0.`, line: pr.line, url: trimmed });
        }
      }
      if ((cf.count || pr.count) && !googleIgnoredWarned) {
        googleIgnoredWarned = true;
        result.issues.push({ level: "info", message: "Google ignores <changefreq> and <priority>. They are valid but optional." });
      }
    }

    for (const el of child.children) {
      if (prefixOf(el.name)) continue;
      const allowed = itemName === "url" ? ["loc", "lastmod", "changefreq", "priority"] : ["loc", "lastmod"];
      if (!allowed.includes(el.name)) {
        result.issues.push({ level: "error", message: `<${el.name}> is not a valid child of <${itemName}>.`, line: el.line, url: trimmed });
      }
    }
    result.entries.push(entry);
  }

  if (result.entries.length === 0) {
    result.issues.push({ level: "error", message: `<${rootLocal}> contains no <${itemName}> entries.`, line: root.line });
  }
  if (result.entries.length > MAX_URLS) {
    result.issues.push({ level: "error", message: `${result.entries.length.toLocaleString()} entries — the limit is 50,000 per file.` });
  }
  result.duplicates = Array.from(seen.entries())
    .filter(([, lines]) => lines.length > 1)
    .map(([loc, lines]) => ({ loc, lines }));
  for (const d of result.duplicates) {
    result.issues.push({ level: "warning", message: `Duplicate URL listed ${d.lines.length} times (lines ${d.lines.join(", ")}).`, line: d.lines[1], url: d.loc });
  }
  result.hosts = Array.from(hosts);
  if (result.hosts.length > 1) {
    result.issues.push({ level: "warning", message: `URLs span ${result.hosts.length} hosts (${result.hosts.slice(0, 4).join(", ")}${result.hosts.length > 4 ? "…" : ""}). A sitemap should normally list URLs from the host it is served on (protocol and www must match too).` });
  }
  const protocols = new Set(result.entries.map((e) => e.loc.split(":")[0]).filter((p) => p === "http" || p === "https"));
  if (protocols.size > 1) {
    result.issues.push({ level: "warning", message: "Both http:// and https:// URLs are listed. List only the canonical protocol." });
  }

  const order = { error: 0, warning: 1, info: 2 } as const;
  result.issues.sort((a, b) => order[a.level] - order[b.level] || (a.line ?? 0) - (b.line ?? 0));
  return result;
}
