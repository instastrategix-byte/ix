import { isStopWord, tokenizeWords } from "./text";

/**
 * Keyword clustering — fully local and explainable.
 *
 * 1. Each keyword is lower-cased, tokenised, stripped of stop words and
 *    lightly stemmed ("shoes" → "shoe", "running" → "run").
 * 2. Similarity between two keywords is the Jaccard index of their stem sets:
 *    |shared stems| ÷ |all distinct stems|.
 * 3. Keywords are processed shortest-first. Each joins the existing cluster
 *    with the highest *average* similarity to its members, provided that
 *    average meets the threshold; otherwise it starts a new cluster.
 */

export function stem(word: string): string {
  let w = word.toLowerCase();
  if (w.length <= 3) return w;
  if (w.endsWith("ies") && w.length > 4) w = w.slice(0, -3) + "y";
  else if (/(ches|shes|sses|xes|zes)$/.test(w)) w = w.slice(0, -2);
  else if (w.endsWith("s") && !w.endsWith("ss") && !w.endsWith("us") && !w.endsWith("is")) w = w.slice(0, -1);
  if (w.endsWith("ing") && w.length > 5) {
    w = w.slice(0, -3);
    if (/([bdgmnprt])\1$/.test(w)) w = w.slice(0, -1); // running → run
  } else if (w.endsWith("ed") && w.length > 4) {
    w = w.slice(0, -2);
    if (/([bdgmnprt])\1$/.test(w)) w = w.slice(0, -1);
  }
  return w;
}

export function keywordStems(keyword: string): string[] {
  const tokens = tokenizeWords(keyword);
  const content = tokens.filter((t) => !isStopWord(t));
  const base = content.length ? content : tokens;
  return Array.from(new Set(base.map(stem)));
}

export function jaccard(a: string[], b: string[]): number {
  if (a.length === 0 && b.length === 0) return 0;
  const setB = new Set(b);
  let shared = 0;
  for (const x of new Set(a)) if (setB.has(x)) shared++;
  const union = new Set([...a, ...b]).size;
  return union === 0 ? 0 : shared / union;
}

export type Cluster = { id: string; name: string; keywords: string[]; sharedTerms: string[] };

/** Clean, de-duplicate (case-insensitively) and split a pasted keyword list. */
export function parseKeywordList(input: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const line of input.split(/[\n\r,;\t]+/)) {
    const k = line.replace(/\s+/g, " ").trim();
    if (!k) continue;
    const key = k.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(k);
  }
  return out;
}

export function clusterKeywords(keywords: string[], threshold = 0.4): Cluster[] {
  const items = keywords
    .map((k) => ({ keyword: k, stems: keywordStems(k) }))
    .filter((x) => x.stems.length > 0)
    .sort((a, b) => a.stems.length - b.stems.length || a.keyword.localeCompare(b.keyword));

  const clusters: { members: typeof items }[] = [];
  for (const item of items) {
    let best = -1;
    let bestScore = 0;
    clusters.forEach((c, idx) => {
      const avg = c.members.reduce((sum, m) => sum + jaccard(item.stems, m.stems), 0) / c.members.length;
      if (avg > bestScore) {
        bestScore = avg;
        best = idx;
      }
    });
    if (best >= 0 && bestScore >= threshold) clusters[best].members.push(item);
    else clusters.push({ members: [item] });
  }

  return clusters
    .map((c, i) => {
      // Terms present in every keyword of the cluster.
      const shared = c.members.slice(1).reduce(
        (acc, m) => acc.filter((s) => m.stems.includes(s)),
        [...c.members[0].stems]
      );
      return {
        id: `c${i + 1}`,
        name: c.members[0].keyword, // shortest keyword = head term
        keywords: c.members.map((m) => m.keyword),
        sharedTerms: shared,
      };
    })
    .sort((a, b) => b.keywords.length - a.keywords.length || a.name.localeCompare(b.name));
}
