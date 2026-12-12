/// <reference types="vite/client" />
import { describe, expect, it } from "vitest";
import type { ServiceDetail } from "../types";
import { services } from "@/data/services";
import { tools } from "@/data/tools";
import { catalogSlugs as blogSlugs } from "@/content/blog/catalog";

const modules = import.meta.glob<{ service: ServiceDetail }>("../*.ts", { eager: true });
const entries = Object.entries(modules)
  .filter(([path]) => !/\/(types|index)\.ts$/.test(path))
  .map(([path, mod]) => ({ file: path.split("/").pop()!.replace(/\.ts$/, ""), service: mod.service }));

const serviceSlugs = new Set(services.map((s) => s.slug));
const toolSlugs = new Set(tools.map((t) => t.slug));

function allText(s: ServiceDetail): string {
  return [
    s.headline,
    s.standfirst,
    ...s.overview,
    ...s.signals,
    ...s.audience.flatMap((a) => [a.title, a.description]),
    ...s.notFor,
    ...s.deliverables.flatMap((d) => [d.title, d.description, ...d.items]),
    ...s.process.flatMap((p) => [p.title, p.timing, p.description, ...p.outputs]),
    ...s.metrics.flatMap((m) => [m.name, m.why]),
    ...s.engagements.flatMap((e) => [e.name, e.description, e.timeline, e.bestFor]),
    ...s.faqs.flatMap((f) => [f.question, f.answer]),
  ].join("\n");
}

/** Claims we must not make without evidence. */
const BANNED = [
  { re: /\d+(\.\d+)?\s?%/, why: "percentage claim" },
  { re: /\b(we|our team|instastrategix) (can )?guarantee/i, why: "guarantee" },
  { re: /\bguaranteed (results|rankings|leads|roi|revenue|traffic|sales)\b(?! is| are|\.)/i, why: "guarantee" },
  { re: /\b(#1|number one|top-rated|award-winning|world-class|best-in-class)\b/i, why: "superlative" },
  { re: /\b\d[\d,]*\+?\s(clients|brands|businesses|projects|websites|campaigns)\b/i, why: "volume claim" },
  { re: /\b(lorem|ipsum|TODO|TBD|\[insert)/i, why: "placeholder" },
  { re: /[£$€]\s?\d/, why: "price (pricing lives on /pricing)" },
];

describe("service content files", () => {
  it("covers every service in src/data/services.ts exactly once", () => {
    expect(entries.map((e) => e.service.slug).sort()).toEqual([...serviceSlugs].sort());
  });

  for (const { file, service: s } of entries) {
    describe(s.slug, () => {
      it("file name matches slug", () => expect(s.slug).toBe(file));

      it("metadata lengths", () => {
        expect(s.metaTitle.length, s.metaTitle).toBeGreaterThanOrEqual(25);
        expect(s.metaTitle.length, s.metaTitle).toBeLessThanOrEqual(60);
        expect(s.metaDescription.length, s.metaDescription).toBeGreaterThanOrEqual(110);
        expect(s.metaDescription.length, s.metaDescription).toBeLessThanOrEqual(165);
        expect(s.metaTitle).not.toMatch(/instastrategix/i);
      });

      it("section sizes", () => {
        expect(s.overview.length).toBeGreaterThanOrEqual(2);
        expect(s.signals.length).toBeGreaterThanOrEqual(4);
        expect(s.signals.length).toBeLessThanOrEqual(6);
        expect(s.audience.length).toBeGreaterThanOrEqual(3);
        expect(s.audience.length).toBeLessThanOrEqual(4);
        expect(s.notFor.length).toBeGreaterThanOrEqual(1);
        expect(s.notFor.length).toBeLessThanOrEqual(3);
        expect(s.deliverables.length).toBeGreaterThanOrEqual(3);
        expect(s.deliverables.length).toBeLessThanOrEqual(5);
        for (const d of s.deliverables) {
          expect(d.items.length, d.title).toBeGreaterThanOrEqual(3);
          expect(d.items.length, d.title).toBeLessThanOrEqual(6);
        }
        expect(s.process.length).toBeGreaterThanOrEqual(4);
        expect(s.process.length).toBeLessThanOrEqual(6);
        for (const p of s.process) expect(p.outputs.length, p.title).toBeGreaterThanOrEqual(1);
        expect(s.metrics.length).toBeGreaterThanOrEqual(4);
        expect(s.metrics.length).toBeLessThanOrEqual(6);
        expect(s.engagements.length).toBeGreaterThanOrEqual(2);
        expect(s.engagements.length).toBeLessThanOrEqual(3);
        expect(s.stack.length).toBeGreaterThanOrEqual(4);
        expect(s.faqs.length).toBeGreaterThanOrEqual(5);
        expect(s.faqs.length).toBeLessThanOrEqual(8);
      });

      it("makes no unsupported claims", () => {
        const text = allText(s);
        for (const { re, why } of BANNED) {
          const m = text.match(re);
          expect(m, `${why}: "${m?.[0]}"`).toBeNull();
        }
      });

      it("has no duplicate list entries", () => {
        const lists = [s.signals, s.stack, s.faqs.map((f) => f.question), s.deliverables.flatMap((d) => d.items)];
        for (const list of lists) expect(new Set(list).size).toBe(list.length);
      });

      it("cross-links resolve", () => {
        expect(s.relatedServices.length).toBeGreaterThanOrEqual(2);
        for (const r of s.relatedServices) {
          expect(serviceSlugs.has(r), r).toBe(true);
          expect(r).not.toBe(s.slug);
        }
        expect(s.tools.length).toBeGreaterThanOrEqual(2);
        for (const t of s.tools) expect(toolSlugs.has(t), t).toBe(true);
        expect(s.guides.length).toBeGreaterThanOrEqual(3);
        for (const g of s.guides) expect(blogSlugs.has(g), g).toBe(true);
      });
    });
  }
});
