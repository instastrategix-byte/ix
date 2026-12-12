/**
 * Search-snippet measurement utilities.
 *
 * Pixel widths are computed from the published Arial/Helvetica advance widths
 * (units per 1000 em). Arial is metric-compatible with Helvetica, so these are
 * the real glyph advances — kerning is ignored. Google renders desktop titles
 * at roughly 20px Arial and descriptions at roughly 14px Arial, but it may
 * rewrite or truncate snippets differently; results are an estimate, not a
 * guarantee.
 */

const ARIAL_WIDTHS: Record<string, number> = {
  " ": 278, "!": 278, '"': 355, "#": 556, $: 556, "%": 889, "&": 667, "'": 191, "(": 333, ")": 333,
  "*": 389, "+": 584, ",": 278, "-": 333, ".": 278, "/": 278, "0": 556, "1": 556, "2": 556, "3": 556,
  "4": 556, "5": 556, "6": 556, "7": 556, "8": 556, "9": 556, ":": 278, ";": 278, "<": 584, "=": 584,
  ">": 584, "?": 556, "@": 1015, A: 667, B: 667, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722, I: 278,
  J: 500, K: 667, L: 556, M: 833, N: 722, O: 778, P: 667, Q: 778, R: 722, S: 667, T: 611, U: 722, V: 667,
  W: 944, X: 667, Y: 667, Z: 611, "[": 278, "\\": 278, "]": 278, "^": 469, _: 556, "`": 333, a: 556,
  b: 556, c: 500, d: 556, e: 556, f: 278, g: 556, h: 556, i: 222, j: 222, k: 500, l: 222, m: 833, n: 556,
  o: 556, p: 556, q: 556, r: 333, s: 500, t: 278, u: 556, v: 500, w: 722, x: 500, y: 500, z: 500,
  "{": 334, "|": 260, "}": 334, "~": 584, "–": 556, "—": 1000, "’": 222, "‘": 222, "“": 333, "”": 333,
  "•": 350, "…": 1000, "·": 278, "›": 333, "‹": 333, "«": 556, "»": 556, "©": 737, "®": 737, "™": 1000,
  "€": 556, "£": 556,
};

const DEFAULT_WIDTH = 556;

function charWidth(ch: string): number {
  if (ch in ARIAL_WIDTHS) return ARIAL_WIDTHS[ch];
  const code = ch.codePointAt(0) ?? 0;
  // CJK, Hangul, full-width forms and emoji are roughly one em wide.
  if (code >= 0x2e80) return 1000;
  // Accented Latin letters share their base letter's advance.
  const base = ch.normalize("NFD").charAt(0);
  if (base !== ch && base in ARIAL_WIDTHS) return ARIAL_WIDTHS[base];
  return DEFAULT_WIDTH;
}

/** Width in CSS pixels of `text` set in Arial at `fontSize` px. */
export function measureTextWidth(text: string, fontSize: number): number {
  let units = 0;
  for (const ch of text) units += charWidth(ch);
  return (units / 1000) * fontSize;
}

export const SERP_LIMITS = {
  titleFontPx: 20,
  titleMaxPx: 600,
  descriptionFontPx: 14,
  descriptionMaxPx: 920,
  titleChars: { min: 30, max: 60 },
  descriptionChars: { min: 70, max: 160 },
} as const;

/**
 * Cut `text` so that it plus an ellipsis fits in `maxPx`, breaking on a word
 * boundary where possible (which is how Google truncates).
 */
export function truncateToWidth(text: string, maxPx: number, fontSize: number) {
  const width = measureTextWidth(text, fontSize);
  if (width <= maxPx) return { text, truncated: false, width };
  const ellipsis = measureTextWidth(" ...", fontSize);
  let acc = 0;
  let cut = 0;
  const chars = Array.from(text);
  for (let i = 0; i < chars.length; i++) {
    const w = (charWidth(chars[i]) / 1000) * fontSize;
    if (acc + w + ellipsis > maxPx) break;
    acc += w;
    cut = i + 1;
  }
  let head = chars.slice(0, cut).join("");
  const lastSpace = head.lastIndexOf(" ");
  if (lastSpace > head.length * 0.6) head = head.slice(0, lastSpace);
  head = head.replace(/[\s,;:|\-–—]+$/, "");
  return { text: `${head} ...`, truncated: true, width };
}

export type CheckLevel = "pass" | "warn" | "fail" | "info";
export type Check = { id: string; level: CheckLevel; message: string };

/** Google-style display URL: "example.com › blog › post". */
export function displayUrl(raw: string): { ok: boolean; host: string; crumbs: string[]; error?: string } {
  const value = raw.trim();
  if (!value) return { ok: false, host: "", crumbs: [], error: "Enter a URL." };
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return { ok: false, host: "", crumbs: [], error: "Not a valid absolute URL — include https://." };
  }
  if (!/^https?:$/.test(url.protocol)) {
    return { ok: false, host: "", crumbs: [], error: "Only http and https URLs appear in search results." };
  }
  const crumbs = url.pathname
    .split("/")
    .filter(Boolean)
    .map((s) => {
      try {
        return decodeURIComponent(s);
      } catch {
        return s;
      }
    });
  return { ok: true, host: url.hostname.replace(/^www\./, ""), crumbs };
}

export type TitleAnalysis = {
  title: string;
  length: number;
  words: number;
  pixelWidth: number;
  truncated: boolean;
  preview: string;
  checks: Check[];
  suggestions: { label: string; value: string; reason: string }[];
};

const SEPARATORS = /\s[|\-–—:·•]\s/g;

/** Analyse a title tag against widely used length guidance plus optional keyword and brand. */
export function analyzeTitle(
  rawTitle: string,
  options: { keyword?: string; brand?: string } = {}
): TitleAnalysis {
  const title = rawTitle.replace(/\s+/g, " ").trim();
  const keyword = (options.keyword ?? "").trim().toLowerCase();
  const brand = (options.brand ?? "").trim();
  const length = Array.from(title).length;
  const pixelWidth = measureTextWidth(title, SERP_LIMITS.titleFontPx);
  const cut = truncateToWidth(title, SERP_LIMITS.titleMaxPx, SERP_LIMITS.titleFontPx);
  const words = title ? title.split(" ").length : 0;
  const checks: Check[] = [];
  const suggestions: TitleAnalysis["suggestions"] = [];

  if (!title) {
    return { title, length, words, pixelWidth: 0, truncated: false, preview: "", checks: [{ id: "empty", level: "fail", message: "Enter a title to analyse." }], suggestions };
  }

  // Length
  if (cut.truncated) {
    checks.push({ id: "pixels", level: "fail", message: `Estimated ${Math.round(pixelWidth)}px wide — over the ~${SERP_LIMITS.titleMaxPx}px desktop limit, so it is likely to be truncated.` });
  } else {
    checks.push({ id: "pixels", level: "pass", message: `Estimated ${Math.round(pixelWidth)}px of ~${SERP_LIMITS.titleMaxPx}px — likely to display in full on desktop.` });
  }
  if (length < SERP_LIMITS.titleChars.min) {
    checks.push({ id: "short", level: "warn", message: `${length} characters is short. Titles under ~${SERP_LIMITS.titleChars.min} characters often leave out useful context, and Google is more likely to rewrite them.` });
  } else if (length > SERP_LIMITS.titleChars.max) {
    checks.push({ id: "long", level: "warn", message: `${length} characters is above the commonly recommended ${SERP_LIMITS.titleChars.max}.` });
  } else {
    checks.push({ id: "length", level: "pass", message: `${length} characters — within the common ${SERP_LIMITS.titleChars.min}–${SERP_LIMITS.titleChars.max} range.` });
  }

  // Keyword
  if (keyword) {
    const idx = title.toLowerCase().indexOf(keyword);
    if (idx === -1) {
      checks.push({ id: "keyword", level: "warn", message: `The keyword “${options.keyword!.trim()}” does not appear in the title.` });
    } else if (cut.truncated && idx + keyword.length > cut.text.length - 4) {
      checks.push({ id: "keyword", level: "fail", message: "The keyword falls in the part of the title that is likely to be cut off." });
    } else if (idx > length / 2) {
      checks.push({ id: "keyword", level: "info", message: "The keyword appears in the second half. Front-loading it makes relevance clearer to scanners." });
    } else {
      checks.push({ id: "keyword", level: "pass", message: "The keyword appears early in the title." });
    }
  }

  // Brand
  if (brand) {
    const lower = title.toLowerCase();
    const bl = brand.toLowerCase();
    if (!lower.includes(bl)) {
      checks.push({ id: "brand", level: "info", message: "Brand name is not in the title. Google often appends the site name itself, so this is optional." });
    } else if (lower.startsWith(bl) && length > 45) {
      checks.push({ id: "brand", level: "info", message: "The brand leads the title. For non-homepage titles, the descriptive part usually works better first." });
    } else {
      checks.push({ id: "brand", level: "pass", message: "Brand name is present." });
    }
  }

  // Casing
  const shouting = title.split(" ").filter((w) => w.length > 3 && /^[A-Z0-9&]+$/.test(w) && /[A-Z]/.test(w));
  if (shouting.length >= 2 || (title.length > 10 && title === title.toUpperCase() && /[A-Z]/.test(title))) {
    checks.push({ id: "caps", level: "warn", message: "Several words are in ALL CAPS. Capitals are wider in pixels and can read as spammy." });
  }

  // Repetition
  const counts = new Map<string, number>();
  for (const w of title.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []) {
    if (w.length > 3) counts.set(w, (counts.get(w) ?? 0) + 1);
  }
  const repeated = Array.from(counts.entries()).filter(([, c]) => c > 1).map(([w]) => w);
  if (repeated.length) {
    checks.push({ id: "repeat", level: "warn", message: `Repeated word${repeated.length > 1 ? "s" : ""}: ${repeated.join(", ")}. Repetition uses space without adding meaning.` });
  }

  const separators = title.match(SEPARATORS)?.length ?? 0;
  if (separators > 2) {
    checks.push({ id: "separators", level: "warn", message: `${separators} separators make the title read like a list of fragments.` });
  }
  if (/[!?]{2,}|[★☆✓✔➤►✅🔥]/u.test(title)) {
    checks.push({ id: "symbols", level: "info", message: "Repeated punctuation or decorative symbols may be removed by Google when it displays the title." });
  }

  // Suggestions derived only from the user's own words.
  if (cut.truncated) {
    const fit = truncateToWidth(title, SERP_LIMITS.titleMaxPx, SERP_LIMITS.titleFontPx).text.replace(/ \.\.\.$/, "");
    suggestions.push({ label: "Shortened to fit", value: fit, reason: "Your title cut at the last whole word that fits the estimated width." });
  }
  if (brand && title.toLowerCase().startsWith(brand.toLowerCase())) {
    const rest = title.slice(brand.length).replace(/^\s*[|\-–—:·•]\s*/, "").trim();
    if (rest) suggestions.push({ label: "Brand moved to the end", value: `${rest} | ${brand}`, reason: "Leads with the descriptive part, which is what searchers scan first." });
  }
  if (brand && !title.toLowerCase().includes(brand.toLowerCase())) {
    const withBrand = `${title} | ${brand}`;
    if (measureTextWidth(withBrand, SERP_LIMITS.titleFontPx) <= SERP_LIMITS.titleMaxPx) {
      suggestions.push({ label: "With brand appended", value: withBrand, reason: "Still fits the estimated width." });
    }
  }
  if (keyword) {
    const idx = title.toLowerCase().indexOf(keyword);
    if (idx > 0) {
      const original = title.slice(idx, idx + keyword.length);
      const remainder = (title.slice(0, idx) + title.slice(idx + keyword.length))
        .replace(/\s+/g, " ")
        .replace(/^\s*[|\-–—:·•,]\s*|\s*[|\-–—:·•,]\s*$/g, "")
        .trim();
      const front = remainder ? `${capitalise(original)}: ${remainder}` : capitalise(original);
      if (idx > length / 3) suggestions.push({ label: "Keyword first", value: front, reason: "Places your keyword at the start. Review the wording — it is a mechanical rearrangement." });
    }
  }
  if (repeated.length) {
    const seen = new Set<string>();
    const deduped = title
      .split(" ")
      .filter((w) => {
        const k = w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
        if (k.length <= 3 || !repeated.includes(k)) return true;
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .join(" ")
      .replace(/\s+([|\-–—:·•])\s*$/, "");
    if (deduped !== title) suggestions.push({ label: "Repetition removed", value: deduped, reason: "Drops later repeats of the same word. Check that it still reads naturally." });
  }

  return { title, length, words, pixelWidth, truncated: cut.truncated, preview: cut.text, checks, suggestions };
}

function capitalise(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export type DescriptionAnalysis = {
  length: number;
  pixelWidth: number;
  truncated: boolean;
  preview: string;
  checks: Check[];
};

export function analyzeDescription(rawDescription: string, keyword = ""): DescriptionAnalysis {
  const description = rawDescription.replace(/\s+/g, " ").trim();
  const length = Array.from(description).length;
  const pixelWidth = measureTextWidth(description, SERP_LIMITS.descriptionFontPx);
  const cut = truncateToWidth(description, SERP_LIMITS.descriptionMaxPx, SERP_LIMITS.descriptionFontPx);
  const checks: Check[] = [];
  if (!description) {
    checks.push({ id: "empty", level: "warn", message: "No description. Google will generate a snippet from the page content." });
    return { length, pixelWidth, truncated: false, preview: "", checks };
  }
  if (cut.truncated) {
    checks.push({ id: "pixels", level: "warn", message: `Estimated ${Math.round(pixelWidth)}px — beyond the ~${SERP_LIMITS.descriptionMaxPx}px desktop snippet, so the end is likely to be cut.` });
  }
  if (length < SERP_LIMITS.descriptionChars.min) {
    checks.push({ id: "short", level: "warn", message: `${length} characters is short. You have room to add a benefit or call to action.` });
  } else if (length > SERP_LIMITS.descriptionChars.max) {
    checks.push({ id: "long", level: "warn", message: `${length} characters — above the commonly recommended ${SERP_LIMITS.descriptionChars.max}.` });
  } else {
    checks.push({ id: "length", level: "pass", message: `${length} characters — within the common ${SERP_LIMITS.descriptionChars.min}–${SERP_LIMITS.descriptionChars.max} range.` });
  }
  if (keyword.trim()) {
    const has = description.toLowerCase().includes(keyword.trim().toLowerCase());
    checks.push(
      has
        ? { id: "keyword", level: "pass", message: "Keyword appears in the description (Google bolds query matches in snippets)." }
        : { id: "keyword", level: "info", message: "Keyword is not in the description. Matching terms are shown in bold in results." }
    );
  }
  if (/"/.test(description)) {
    checks.push({ id: "quotes", level: "info", message: "Contains double quotes — escape them as &quot; in the HTML attribute." });
  }
  return { length, pixelWidth, truncated: cut.truncated, preview: cut.text, checks };
}

function escapeAttr(s: string) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** HTML head tags for the supplied values. Empty values are omitted. */
export function buildMetaTags(input: { title: string; description: string; url: string; image?: string; siteName?: string }): string {
  const t = input.title.trim();
  const d = input.description.trim();
  const u = input.url.trim();
  const img = (input.image ?? "").trim();
  const site = (input.siteName ?? "").trim();
  const lines: string[] = [];
  if (t) lines.push(`<title>${escapeAttr(t)}</title>`);
  if (d) lines.push(`<meta name="description" content="${escapeAttr(d)}" />`);
  if (u) lines.push(`<link rel="canonical" href="${escapeAttr(u)}" />`);
  if (t) lines.push(`<meta property="og:title" content="${escapeAttr(t)}" />`);
  if (d) lines.push(`<meta property="og:description" content="${escapeAttr(d)}" />`);
  if (u) lines.push(`<meta property="og:url" content="${escapeAttr(u)}" />`);
  if (site) lines.push(`<meta property="og:site_name" content="${escapeAttr(site)}" />`);
  lines.push(`<meta property="og:type" content="website" />`);
  if (img) lines.push(`<meta property="og:image" content="${escapeAttr(img)}" />`);
  lines.push(`<meta name="twitter:card" content="${img ? "summary_large_image" : "summary"}" />`);
  if (t) lines.push(`<meta name="twitter:title" content="${escapeAttr(t)}" />`);
  if (d) lines.push(`<meta name="twitter:description" content="${escapeAttr(d)}" />`);
  if (img) lines.push(`<meta name="twitter:image" content="${escapeAttr(img)}" />`);
  return lines.join("\n");
}
