import { describe, expect, it } from "vitest";
import { tools, getTool } from "@/data/tools";

const REQUIRED = [
  "seo-meta-preview",
  "title-tag-checker",
  "keyword-cluster-builder",
  "keyword-density-analyzer",
  "schema-generator",
  "robots-txt-validator",
  "sitemap-validator",
  "utm-builder",
  "roi-roas-calculator",
  "cpc-cpa-calculator",
  "conversion-rate-calculator",
  "content-readability-checker",
];

describe("tool registry", () => {
  it("contains exactly the 12 required slugs", () => {
    expect(tools.map((t) => t.slug).sort()).toEqual([...REQUIRED].sort());
  });
  it("has unique titles and descriptions", () => {
    expect(new Set(tools.map((t) => t.metaTitle)).size).toBe(tools.length);
    expect(new Set(tools.map((t) => t.metaDescription)).size).toBe(tools.length);
    for (const t of tools) {
      expect(t.metaDescription.length).toBeLessThanOrEqual(170);
      expect(t.metaTitle.length).toBeLessThanOrEqual(70);
      expect(t.faqs.length).toBeGreaterThan(0);
    }
  });
  it("only links to existing related tools", () => {
    for (const t of tools) for (const r of t.related) expect(getTool(r), `${t.slug} → ${r}`).toBeDefined();
  });
});
