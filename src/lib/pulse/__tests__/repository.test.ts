import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { pulseRepository, relatedStories, resolveFrontPage, topicSignals } from "../repository";
import { pulseCuration } from "@/content/pulse/curation";
import { pulseArticles, pulseUpdates } from "@/content/pulse";

const articlesDir = fileURLToPath(new URL("../../../content/pulse/articles", import.meta.url));

describe("pulse repository", () => {
  it("indexes every story file (run `npm run pulse:index` after adding one)", () => {
    const files = readdirSync(articlesDir).filter((f) => f.endsWith(".ts")).map((f) => f.slice(0, -3)).sort();
    expect(pulseArticles.map((a) => a.slug).sort()).toEqual(files);
  });

  it("lists stories newest first and finds them by slug", async () => {
    const list = await pulseRepository.listArticles();
    for (let i = 1; i < list.length; i++) expect(list[i - 1].dateModified >= list[i].dateModified).toBe(true);
    expect(await pulseRepository.getArticle(list[0].slug)).toBe(list[0]);
    expect(await pulseRepository.getArticle("does-not-exist")).toBeNull();
  });

  it("lists updates newest announcement first", async () => {
    const list = await pulseRepository.listUpdates();
    for (let i = 1; i < list.length; i++) expect(list[i - 1].date >= list[i].date).toBe(true);
  });

  it("reports no engagement data rather than inventing it", async () => {
    expect(await pulseRepository.getMostRead(5)).toBeNull();
  });

  it("curation references real stories", () => {
    const slugs = new Set(pulseArticles.map((a) => a.slug));
    for (const s of [pulseCuration.lead, ...pulseCuration.secondary, ...pulseCuration.editorsPicks].filter(Boolean)) {
      expect(slugs.has(s!), `curated slug ${s}`).toBe(true);
    }
  });

  it("builds a front page without duplicates and falls back when curation is empty", async () => {
    const list = await pulseRepository.listArticles();
    const front = resolveFrontPage(list, pulseCuration);
    const used = [front.lead!.slug, ...front.secondary.map((a) => a.slug)];
    expect(new Set(used).size).toBe(used.length);
    expect(front.secondary.length).toBe(3);

    const fallback = resolveFrontPage(list, { lead: "missing", secondary: ["also-missing"], editorsPicks: [] });
    expect(fallback.lead?.slug).toBe(list[0].slug);
    expect(fallback.editorsPicks.length).toBeGreaterThan(0);
  });

  it("ranks topic coverage from real stories and updates only", () => {
    const signals = topicSignals(pulseArticles, pulseUpdates);
    for (const s of signals) {
      expect(s.stories).toBe(pulseArticles.filter((a) => a.tags.includes(s.slug)).length);
      expect(s.updates).toBe(pulseUpdates.filter((u) => u.topics.includes(s.slug)).length);
    }
  });

  it("finds related stories excluding the story itself", () => {
    for (const a of pulseArticles) {
      const rel = relatedStories(a, pulseArticles);
      expect(rel.some((r) => r.slug === a.slug)).toBe(false);
      expect(new Set(rel.map((r) => r.slug)).size).toBe(rel.length);
    }
  });
});
