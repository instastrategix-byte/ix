import { countSyllables, isStopWord, rawWords, round, splitParagraphs, splitSentences, tokenizeWords } from "./text";

export type SentenceFlag = { index: number; text: string; words: number; reasons: string[] };
export type ParagraphFlag = { index: number; preview: string; words: number; sentences: number };

export type ReadabilityResult = {
  words: number;
  sentences: number;
  paragraphs: number;
  characters: number;
  syllables: number;
  complexWords: number;
  avgSentenceLength: number;
  avgParagraphWords: number;
  avgParagraphSentences: number;
  avgSyllablesPerWord: number;
  readingTimeMinutes: number;
  fleschReadingEase: number;
  fleschKincaidGrade: number;
  gunningFog: number;
  automatedReadabilityIndex: number;
  longSentences: SentenceFlag[];
  longParagraphs: ParagraphFlag[];
  repeatedWords: { word: string; count: number }[];
  passiveCandidates: number;
  suggestions: string[];
};

export const READABILITY_LIMITS = {
  longSentenceWords: 25,
  veryLongSentenceWords: 35,
  longParagraphWords: 150,
  longParagraphSentences: 5,
  readingWpm: 238,
} as const;

const PASSIVE_RE = /\b(?:am|is|are|was|were|be|been|being)\s+(?:\w+ly\s+)?(\w+(?:ed|en)|built|made|done|given|taken|seen|known|shown|found|told|sent|paid|held|kept|left|lost|bought|brought|caught|taught|thought|written|chosen|driven)\b/gi;

/** Flesch reading-ease band, per Flesch (1948). */
export function fleschBand(score: number): { label: string; audience: string } {
  if (score >= 90) return { label: "Very easy", audience: "Understood by an average 11-year-old" };
  if (score >= 80) return { label: "Easy", audience: "Conversational English" };
  if (score >= 70) return { label: "Fairly easy", audience: "Approx. age 12–13" };
  if (score >= 60) return { label: "Plain English", audience: "Approx. age 13–15" };
  if (score >= 50) return { label: "Fairly difficult", audience: "High-school level" };
  if (score >= 30) return { label: "Difficult", audience: "College level" };
  return { label: "Very difficult", audience: "University graduate level" };
}

export function analyzeReadability(text: string): ReadabilityResult | null {
  const words = tokenizeWords(text);
  if (words.length === 0) return null;
  const sentences = splitSentences(text);
  const paragraphs = splitParagraphs(text);
  const W = words.length;
  const S = Math.max(1, sentences.length);
  const letters = words.join("").replace(/['’]/g, "").length;

  let syllables = 0;
  let complex = 0;
  const raw = rawWords(text);
  raw.forEach((w, i) => {
    const s = countSyllables(w);
    syllables += s;
    // Gunning: 3+ syllables, excluding proper nouns (capitalised mid-sentence)
    // and words made complex only by -es/-ed/-ing suffixes.
    const proper = i > 0 && /^\p{Lu}/u.test(w);
    const base = w.toLowerCase().replace(/(es|ed|ing)$/, "");
    if (s >= 3 && !proper && countSyllables(base) >= 3) complex++;
  });

  const wps = W / S;
  const spw = syllables / W;
  const fre = 206.835 - 1.015 * wps - 84.6 * spw;
  const fkg = 0.39 * wps + 11.8 * spw - 15.59;
  const fog = 0.4 * (wps + 100 * (complex / W));
  const ari = 4.71 * (letters / W) + 0.5 * wps - 21.43;

  const longSentences: SentenceFlag[] = [];
  sentences.forEach((sentence, index) => {
    const n = tokenizeWords(sentence).length;
    const reasons: string[] = [];
    if (n > READABILITY_LIMITS.veryLongSentenceWords) reasons.push(`${n} words — very long`);
    else if (n > READABILITY_LIMITS.longSentenceWords) reasons.push(`${n} words — long`);
    const commas = (sentence.match(/[,;]/g) ?? []).length;
    if (commas >= 4) reasons.push(`${commas} clauses separated by commas/semicolons`);
    const sentenceComplex = rawWords(sentence).filter((w) => countSyllables(w) >= 4).length;
    if (sentenceComplex >= 3) reasons.push(`${sentenceComplex} words with 4+ syllables`);
    PASSIVE_RE.lastIndex = 0;
    if (PASSIVE_RE.test(sentence)) reasons.push("possible passive voice");
    if (reasons.length && (n > READABILITY_LIMITS.longSentenceWords || reasons.length >= 2)) {
      longSentences.push({ index, text: sentence, words: n, reasons });
    }
  });

  const longParagraphs: ParagraphFlag[] = [];
  let paragraphSentenceTotal = 0;
  paragraphs.forEach((p, index) => {
    const n = tokenizeWords(p).length;
    const s = Math.max(1, splitSentences(p).length);
    paragraphSentenceTotal += s;
    if (n > READABILITY_LIMITS.longParagraphWords || s > READABILITY_LIMITS.longParagraphSentences) {
      longParagraphs.push({ index, preview: p.length > 140 ? `${p.slice(0, 140)}…` : p, words: n, sentences: s });
    }
  });

  const counts = new Map<string, number>();
  for (const w of words) {
    if (w.length < 4 || isStopWord(w) || /^\d+$/.test(w)) continue;
    counts.set(w, (counts.get(w) ?? 0) + 1);
  }
  const repeatThreshold = Math.max(3, Math.ceil(W / 150));
  const repeatedWords = Array.from(counts.entries())
    .filter(([, c]) => c >= repeatThreshold)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 15)
    .map(([word, count]) => ({ word, count }));

  PASSIVE_RE.lastIndex = 0;
  const passiveCandidates = (text.match(PASSIVE_RE) ?? []).length;

  const result: ReadabilityResult = {
    words: W,
    sentences: sentences.length,
    paragraphs: paragraphs.length,
    characters: text.replace(/\s/g, "").length,
    syllables,
    complexWords: complex,
    avgSentenceLength: round(wps, 1),
    avgParagraphWords: paragraphs.length ? round(W / paragraphs.length, 1) : W,
    avgParagraphSentences: paragraphs.length ? round(paragraphSentenceTotal / paragraphs.length, 1) : 0,
    avgSyllablesPerWord: round(spw, 2),
    readingTimeMinutes: round(W / READABILITY_LIMITS.readingWpm, 1),
    fleschReadingEase: round(fre, 1),
    fleschKincaidGrade: round(fkg, 1),
    gunningFog: round(fog, 1),
    automatedReadabilityIndex: round(ari, 1),
    longSentences,
    longParagraphs,
    repeatedWords,
    passiveCandidates,
    suggestions: [],
  };
  result.suggestions = buildSuggestions(result);
  return result;
}

function buildSuggestions(r: ReadabilityResult): string[] {
  const out: string[] = [];
  if (r.words < 50) out.push("This sample is short. Readability formulas become more reliable with 100+ words.");
  if (r.avgSentenceLength > 20) {
    out.push(`Average sentence length is ${r.avgSentenceLength} words. Aim for roughly 15–20 by splitting sentences at “and”, “but”, “which” or semicolons.`);
  }
  const veryLong = r.longSentences.filter((s) => s.words > READABILITY_LIMITS.veryLongSentenceWords).length;
  if (veryLong) out.push(`${veryLong} sentence${veryLong > 1 ? "s are" : " is"} over ${READABILITY_LIMITS.veryLongSentenceWords} words. These are the highest-impact rewrites — see the flagged list.`);
  if (r.avgSyllablesPerWord > 1.6) {
    out.push(`Words average ${r.avgSyllablesPerWord} syllables. Swap long words for shorter equivalents where meaning allows (e.g. “use” for “utilise”, “help” for “facilitate”).`);
  }
  if (r.complexWords / r.words > 0.15) {
    out.push(`${Math.round((r.complexWords / r.words) * 100)}% of words have three or more syllables. Define unavoidable jargon once, then use simpler terms.`);
  }
  if (r.longParagraphs.length) {
    out.push(`${r.longParagraphs.length} paragraph${r.longParagraphs.length > 1 ? "s are" : " is"} long (over ${READABILITY_LIMITS.longParagraphWords} words or ${READABILITY_LIMITS.longParagraphSentences} sentences). Break them up — on screens, short paragraphs are easier to scan.`);
  }
  if (r.passiveCandidates > Math.max(2, r.sentences * 0.1)) {
    out.push(`${r.passiveCandidates} possible passive constructions found. Where the actor matters, rewrite in the active voice (“we built” instead of “was built”).`);
  }
  if (r.repeatedWords.length) {
    const top = r.repeatedWords.slice(0, 3).map((w) => `“${w.word}” (${w.count}×)`).join(", ");
    out.push(`Most repeated words: ${top}. Check that repetition is deliberate; vary wording or use pronouns where it is not.`);
  }
  if (r.paragraphs === 1 && r.words > 120) out.push("All text is in a single paragraph. Add line breaks between distinct ideas.");
  if (out.length === 0) out.push("No major issues found by these checks. Read it aloud once — formulas cannot judge clarity of ideas.");
  return out;
}
