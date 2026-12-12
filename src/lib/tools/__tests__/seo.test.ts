import { describe, expect, it } from "vitest";
import { analyzeDescription, analyzeTitle, buildMetaTags, displayUrl, measureTextWidth, truncateToWidth } from "../serp";
import { buildSchema, toScriptTag, validateJsonLd, validateSchemaInput } from "../schema";

describe("pixel width", () => {
  it("uses Arial advance widths", () => {
    // "i" = 222 units, "W" = 944 units, at 20px
    expect(measureTextWidth("i", 20)).toBeCloseTo(4.44);
    expect(measureTextWidth("W", 20)).toBeCloseTo(18.88);
    expect(measureTextWidth("WWW", 20)).toBeGreaterThan(measureTextWidth("iii", 20) * 4);
    expect(measureTextWidth("é", 20)).toBe(measureTextWidth("e", 20));
  });
  it("truncates on a word boundary with an ellipsis", () => {
    const long = "This is a deliberately long page title that will definitely not fit inside the snippet";
    const r = truncateToWidth(long, 600, 20);
    expect(r.truncated).toBe(true);
    expect(r.text.endsWith(" ...")).toBe(true);
    expect(measureTextWidth(r.text, 20)).toBeLessThanOrEqual(600);
    expect(long.startsWith(r.text.replace(/ \.\.\.$/, ""))).toBe(true);
  });
});

describe("title analysis", () => {
  it("passes a well-sized title", () => {
    const r = analyzeTitle("Technical SEO Checklist for 2026 | Instastrategix", { keyword: "technical seo", brand: "Instastrategix" });
    expect(r.truncated).toBe(false);
    expect(r.checks.find((c) => c.id === "keyword")?.level).toBe("pass");
    expect(r.checks.find((c) => c.id === "brand")?.level).toBe("pass");
  });
  it("flags truncation, repetition and caps, and suggests fixes from the input", () => {
    const r = analyzeTitle("Instastrategix | BEST SEO SERVICES and SEO SERVICES for Small Businesses in London and Beyond", {
      keyword: "small businesses",
      brand: "Instastrategix",
    });
    expect(r.truncated).toBe(true);
    const ids = r.checks.map((c) => c.id);
    expect(ids).toEqual(expect.arrayContaining(["pixels", "long", "caps", "repeat"]));
    const labels = r.suggestions.map((s) => s.label);
    expect(labels).toEqual(expect.arrayContaining(["Shortened to fit", "Brand moved to the end", "Repetition removed"]));
    expect(r.suggestions.find((s) => s.label === "Brand moved to the end")!.value.endsWith("| Instastrategix")).toBe(true);
  });
  it("handles empty input", () => {
    expect(analyzeTitle("   ").checks[0].level).toBe("fail");
  });
});

describe("description and URL", () => {
  it("flags short descriptions and missing keyword", () => {
    const r = analyzeDescription("Too short.", "seo");
    expect(r.checks.map((c) => c.id)).toEqual(["short", "keyword"]);
  });
  it("builds a breadcrumb display URL", () => {
    expect(displayUrl("https://www.example.com/blog/my-post")).toEqual({ ok: true, host: "example.com", crumbs: ["blog", "my-post"] });
    expect(displayUrl("example.com").ok).toBe(false);
    expect(displayUrl("ftp://example.com").ok).toBe(false);
  });
  it("escapes meta tag attributes", () => {
    const html = buildMetaTags({ title: 'A "quoted" <title>', description: "", url: "" });
    expect(html).toContain("<title>A &quot;quoted&quot; &lt;title&gt;</title>");
    expect(html).not.toContain('name="description"');
  });
});

describe("schema generator", () => {
  it("never adds fields the user did not provide", () => {
    const s = buildSchema("Organization", { name: "Acme", url: "https://acme.test", logo: "", sameAs: "" });
    expect(s).toEqual({ "@context": "https://schema.org", "@type": "Organization", name: "Acme", url: "https://acme.test" });
  });
  it("builds nested LocalBusiness data", () => {
    const s = buildSchema("LocalBusiness", {
      businessType: "Restaurant",
      name: "Cafe",
      streetAddress: "1 High St",
      addressLocality: "Leeds",
      latitude: "53.8",
      longitude: "-1.55",
      openingHours: "Mo-Fr 09:00-17:00\nSa 10:00-14:00",
    }) as Record<string, any>;
    expect(s["@type"]).toBe("Restaurant");
    expect(s.address).toEqual({ "@type": "PostalAddress", streetAddress: "1 High St", addressLocality: "Leeds" });
    expect(s.geo).toEqual({ "@type": "GeoCoordinates", latitude: 53.8, longitude: -1.55 });
    expect(s.openingHours).toEqual(["Mo-Fr 09:00-17:00", "Sa 10:00-14:00"]);
  });
  it("validates required fields and formats", () => {
    const v = validateSchemaInput("Article", { headline: "", datePublished: "14/03/2026", url: "nope" });
    expect(v.errors.headline).toMatch(/required/);
    expect(v.errors.datePublished).toMatch(/ISO 8601/);
    expect(v.errors.url).toMatch(/absolute URL/);
    const p = validateSchemaInput("Product", { name: "Widget", price: "10" });
    expect(p.errors.priceCurrency).toBeDefined();
    const lb = validateSchemaInput("LocalBusiness", { businessType: "Store", name: "X", streetAddress: "1", addressLocality: "Y", openingHours: "Monday 9-5" });
    expect(lb.errors.openingHours).toBeDefined();
  });
  it("builds FAQPage only from complete pairs", () => {
    const s = buildSchema("FAQPage", {}, [
      { question: "Q1?", answer: "A1" },
      { question: "", answer: "" },
    ]) as { mainEntity: unknown[] };
    expect(s.mainEntity).toHaveLength(1);
    expect(validateSchemaInput("FAQPage", {}, [{ question: "Q", answer: "" }]).errors["faq-0-a"]).toBeDefined();
  });
  it("escapes < in script output", () => {
    expect(toScriptTag({ name: "</script><x>" })).not.toContain("</script><x>");
  });
  it("validates JSON-LD syntax with a location", () => {
    const bad = validateJsonLd('{\n  "@context": "https://schema.org",\n  "@type": "Thing",\n}');
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.line).toBe(4);
    const good = validateJsonLd('<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization"}</script>');
    expect(good).toEqual({ ok: true, types: ["Organization"], warnings: [] });
    const noCtx = validateJsonLd('{"@type":"Thing"}');
    expect(noCtx.ok && noCtx.warnings[0]).toMatch(/@context/);
  });
});
