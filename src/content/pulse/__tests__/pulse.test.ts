/// <reference types="vite/client" />
import { describe, expect, it } from "vitest";
import type { ArticleBlock, PulseArticle, PulseUpdate } from "../types";
import { PULSE_CATEGORIES, PULSE_FORMATS, PULSE_TOPICS, authorById } from "../taxonomy";
import { catalogSlugs as blogSlugs } from "@/content/blog/catalog";
import { tools } from "@/data/tools";
import { services } from "@/data/services";
import { countWords, plainText } from "@/content/blog/utils";

const articleModules = import.meta.glob<{ article: PulseArticle }>("../articles/*.ts", { eager: true });
const updateModules = import.meta.glob<{ updates: PulseUpdate[] }>("../updates/*.ts", { eager: true });

const entries = Object.entries(articleModules).map(([path, mod]) => ({ file: path.split("/").pop()!.replace(/\.ts$/, ""), article: mod.article }));
const articles = entries.map((e) => e.article);
const updates = Object.values(updateModules).flatMap((m) => m.updates);

/** Today in the editorial calendar; nothing may be dated after it. */
const TODAY = new Date().toISOString().slice(0, 10);
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const pulseSlugs = new Set(articles.map((a) => a.slug));
const categorySlugs = new Set(PULSE_CATEGORIES.map((c) => c.slug));
const topicSlugs = new Set(PULSE_TOPICS.map((t) => t.slug));
const toolSlugs = new Set(tools.map((t) => t.slug));
const serviceSlugs = new Set(services.map((s) => s.slug));
const STATIC_ROUTES = new Set(["/", "/about", "/services", "/industries", "/portfolio", "/case-studies", "/pricing", "/blog", "/resources", "/careers", "/contact", "/tools", "/digital-pulse"]);

function isValidInternal(href: string): boolean {
  const path = href.split("#")[0].split("?")[0];
  if (STATIC_ROUTES.has(path)) return true;
  const parts = path.split("/");
  if (parts[1] === "digital-pulse" && parts[2] === "category") return parts.length === 4 && categorySlugs.has(parts[3] as never);
  if (parts.length !== 3) return false;
  const [, section, slug] = parts;
  if (section === "blog") return blogSlugs.has(slug);
  if (section === "tools") return toolSlugs.has(slug);
  if (section === "services") return serviceSlugs.has(slug);
  if (section === "digital-pulse") return pulseSlugs.has(slug);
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

function allStrings(a: PulseArticle): string[] {
  return [a.headline, a.subtitle, ...a.takeaways, ...a.intro, ...a.body.flatMap(blockStrings), ...(a.faqs ?? []).flatMap((f) => [f.question, f.answer])];
}

function readerWords(a: PulseArticle): number {
  return countWords(plainText([...a.intro, ...a.body.flatMap(blockStrings), ...(a.faqs ?? []).flatMap((f) => [f.question, f.answer])].join("\n")));
}

function checkSource(s: PulseUpdate["source"]) {
  expect(s.url).toMatch(/^https:\/\/[^\s]+\.[a-z]{2,}/);
  expect(s.title.trim()).not.toBe("");
  expect(s.publisher.trim()).not.toBe("");
  expect(["primary", "secondary"]).toContain(s.kind);
  if (s.date) {
    expect(s.date).toMatch(/^\d{4}(-\d{2}(-\d{2})?)?$/);
    expect(s.date <= TODAY, `source dated in the future: ${s.date}`).toBe(true);
  }
}

describe.each(entries)("pulse article: $file", ({ file, article: a }) => {
  it("has a valid identity and taxonomy", () => {
    expect(a.slug).toBe(file);
    expect(a.slug).toMatch(SLUG);
    expect(categorySlugs.has(a.category)).toBe(true);
    expect(Object.keys(PULSE_FORMATS)).toContain(a.format);
    expect(authorById.has(a.author)).toBe(true);
    expect(a.tags.length).toBeGreaterThanOrEqual(2);
    expect(a.tags.length).toBeLessThanOrEqual(5);
    for (const t of a.tags) expect(topicSlugs.has(t), `unknown topic ${t}`).toBe(true);
  });

  it("has complete metadata and honest dates", () => {
    expect(a.metaTitle.length, `metaTitle "${a.metaTitle}"`).toBeLessThanOrEqual(60);
    expect(a.metaTitle.length).toBeGreaterThanOrEqual(25);
    expect(a.metaDescription.length, `metaDescription length ${a.metaDescription.length}`).toBeGreaterThanOrEqual(110);
    expect(a.metaDescription.length, `metaDescription length ${a.metaDescription.length}`).toBeLessThanOrEqual(165);
    expect(a.subtitle.length).toBeLessThanOrEqual(240);
    for (const d of [a.datePublished, a.dateModified, a.verification.checkedOn]) {
      expect(d).toMatch(ISO);
      expect(d <= TODAY, `dated in the future: ${d}`).toBe(true);
    }
    expect(a.dateModified >= a.datePublished).toBe(true);
    expect(["verified", "developing"]).toContain(a.verification.status);
    if (a.verification.status === "developing") expect(a.verification.note?.trim()).toBeTruthy();
  });

  it("has a sound structure", () => {
    expect(a.intro.length).toBeGreaterThanOrEqual(1);
    expect(a.body[0].type).toBe("h2");
    expect(a.body.filter((b) => b.type === "h2").length).toBeGreaterThanOrEqual(3);
    expect(a.takeaways.length).toBeGreaterThanOrEqual(3);
    expect(a.takeaways.length).toBeLessThanOrEqual(5);
    const h2 = a.body.filter((b) => b.type === "h2").map((b) => (b as { text: string }).text.toLowerCase());
    expect(new Set(h2).size).toBe(h2.length);
    expect(h2.some((h) => /^(conclusion|sources|faq|frequently asked)/.test(h))).toBe(false);
    for (const b of a.body) if (b.type === "table") for (const row of b.rows) expect(row.length).toBe(b.head.length);
  });

  it("is a substantial piece (700–1,900 words)", () => {
    const words = readerWords(a);
    expect(words, `${a.slug} has ${words} words`).toBeGreaterThanOrEqual(700);
    expect(words, `${a.slug} has ${words} words`).toBeLessThanOrEqual(1900);
  });

  it("contains no placeholder text", () => {
    const text = allStrings(a).join("\n");
    expect(text).not.toMatch(/lorem ipsum|\[citation needed\]|\binsert [a-z ]{1,30} here\b|placeholder (text|paragraph|copy) (goes )?here/i);
    expect(text).not.toMatch(/\bTODO\b|\bTBD\b|\bXX%|\bX{2,}\b/);
  });

  it("links only to routes that exist", () => {
    const links = Array.from(allStrings(a).join("\n").matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)).map((m) => m[2]);
    expect(links.length, "needs contextual links").toBeGreaterThanOrEqual(3);
    for (const href of links) {
      if (href.startsWith("/")) expect(isValidInternal(href), `broken internal link ${href}`).toBe(true);
      else expect(href, `external links must be https: ${href}`).toMatch(/^https:\/\//);
    }
  });

  it("references real related content", () => {
    for (const s of a.relatedPulse) {
      expect(pulseSlugs.has(s), `relatedPulse ${s}`).toBe(true);
      expect(s).not.toBe(a.slug);
    }
    expect(a.relatedBlog.length).toBeGreaterThanOrEqual(1);
    for (const s of a.relatedBlog) expect(blogSlugs.has(s), `relatedBlog ${s}`).toBe(true);
    expect(a.services.length).toBeGreaterThanOrEqual(1);
    for (const s of a.services) expect(serviceSlugs.has(s), `service ${s}`).toBe(true);
    for (const t of a.tools) expect(toolSlugs.has(t), `tool ${t}`).toBe(true);
  });

  it("is attributed to real sources, including a primary one", () => {
    expect(a.sources.length).toBeGreaterThanOrEqual(3);
    a.sources.forEach(checkSource);
    expect(a.sources.some((s) => s.kind === "primary"), "needs a primary source").toBe(true);
    expect(new Set(a.sources.map((s) => s.url)).size).toBe(a.sources.length);
  });
});

describe("verified updates wire", () => {
  it.each(updates.map((u) => [u.id, u] as const))("%s is dated, attributed and primary-sourced", (_id, u) => {
    expect(u.id).toMatch(SLUG);
    expect(u.date).toMatch(ISO);
    expect(u.verifiedOn).toMatch(ISO);
    expect(u.date <= TODAY).toBe(true);
    expect(u.verifiedOn <= TODAY).toBe(true);
    expect(u.verifiedOn >= u.date).toBe(true);
    expect(categorySlugs.has(u.category)).toBe(true);
    for (const t of u.topics) expect(topicSlugs.has(t), `unknown topic ${t}`).toBe(true);
    expect(u.headline.length).toBeLessThanOrEqual(110);
    expect(u.summary.length).toBeLessThanOrEqual(320);
    checkSource(u.source);
    expect(u.source.kind).toBe("primary");
    if (u.articleSlug) expect(pulseSlugs.has(u.articleSlug)).toBe(true);
  });

  it("has unique ids", () => {
    const ids = updates.map((u) => u.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("pulse library", () => {
  it("has unique slugs, headlines and metadata", () => {
    for (const key of ["slug", "headline", "metaTitle", "metaDescription"] as const) {
      const values = articles.map((a) => a[key].toLowerCase());
      const dupes = values.filter((v, i) => values.indexOf(v) !== i);
      expect(dupes, `duplicate ${key}`).toEqual([]);
    }
  });

  it("does not collide with blog slugs", () => {
    for (const a of articles) expect(blogSlugs.has(a.slug), `${a.slug} is also a blog slug`).toBe(false);
  });

  it("does not repeat sentences across stories", () => {
    const seen = new Map<string, string>();
    const dupes: string[] = [];
    for (const a of articles) {
      const sentences = new Set(
        allStrings(a)
          .join(" ")
          .split(/(?<=[.!?])\s+/)
          .map((s) => plainText(s).toLowerCase().replace(/[^a-z0-9 ]/g, "").trim())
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

  it("covers every category", () => {
    if (articles.length < PULSE_CATEGORIES.length) return; // while the desk is still being filled
    for (const c of PULSE_CATEGORIES) expect(articles.some((a) => a.category === c.slug), `no stories in ${c.slug}`).toBe(true);
  });
});
