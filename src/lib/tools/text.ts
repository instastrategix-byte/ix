/**
 * Shared, dependency-free text utilities used by the content tools
 * (keyword density, readability, keyword clustering).
 */

/** Common English function words. Excluded from "topic" counts, never from totals. */
export const STOP_WORDS = new Set(
  (
    "a about above after again against all am an and any are aren't as at be because been before being below " +
    "between both but by can can't cannot could couldn't did didn't do does doesn't doing don't down during each " +
    "few for from further had hadn't has hasn't have haven't having he he'd he'll he's her here here's hers herself " +
    "him himself his how how's i i'd i'll i'm i've if in into is isn't it it's its itself let's me more most mustn't " +
    "my myself no nor not of off on once only or other ought our ours ourselves out over own same shan't she she'd " +
    "she'll she's should shouldn't so some such than that that's the their theirs them themselves then there there's " +
    "these they they'd they'll they're they've this those through to too under until up very was wasn't we we'd " +
    "we'll we're we've were weren't what what's when when's where where's which while who who's whom why why's " +
    "will with won't would wouldn't you you'd you'll you're you've your yours yourself yourselves also just get " +
    "got may might must shall us vs via per etc"
  ).split(" ")
);

const WORD_RE = /[\p{L}\p{N}]+(?:['’][\p{L}]+)*/gu;

/** Lower-cased word tokens. Apostrophes are normalised to ASCII. */
export function tokenizeWords(text: string): string[] {
  const matches = text.toLowerCase().match(WORD_RE);
  if (!matches) return [];
  return matches.map((w) => w.replace(/’/g, "'"));
}

/** Words as they appear (original casing), used for proper-noun heuristics. */
export function rawWords(text: string): string[] {
  return text.match(WORD_RE) ?? [];
}

export function isStopWord(word: string): boolean {
  return STOP_WORDS.has(word.toLowerCase());
}

const ABBREVIATIONS = [
  "mr", "mrs", "ms", "dr", "prof", "sr", "jr", "st", "vs", "etc", "inc", "ltd", "co", "corp",
  "e.g", "i.e", "fig", "no", "approx", "dept", "est", "jan", "feb", "mar", "apr", "jun", "jul",
  "aug", "sep", "sept", "oct", "nov", "dec", "u.s", "u.k",
];

/**
 * Split text into sentences. Terminators are `.`, `!`, `?` (and runs of them)
 * followed by whitespace or end of text; common abbreviations and decimals
 * do not end a sentence. Line breaks between paragraphs also end a sentence.
 */
export function splitSentences(text: string): string[] {
  const sentences: string[] = [];
  for (const block of splitParagraphs(text)) {
    let start = 0;
    const re = /[.!?]+(?=["'”’)\]]*(\s|$))/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(block)) !== null) {
      const end = m.index + m[0].length;
      const before = block.slice(start, m.index);
      const lastToken = (before.match(/([\p{L}.]+)$/u)?.[1] ?? "").toLowerCase();
      const isInitial = /(?:^|\s)\p{Lu}$/u.test(before); // "J. Smith"
      const isAbbreviation = ABBREVIATIONS.includes(lastToken);
      // A full stop followed by a lower-case word is not a sentence end ("3 p.m. today").
      const nextIsLower = /^["'”’)\]]*\s+\p{Ll}/u.test(block.slice(end));
      if (m[0] === "." && (isAbbreviation || isInitial || nextIsLower)) continue;
      const sentence = block.slice(start, end).replace(/^["'”’)\]\s]+/, "").trim();
      if (tokenizeWords(sentence).length > 0) sentences.push(sentence);
      start = end;
    }
    const tail = block.slice(start).trim();
    if (tokenizeWords(tail).length > 0) sentences.push(tail);
  }
  return sentences;
}

/**
 * Paragraphs are separated by blank lines. If the text has no blank lines but
 * does have single line breaks (common when pasting from web pages), each
 * non-empty line is treated as a paragraph.
 */
export function splitParagraphs(text: string): string[] {
  const normalised = text.replace(/\r\n?/g, "\n").trim();
  if (!normalised) return [];
  const byBlank = normalised.split(/\n\s*\n/);
  const parts = byBlank.length > 1 ? byBlank : normalised.split(/\n/);
  return parts.map((p) => p.replace(/\s+/g, " ").trim()).filter((p) => tokenizeWords(p).length > 0);
}

/**
 * Heuristic English syllable count (vowel-group method with silent-e and
 * common suffix adjustments). Accurate enough for readability formulas, which
 * were themselves calibrated on approximate counts.
 */
export function countSyllables(input: string): number {
  let word = input.toLowerCase().replace(/[^a-z]/g, "");
  if (!word) return 0;
  if (word.length <= 3) return 1;
  word = word
    .replace(/(?:[^laeiouy]es|[^laeiouy]ed|[^laeiouy]e)$/, (m) => m.charAt(0))
    .replace(/^y/, "");
  const groups = word.match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups ? groups.length : 1);
}

/** Round to a fixed number of decimals without floating-point artefacts. */
export function round(value: number, decimals = 2): number {
  const f = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * f) / f;
}
