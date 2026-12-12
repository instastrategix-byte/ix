/// <reference types="vite/client" />
import { describe, expect, it } from "vitest";
import type { LocationPage } from "../types";
import { markets, marketById } from "../markets";
import { coreServiceSlugs } from "@/data/services";
import { locations } from "..";

const modules = import.meta.glob<{ location: LocationPage }>("../*.ts", { eager: true });
const entries = Object.entries(modules)
  .filter(([path]) => !/\/(types|index|markets)\.ts$/.test(path))
  .map(([path, mod]) => ({ file: path.split("/").pop()!.replace(/\.ts$/, ""), page: mod.location }));

const core = new Set<string>(coreServiceSlugs);

/** Text written for this page only (template text is excluded). */
function pageText(p: LocationPage): string[] {
  return [
    p.headline,
    p.intro,
    p.context.heading,
    ...p.context.paragraphs,
    ...p.sectors.flatMap((s) => [s.name, s.note]),
    ...p.services.map((s) => s.why),
    ...p.considerations.flatMap((c) => [c.title, c.body]),
    ...p.faqs.flatMap((f) => [f.question, f.answer]),
  ];
}

const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);

function shingles(text: string, n = 6): Set<string> {
  const w = words(text);
  const out = new Set<string>();
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" "));
  return out;
}

/** Claims we must not make without evidence. */
const BANNED = [
  { re: /\d+(\.\d+)?\s?%/, why: "percentage claim" },
  { re: /\b(we|our team|instastrategix) (can )?guarantee/i, why: "guarantee" },
  { re: /\bguaranteed\b/i, why: "guarantee" },
  { re: /\b(#1|number one|no\. ?1|top-rated|leading agency|best agency|award-winning|world-class|best-in-class)\b/i, why: "superlative" },
  { re: /\b\d[\d,]*\+?\s(clients|brands|businesses we|projects|websites|campaigns|customers)\b/i, why: "volume claim" },
  { re: /\b(million|billion|crore|lakh)\b/i, why: "unsourced figure" },
  { re: /\b(lorem|ipsum|TODO|TBD|\[insert)/i, why: "placeholder" },
  { re: /[£$€₹]\s?\d|\b(AED|INR|CAD|USD|GBP)\s?\d/, why: "price (pricing lives on /pricing)" },
  { re: /\b(our|we have an?) (\w+ )?(office|studio|branch|headquarters|hq)\b/i, why: "office claim" },
  { re: /\b(headquartered|located in|based in)\b/i, why: "location claim" },
  { re: /\bour (local )?\w* ?team (in|on the ground)\b/i, why: "local team claim" },
];

describe("location pages", () => {
  it("has 20 pages, 4 per market", () => {
    expect(entries).toHaveLength(20);
    for (const m of markets) expect(entries.filter((e) => e.page.market === m.id), m.id).toHaveLength(4);
  });

  it("registry lists every file once", () => {
    expect(locations.map((l) => l.slug).sort()).toEqual(entries.map((e) => e.page.slug).sort());
  });

  it("titles, descriptions and headlines are unique", () => {
    for (const key of ["metaTitle", "metaDescription", "headline", "city"] as const) {
      const vals = entries.map((e) => e.page[key]);
      expect(new Set(vals).size, key).toBe(vals.length);
    }
  });

  it("no two pages are near-duplicates", () => {
    const sets = entries.map((e) => ({ slug: e.page.slug, s: shingles(pageText(e.page).join(" ")) }));
    for (let i = 0; i < sets.length; i++) {
      for (let j = i + 1; j < sets.length; j++) {
        const a = sets[i].s;
        const b = sets[j].s;
        let inter = 0;
        a.forEach((x) => b.has(x) && inter++);
        const jaccard = inter / (a.size + b.size - inter);
        expect(jaccard, `${sets[i].slug} vs ${sets[j].slug}`).toBeLessThan(0.06);
      }
    }
  });

  it("no sentence is reused across pages", () => {
    const seen = new Map<string, string>();
    for (const { page } of entries) {
      for (const t of pageText(page)) {
        for (const sentence of t.split(/(?<=[.!?])\s+/)) {
          const key = words(sentence).join(" ");
          if (words(sentence).length < 9) continue;
          const prev = seen.get(key);
          expect(prev === undefined || prev === page.slug, `"${sentence}" in ${prev} and ${page.slug}`).toBe(true);
          seen.set(key, page.slug);
        }
      }
    }
  });

  for (const { file, page: p } of entries) {
    describe(p.slug, () => {
      it("slug and file name", () => {
        expect(p.slug).toMatch(/^digital-marketing-agency-[a-z]+(-[a-z]+)*$/);
        expect(p.slug).toBe(`digital-marketing-agency-${file}`);
        expect(marketById.has(p.market)).toBe(true);
      });

      it("metadata lengths", () => {
        expect(p.metaTitle.length, p.metaTitle).toBeGreaterThanOrEqual(30);
        expect(p.metaTitle.length, p.metaTitle).toBeLessThanOrEqual(60);
        expect(p.metaTitle).toContain(p.city);
        expect(p.metaTitle).not.toMatch(/instastrategix/i);
        expect(p.metaDescription.length, p.metaDescription).toBeGreaterThanOrEqual(110);
        expect(p.metaDescription.length, p.metaDescription).toBeLessThanOrEqual(160);
        expect(p.metaDescription).toContain(p.city);
        expect(p.headline.length, p.headline).toBeLessThanOrEqual(70);
        expect(p.headline).toContain(p.city);
      });

      it("section sizes", () => {
        expect(p.context.paragraphs.length).toBeGreaterThanOrEqual(2);
        expect(p.context.paragraphs.length).toBeLessThanOrEqual(3);
        expect(p.sectors.length).toBeGreaterThanOrEqual(4);
        expect(p.sectors.length).toBeLessThanOrEqual(6);
        expect(p.services.length).toBeGreaterThanOrEqual(4);
        expect(p.services.length).toBeLessThanOrEqual(6);
        expect(p.considerations.length).toBeGreaterThanOrEqual(3);
        expect(p.considerations.length).toBeLessThanOrEqual(4);
        expect(p.faqs.length).toBeGreaterThanOrEqual(4);
        expect(p.faqs.length).toBeLessThanOrEqual(6);
        expect(p.languages.length).toBeGreaterThanOrEqual(1);
      });

      it("enough unique copy", () => {
        expect(words(pageText(p).join(" ")).length).toBeGreaterThanOrEqual(650);
      });

      it("services are real and not repeated", () => {
        for (const s of p.services) expect(core.has(s.slug), s.slug).toBe(true);
        expect(new Set(p.services.map((s) => s.slug)).size).toBe(p.services.length);
      });

      it("valid IANA time zone", () => {
        expect(() => new Intl.DateTimeFormat("en", { timeZone: p.timeZone })).not.toThrow();
      });

      it("no unsupported claims", () => {
        const teamBased = marketById.get(p.market)!.teamBased;
        // India pages may say exactly "our team is based in India" and nothing more specific.
        const text = pageText(p)
          .join("\n")
          .replace(teamBased ? /\b(our )?team is based in India\b/gi : /$^/, "");
        for (const { re, why } of BANNED) {
          const m = text.match(re);
          expect(m, `${why}: "${m?.[0]}"`).toBeNull();
        }
        if (!teamBased) expect(text).not.toMatch(/\bindia\b/i);
      });

      it("answers the office question honestly", () => {
        const office = p.faqs.find((f) => /office/i.test(f.question));
        expect(office, "needs an FAQ about having an office").toBeDefined();
        expect(office!.answer).toMatch(/^No\b/);
        expect(office!.answer).toMatch(/remote/i);
      });
    });
  }
});
