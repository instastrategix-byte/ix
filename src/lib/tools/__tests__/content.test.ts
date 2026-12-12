import { describe, expect, it } from "vitest";
import { countSyllables, splitParagraphs, splitSentences, tokenizeWords } from "../text";
import { analyzeKeywordDensity, countPhrase, densityOf } from "../keyword-density";
import { analyzeReadability, fleschBand } from "../readability";
import { clusterKeywords, jaccard, keywordStems, parseKeywordList, stem } from "../keyword-cluster";
import { toCsv } from "../csv";

describe("text utilities", () => {
  it("tokenises words with apostrophes and unicode", () => {
    expect(tokenizeWords("Don’t stop — café owners' 2026 plans!")).toEqual(["don't", "stop", "café", "owners", "2026", "plans"]);
  });
  it("splits sentences but not on abbreviations or initials", () => {
    const s = splitSentences("Dr. Smith met J. Doe at 3.5 p.m. today. It went well! Did it? Yes.");
    expect(s).toEqual(["Dr. Smith met J. Doe at 3.5 p.m. today.", "It went well!", "Did it?", "Yes."]);
  });
  it("splits paragraphs on blank lines, or single lines when there are none", () => {
    expect(splitParagraphs("One.\n\nTwo.\n\n\nThree.")).toHaveLength(3);
    expect(splitParagraphs("One.\nTwo.")).toHaveLength(2);
    expect(splitParagraphs("   ")).toHaveLength(0);
  });
  it("counts syllables reasonably", () => {
    expect(countSyllables("cat")).toBe(1);
    expect(countSyllables("table")).toBe(2);
    expect(countSyllables("readability")).toBe(5);
    expect(countSyllables("optimization")).toBe(5);
  });
});

describe("keyword density", () => {
  const text = "SEO tools help. The best SEO tools are free SEO tools. Use SEO tools daily.";
  it("calculates density as occurrences × words ÷ total", () => {
    expect(densityOf(4, 2, 100)).toBe(8);
    expect(densityOf(1, 1, 0)).toBe(0);
  });
  it("counts non-overlapping phrases", () => {
    expect(countPhrase(["a", "a", "a"], ["a", "a"])).toBe(1);
    expect(countPhrase(["seo", "tools", "x", "seo", "tools"], ["seo", "tools"])).toBe(2);
  });
  it("analyses text and target keywords", () => {
    const r = analyzeKeywordDensity(text, { targets: ["seo tools", "SEO Tools", "missing"] });
    expect(r.totalWords).toBe(15);
    expect(r.topWords[0]).toMatchObject({ term: "seo", count: 4 });
    expect(r.targets).toHaveLength(2); // case-insensitive de-dupe
    expect(r.targets[0]).toMatchObject({ count: 4, words: 2, density: 53.33 });
    expect(r.targets[1].count).toBe(0);
    expect(r.phrases.bigrams[0]).toMatchObject({ term: "seo tools", count: 4 });
  });
  it("excludes stop words from top words unless asked", () => {
    const r = analyzeKeywordDensity(text);
    expect(r.topWords.find((w) => w.term === "the")).toBeUndefined();
    const r2 = analyzeKeywordDensity(text, { includeStopWords: true });
    expect(r2.topWords.find((w) => w.term === "the")).toBeDefined();
  });
  it("handles empty input", () => {
    const r = analyzeKeywordDensity("");
    expect(r.totalWords).toBe(0);
    expect(r.topWords).toEqual([]);
  });
});

describe("readability", () => {
  it("returns null for empty text", () => {
    expect(analyzeReadability("   ")).toBeNull();
  });
  it("scores simple text as easy", () => {
    const r = analyzeReadability("The cat sat on the mat. The dog ran in the park. We had fun all day.")!;
    expect(r.sentences).toBe(3);
    expect(r.words).toBe(17);
    expect(r.fleschReadingEase).toBeGreaterThan(90);
    expect(r.fleschKincaidGrade).toBeLessThan(3);
    expect(fleschBand(r.fleschReadingEase).label).toBe("Very easy");
  });
  it("flags long, complex sentences and passive voice", () => {
    const long =
      "The implementation of comprehensive organisational transformation initiatives was evaluated by the committee, which, after considerable deliberation, determined that additional investigation, documentation, and consultation with stakeholders would be necessary before any recommendation could reasonably be finalised and communicated.";
    const r = analyzeReadability(long)!;
    expect(r.longSentences).toHaveLength(1);
    expect(r.longSentences[0].reasons.join(" ")).toMatch(/very long/);
    expect(r.passiveCandidates).toBeGreaterThan(0);
    expect(r.fleschReadingEase).toBeLessThan(30);
    expect(r.suggestions.length).toBeGreaterThan(0);
  });
  it("matches the Flesch formula", () => {
    const r = analyzeReadability("Short words help. Long ones hurt.")!;
    const expected = 206.835 - 1.015 * (r.words / r.sentences) - 84.6 * (r.syllables / r.words);
    expect(r.fleschReadingEase).toBeCloseTo(expected, 1);
  });
});

describe("keyword clustering", () => {
  it("stems plurals and -ing forms", () => {
    expect(stem("shoes")).toBe("shoe");
    expect(stem("running")).toBe("run");
    expect(stem("agencies")).toBe("agency");
    expect(keywordStems("Best running shoes for women")).toEqual(["best", "run", "shoe", "women"]);
  });
  it("computes Jaccard similarity", () => {
    expect(jaccard(["a", "b"], ["a", "b"])).toBe(1);
    expect(jaccard(["a", "b"], ["b", "c"])).toBeCloseTo(1 / 3);
    expect(jaccard([], [])).toBe(0);
  });
  it("parses and de-duplicates pasted lists", () => {
    expect(parseKeywordList("seo agency\nSEO Agency, local seo;  \n\nlocal   seo")).toEqual(["seo agency", "local seo"]);
  });
  it("groups related keywords and separates unrelated ones", () => {
    const clusters = clusterKeywords(
      [
        "running shoes",
        "best running shoes",
        "running shoes for women",
        "trail running shoes",
        "seo agency",
        "best seo agency",
        "seo agency pricing",
        "chocolate cake recipe",
      ],
      0.4
    );
    const find = (k: string) => clusters.find((c) => c.keywords.includes(k))!;
    expect(find("best running shoes")).toBe(find("trail running shoes"));
    expect(find("best seo agency")).toBe(find("seo agency pricing"));
    expect(find("running shoes")).not.toBe(find("seo agency"));
    expect(find("chocolate cake recipe").keywords).toHaveLength(1);
    expect(find("running shoes").sharedTerms).toEqual(expect.arrayContaining(["run", "shoe"]));
  });
});

describe("csv", () => {
  it("escapes quotes, commas and newlines and neutralises formulas", () => {
    expect(toCsv([["a", 'b "c"', "d,e"], ["=SUM(A1)", "-5", "line\nbreak"]])).toBe(
      'a,"b ""c""","d,e"\r\n\'=SUM(A1),-5,"line\nbreak"'
    );
  });
});
