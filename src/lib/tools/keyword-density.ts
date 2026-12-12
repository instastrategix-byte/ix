import { isStopWord, round, tokenizeWords } from "./text";

export type TermStat = { term: string; count: number; density: number };

export type DensityResult = {
  totalWords: number;
  uniqueWords: number;
  contentWords: number;
  stopWordShare: number;
  topWords: TermStat[];
  phrases: { bigrams: TermStat[]; trigrams: TermStat[]; fourgrams: TermStat[] };
  targets: (TermStat & { words: number })[];
};

/**
 * Density of a term = (occurrences × words in term) ÷ total words × 100.
 * This is the convention used by most density tools: it is the share of all
 * words in the text that are taken up by the term.
 */
export function densityOf(count: number, termWords: number, totalWords: number): number {
  if (totalWords === 0) return 0;
  return round(((count * termWords) / totalWords) * 100, 2);
}

/** Count non-overlapping occurrences of a token sequence inside `tokens`. */
export function countPhrase(tokens: string[], phrase: string[]): number {
  if (phrase.length === 0 || phrase.length > tokens.length) return 0;
  let count = 0;
  for (let i = 0; i <= tokens.length - phrase.length; i++) {
    let match = true;
    for (let j = 0; j < phrase.length; j++) {
      if (tokens[i + j] !== phrase[j]) {
        match = false;
        break;
      }
    }
    if (match) {
      count++;
      i += phrase.length - 1;
    }
  }
  return count;
}

function ngrams(tokens: string[], n: number, minCount: number, total: number, limit: number): TermStat[] {
  const counts = new Map<string, number>();
  for (let i = 0; i <= tokens.length - n; i++) {
    const gram = tokens.slice(i, i + n);
    // Skip phrases that start or end with a function word ("of the", "and to")
    if (isStopWord(gram[0]) || isStopWord(gram[n - 1])) continue;
    if (gram.every((g) => /^\d+$/.test(g))) continue;
    const key = gram.join(" ");
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .filter(([, c]) => c >= minCount)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([term, count]) => ({ term, count, density: densityOf(count, n, total) }));
}

export function analyzeKeywordDensity(
  text: string,
  options: { targets?: string[]; includeStopWords?: boolean; limit?: number } = {}
): DensityResult {
  const tokens = tokenizeWords(text);
  const total = tokens.length;
  const limit = options.limit ?? 25;
  const unique = new Set(tokens);
  const stopCount = tokens.filter(isStopWord).length;

  const wordCounts = new Map<string, number>();
  for (const t of tokens) {
    if (!options.includeStopWords && isStopWord(t)) continue;
    if (/^\d+$/.test(t)) continue;
    wordCounts.set(t, (wordCounts.get(t) ?? 0) + 1);
  }
  const topWords = Array.from(wordCounts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([term, count]) => ({ term, count, density: densityOf(count, 1, total) }));

  const targets = (options.targets ?? [])
    .map((t) => t.trim())
    .filter(Boolean)
    .filter((t, i, arr) => arr.findIndex((x) => x.toLowerCase() === t.toLowerCase()) === i)
    .map((term) => {
      const phrase = tokenizeWords(term);
      const count = countPhrase(tokens, phrase);
      return { term, count, words: phrase.length, density: densityOf(count, phrase.length, total) };
    });

  return {
    totalWords: total,
    uniqueWords: unique.size,
    contentWords: total - stopCount,
    stopWordShare: total ? round((stopCount / total) * 100, 1) : 0,
    topWords,
    phrases: {
      bigrams: ngrams(tokens, 2, 2, total, limit),
      trigrams: ngrams(tokens, 3, 2, total, limit),
      fourgrams: ngrams(tokens, 4, 2, total, limit),
    },
    targets,
  };
}
