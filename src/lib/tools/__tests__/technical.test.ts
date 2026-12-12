import { describe, expect, it } from "vitest";
import { parseRobots, patternToRegExp, testUrl, toRobotsPath } from "../robots";
import { parseXml, XmlParseError } from "../xml";
import { checkLoc, isW3cDatetime, validateSitemap } from "../sitemap";
import { buildUtmUrl } from "../utm";

const ROBOTS = `# example
User-agent: *
Disallow: /admin/
Allow: /admin/public/
Disallow: /*.pdf$
Disallow: /search

User-agent: Googlebot
User-agent: Bingbot
Disallow: /private
Allow: /private/ok

Sitemap: https://example.com/sitemap.xml
`;

describe("robots.txt", () => {
  const parsed = parseRobots(ROBOTS);

  it("parses groups, rules and sitemaps", () => {
    expect(parsed.groups).toHaveLength(2);
    expect(parsed.groups[1].userAgents).toEqual(["googlebot", "bingbot"]);
    expect(parsed.sitemaps[0].url).toBe("https://example.com/sitemap.xml");
    expect(parsed.issues.filter((i) => i.level === "error")).toHaveLength(0);
  });

  it("converts wildcard patterns", () => {
    expect(patternToRegExp("/*.pdf$").test("/files/a.pdf")).toBe(true);
    expect(patternToRegExp("/*.pdf$").test("/files/a.pdf?x=1")).toBe(false);
    expect(patternToRegExp("/fish*").test("/fish.html")).toBe(true);
    expect(patternToRegExp("/a.b").test("/axb")).toBe(false);
  });

  it("applies longest-match with allow winning ties", () => {
    const r1 = testUrl(parsed, "https://example.com/admin/settings", "*");
    expect("allowed" in r1 && r1.allowed).toBe(false);
    const r2 = testUrl(parsed, "/admin/public/page", "*");
    expect("allowed" in r2 && r2.allowed).toBe(true);
    const r3 = testUrl(parsed, "/docs/guide.pdf", "*");
    expect("allowed" in r3 && r3.allowed).toBe(false);
    const tie = parseRobots("User-agent: *\nDisallow: /page\nAllow: /page");
    const r4 = testUrl(tie, "/page", "*");
    expect("allowed" in r4 && r4.allowed).toBe(true);
  });

  it("uses the specific user-agent group instead of *", () => {
    const r = testUrl(parsed, "/admin/settings", "Googlebot");
    expect("allowed" in r && r.allowed).toBe(true); // googlebot group has no /admin rule
    const r2 = testUrl(parsed, "/private/x", "googlebot");
    expect("allowed" in r2 && r2.allowed).toBe(false);
    const r3 = testUrl(parsed, "/private/ok/1", "Googlebot-Image");
    expect("matchedAgent" in r3 && r3.matchedAgent).toBe("googlebot");
  });

  it("always allows /robots.txt and rejects junk paths", () => {
    const blockAll = parseRobots("User-agent: *\nDisallow: /");
    const r = testUrl(blockAll, "/robots.txt");
    expect("allowed" in r && r.allowed).toBe(true);
    expect(testUrl(blockAll, "not a url")).toHaveProperty("error");
    expect(blockAll.issues.some((i) => /blocks the entire site/.test(i.message))).toBe(true);
  });

  it("reports syntax problems with line numbers", () => {
    const bad = parseRobots("Disallow: /x\nUser-agent *\nUser-agent: *\nDissallow: /y\nNoindex: /z\nSitemap: /sitemap.xml\nCrawl-delay: abc");
    const msg = (line: number) => bad.issues.filter((i) => i.line === line).map((i) => i.message).join(" ");
    expect(msg(1)).toMatch(/before any user-agent/);
    expect(msg(2)).toMatch(/Missing “:”/);
    expect(msg(4)).toMatch(/Did you mean “disallow”/);
    expect(msg(5)).toMatch(/not supported/);
    expect(msg(6)).toMatch(/absolute/);
    expect(msg(7)).toMatch(/non-negative number/);
  });

  it("normalises URLs to path + query", () => {
    expect(toRobotsPath("https://x.com/a/b?q=1#h")).toBe("/a/b?q=1");
    expect(toRobotsPath("https://x.com")).toBe("/");
    expect(toRobotsPath("")).toBeNull();
  });
});

describe("XML parser", () => {
  it("parses elements, attributes, entities and CDATA", () => {
    const root = parseXml('<?xml version="1.0" encoding="UTF-8"?>\n<a x="1"><b>Tom &amp; Jerry &#38; &#x26;</b><c><![CDATA[<raw>]]></c><d/></a>');
    expect(root.name).toBe("a");
    expect(root.attributes.x).toBe("1");
    expect(root.children[0].text).toBe("Tom & Jerry & &");
    expect(root.children[1].text).toBe("<raw>");
    expect(root.children).toHaveLength(3);
  });
  it("reports line numbers for mismatched tags and bare ampersands", () => {
    try {
      parseXml("<a>\n<b>\n</c>\n</a>");
      throw new Error("should fail");
    } catch (e) {
      expect(e).toBeInstanceOf(XmlParseError);
      expect((e as XmlParseError).line).toBe(3);
      expect((e as XmlParseError).message).toMatch(/Mismatched/);
    }
    expect(() => parseXml("<a>Q&A</a>")).toThrow(/Unescaped “&”/);
    expect(() => parseXml("<a></a><b></b>")).toThrow(/one root/);
    expect(() => parseXml("<a>")).toThrow(/never closed/);
  });
});

const NS = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';

describe("sitemap validator", () => {
  it("accepts a valid urlset", () => {
    const r = validateSitemap(`<?xml version="1.0" encoding="UTF-8"?>
<urlset ${NS}>
  <url><loc>https://example.com/</loc><lastmod>2026-01-15</lastmod></url>
  <url><loc>https://example.com/about</loc><lastmod>2026-01-15T10:00:00+00:00</lastmod></url>
</urlset>`);
    expect(r.kind).toBe("urlset");
    expect(r.entries).toHaveLength(2);
    expect(r.issues.filter((i) => i.level === "error")).toEqual([]);
  });

  it("finds duplicates, malformed URLs, missing loc and bad values", () => {
    const r = validateSitemap(`<urlset ${NS}>
<url><loc>https://example.com/a</loc></url>
<url><loc>https://example.com/a</loc></url>
<url><loc>/relative</loc></url>
<url><lastmod>2026-01-01</lastmod></url>
<url><loc>https://example.com/b</loc><lastmod>2026-13-01</lastmod><changefreq>sometimes</changefreq><priority>1.5</priority></url>
</urlset>`);
    expect(r.duplicates).toEqual([{ loc: "https://example.com/a", lines: [2, 3] }]);
    const text = r.issues.map((i) => i.message).join("\n");
    expect(text).toMatch(/Not a valid absolute URL/);
    expect(text).toMatch(/missing its required <loc>/);
    expect(text).toMatch(/Invalid <lastmod>/);
    expect(text).toMatch(/Invalid <changefreq>/);
    expect(text).toMatch(/Invalid <priority>/);
  });

  it("requires the sitemap namespace and a valid root", () => {
    expect(validateSitemap("<urlset><url><loc>https://a.com/</loc></url></urlset>").issues[0].message).toMatch(/Missing xmlns/);
    expect(validateSitemap("<html></html>").issues[0].message).toMatch(/Root element/);
  });

  it("reports parse errors with a line", () => {
    const r = validateSitemap(`<urlset ${NS}>\n<url><loc>https://a.com/?a=1&b=2</loc></url>\n</urlset>`);
    expect(r.parseError?.line).toBe(2);
    expect(r.parseError?.message).toMatch(/&amp;/);
  });

  it("validates sitemap indexes", () => {
    const r = validateSitemap(`<sitemapindex ${NS}><sitemap><loc>https://a.com/s1.xml</loc></sitemap><url><loc>https://a.com/</loc></url></sitemapindex>`);
    expect(r.kind).toBe("sitemapindex");
    expect(r.entries).toHaveLength(1);
    expect(r.issues.some((i) => /Unexpected <url>/.test(i.message))).toBe(true);
  });

  it("checks W3C datetimes and locations", () => {
    expect(isW3cDatetime("2026")).toBe(true);
    expect(isW3cDatetime("2026-02-29")).toBe(false);
    expect(isW3cDatetime("2028-02-29")).toBe(true);
    expect(isW3cDatetime("2026-01-01T10:00Z")).toBe(true);
    expect(isW3cDatetime("2026-01-01 10:00")).toBe(false);
    expect(checkLoc("ftp://a.com/x").ok).toBe(false);
    expect(checkLoc("https://a.com/x#y").ok).toBe(true);
  });
});

describe("UTM builder", () => {
  it("builds a URL, preserving params and fragment and replacing old UTMs", () => {
    const r = buildUtmUrl(
      { url: "https://example.com/page?ref=1&utm_source=old#top", source: "google", medium: "cpc", campaign: "spring sale", term: "", content: "" },
      { spaces: "encode" }
    );
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.url).toBe("https://example.com/page?ref=1&utm_source=google&utm_medium=cpc&utm_campaign=spring%20sale#top");
      expect(r.warnings.join(" ")).toMatch(/replaced/);
    }
  });
  it("applies lowercase and space options", () => {
    const r = buildUtmUrl({ url: "https://a.com", source: "Facebook", medium: "Paid Social", campaign: "Q1 Launch" }, { lowercase: true, spaces: "underscore" });
    expect(r.ok && r.url).toBe("https://a.com/?utm_source=facebook&utm_medium=paid_social&utm_campaign=q1_launch");
  });
  it("returns field errors", () => {
    const r = buildUtmUrl({ url: "example.com", source: "", medium: "", campaign: "" });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.errors.url).toMatch(/https:\/\/example.com/);
      expect(Object.keys(r.errors)).toEqual(["url", "source", "medium", "campaign"]);
    }
  });
});
