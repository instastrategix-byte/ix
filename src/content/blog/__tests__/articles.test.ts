/// <reference types="vite/client" />
import { describe, expect, it } from "vitest";
import type { Article, ArticleBlock } from "../types";
import { BLOG_CATEGORIES } from "../types";
import { catalog, catalogSlugs } from "../catalog";
import { tools } from "@/data/tools";
import { services } from "@/data/services";
import { articleText, countWords } from "../utils";

const modules = import.meta.glob<{ article: Article }>("../articles/*.ts", { eager: true });
const entries = Object.entries(modules).map(([path, mod]) => ({ file: path.split("/").pop()!.replace(/\.ts$/, ""), article: mod.article }));
const articles = entries.map((e) => e.article);

const toolSlugs = new Set(tools.map((t) => t.slug));
const serviceSlugs = new Set(services.map((s) => s.slug));
const STATIC_ROUTES = new Set(["/", "/about", "/services", "/industries", "/portfolio", "/case-studies", "/pricing", "/blog", "/resources", "/careers", "/contact", "/tools"]);

function isValidInternal(href: string): boolean {
  const path = href.split("#")[0].split("?")[0];
  if (STATIC_ROUTES.has(path)) return true;
  const [, section, slug, extra] = path.split("/");
  if (extra !== undefined) return false;
  if (section === "blog") return catalogSlugs.has(slug);
  if (section === "tools") return toolSlugs.has(slug);
  if (section === "services") return serviceSlugs.has(slug);
  return false;
}

function blockStrings(b: ArticleBlock): string[] {
  switch (b.type) {
    case "p": case "h2": case "h3": return [b.text];
    case "ul": case "ol": return b.items;
    case "callout": return [b.title ?? "", b.text];
    case "answer": return [b.question, b.text];
    case "quote": return [b.text, b.cite];
    case "table": return [b.caption ?? "", ...b.head, ...b.rows.flat()];
    case "steps": return [b.title ?? "", ...b.items.flatMap((i) => [i.title, i.text])];
    case "flow": return [b.title ?? "", ...b.items];
    case "compare": return [b.title ?? "", b.left.label, ...b.left.items, b.right.label, ...b.right.items];
  }
}

function allStrings(a: Article): string[] {
  return [
    a.title, a.excerpt, ...a.takeaways, ...a.intro, ...a.body.flatMap(blockStrings),
    ...a.faqs.flatMap((f) => [f.question, f.answer]), ...a.conclusion,
  ];
}

const ISO = /^\d{4}-\d{2}-\d{2}$/;

describe.each(entries)("article: $file", ({ file, article: a }) => {
  const plan = catalog.find((c) => c.slug === a.slug);

  it("matches the editorial plan", () => {
    expect(a.slug).toBe(file);
    expect(plan, `slug ${a.slug} is not in the catalog`).toBeDefined();
    expect(a.category).toBe(plan!.category);
    expect(BLOG_CATEGORIES).toContain(a.category);
    expect(a.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("has complete SEO metadata", () => {
    expect(a.metaTitle.length, `metaTitle "${a.metaTitle}"`).toBeLessThanOrEqual(60);
    expect(a.metaTitle.length).toBeGreaterThanOrEqual(25);
    expect(a.metaDescription.length, `metaDescription length ${a.metaDescription.length}`).toBeGreaterThanOrEqual(110);
    expect(a.metaDescription.length, `metaDescription length ${a.metaDescription.length}`).toBeLessThanOrEqual(165);
    expect(a.primaryKeyword.trim()).not.toBe("");
    expect(a.relatedKeywords.length).toBeGreaterThanOrEqual(4);
    expect(a.datePublished).toMatch(ISO);
    expect(a.dateModified).toMatch(ISO);
    expect(a.dateModified >= a.datePublished).toBe(true);
    expect(a.excerpt.length).toBeLessThanOrEqual(260);
  });

  it("has a sound structure", () => {
    expect(a.intro.length).toBeGreaterThanOrEqual(2);
    expect(a.body[0].type).toBe("h2");
    expect(a.body.filter((b) => b.type === "h2").length).toBeGreaterThanOrEqual(5);
    expect(a.takeaways.length).toBeGreaterThanOrEqual(3);
    expect(a.takeaways.length).toBeLessThanOrEqual(5);
    expect(a.faqs.length).toBeGreaterThanOrEqual(3);
    expect(a.conclusion.length).toBeGreaterThanOrEqual(1);
    const h2Texts = a.body.filter((b) => b.type === "h2").map((b) => (b as { text: string }).text.toLowerCase());
    expect(new Set(h2Texts).size).toBe(h2Texts.length);
    expect(h2Texts).not.toContain("conclusion"); // rendered automatically
    expect(h2Texts.some((h) => /faq|frequently asked/.test(h))).toBe(false); // rendered automatically
    for (const b of a.body) {
      if (b.type === "table") for (const row of b.rows) expect(row.length).toBe(b.head.length);
    }
  });

  it("is a substantial, original article (1,100–2,300 words)", () => {
    const words = countWords(articleText(a));
    expect(words, `${a.slug} has ${words} words`).toBeGreaterThanOrEqual(1100);
    expect(words, `${a.slug} has ${words} words`).toBeLessThanOrEqual(2300);
  });

  it("contains no placeholder text", () => {
    const text = allStrings(a).join("\n");
    expect(text).not.toMatch(/lorem ipsum|\[citation needed\]|\binsert [a-z ]{1,30} here\b|placeholder (text|paragraph|copy) (goes )?here/i);
    expect(text).not.toMatch(/\bTODO\b|\bTBD\b|\bXX%|\bX{2,}\b/);
    expect(text).not.toMatch(/^#+\s/m);
  });

  it("links only to routes that exist", () => {
    const links = Array.from(allStrings(a).join("\n").matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)).map((m) => m[2]);
    expect(links.length, "needs contextual links").toBeGreaterThanOrEqual(4);
    for (const href of links) {
      if (href.startsWith("/")) expect(isValidInternal(href), `broken internal link ${href}`).toBe(true);
      else expect(href, `external links must be https: ${href}`).toMatch(/^https:\/\//);
    }
    expect(links.some((h) => h.startsWith("/services/")), "link to at least one service").toBe(true);
    expect(links.some((h) => h.startsWith("/blog/")), "link to at least one article").toBe(true);
  });

  it("references real related content", () => {
    expect(a.related.length).toBeGreaterThanOrEqual(3);
    for (const s of a.related) {
      expect(catalogSlugs.has(s), `related ${s}`).toBe(true);
      expect(s).not.toBe(a.slug);
    }
    expect(a.services.length).toBeGreaterThanOrEqual(1);
    for (const s of a.services) expect(serviceSlugs.has(s), `service ${s}`).toBe(true);
    for (const t of a.tools) expect(toolSlugs.has(t), `tool ${t}`).toBe(true);
  });

  it("cites real-looking sources", () => {
    expect(a.sources.length).toBeGreaterThanOrEqual(3);
    for (const s of a.sources) {
      expect(s.url).toMatch(/^https:\/\/[^\s]+\.[a-z]{2,}/);
      expect(s.title.trim()).not.toBe("");
      expect(s.publisher.trim()).not.toBe("");
      if (s.date) expect(s.date).toMatch(/^\d{4}(-\d{2}(-\d{2})?)?$/);
    }
    expect(new Set(a.sources.map((s) => s.url)).size).toBe(a.sources.length);
  });
});

describe("library", () => {
  it("has unique titles, meta and keywords", () => {
    for (const key of ["slug", "title", "metaTitle", "metaDescription", "primaryKeyword"] as const) {
      const values = articles.map((a) => a[key].toLowerCase());
      const dupes = values.filter((v, i) => values.indexOf(v) !== i);
      expect(dupes, `duplicate ${key}`).toEqual([]);
    }
  });

  it("does not repeat sentences across articles", () => {
    const seen = new Map<string, string>();
    const dupes: string[] = [];
    for (const a of articles) {
      const sentences = new Set(
        allStrings(a)
          .join(" ")
          .split(/(?<=[.!?])\s+/)
          .map((s) => s.toLowerCase().replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[^a-z0-9 ]/g, "").trim())
          .filter((s) => s.split(" ").length >= 12)
      );
      for (const s of sentences) {
        const other = seen.get(s);
        if (other && other !== a.slug) dupes.push(`${a.slug} ↔ ${other}: ${s.slice(0, 80)}`);
        else seen.set(s, a.slug);
      }
    }
    expect(dupes).toEqual([]);
  });

  it("covers the full plan of 50 articles", () => {
    const missing = catalog.filter((c) => !articles.some((a) => a.slug === c.slug)).map((c) => c.slug);
    expect(missing).toEqual([]);
    expect(articles).toHaveLength(50);
  });
});
