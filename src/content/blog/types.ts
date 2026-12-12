/**
 * Article content model.
 *
 * Inline text in any `text`/`items` string supports a small markdown subset:
 *   **bold**, *italic*, `code`, [label](/internal-path) and [label](https://external).
 * Internal links must point at real routes (validated by tests).
 */

export type BlogCategory = "SEO" | "AI Search" | "AI & Automation" | "Web Development" | "Growth Marketing";

export const BLOG_CATEGORIES: BlogCategory[] = ["SEO", "AI Search", "AI & Automation", "Web Development", "Growth Marketing"];

export type SearchIntent = "informational" | "commercial" | "transactional" | "navigational";

export type ArticleBlock =
  /** Paragraph. */
  | { type: "p"; text: string }
  /** Section heading — appears in the table of contents. */
  | { type: "h2"; text: string }
  /** Sub-heading within an H2 section. */
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  /** Highlighted aside. */
  | { type: "callout"; tone: "tip" | "warning" | "note"; title?: string; text: string }
  /** A short, direct answer to a conversational question (helps answer engines and skimmers). */
  | { type: "answer"; question: string; text: string }
  /** Quotation from a cited, real source only. */
  | { type: "quote"; text: string; cite: string }
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
  /** Numbered framework rendered as a step diagram. */
  | { type: "steps"; title?: string; items: { title: string; text: string }[] }
  /** Left-to-right process diagram of short labels. */
  | { type: "flow"; title?: string; items: string[] }
  /** Side-by-side comparison of two options. */
  | { type: "compare"; title?: string; left: { label: string; items: string[] }; right: { label: string; items: string[] } };

export type Source = {
  title: string;
  publisher: string;
  url: string;
  /** Publication or last-updated date as shown by the source, ISO (YYYY or YYYY-MM or YYYY-MM-DD). */
  date?: string;
};

export type Article = {
  slug: string;
  /** H1 / on-page title. */
  title: string;
  /** <title>, ≤ 60 characters, without the brand name. */
  metaTitle: string;
  /** 120–160 characters. */
  metaDescription: string;
  /** One- or two-sentence summary for cards and the article standfirst. */
  excerpt: string;
  category: BlogCategory;
  primaryKeyword: string;
  relatedKeywords: string[];
  searchIntent: SearchIntent;
  /** ISO dates. */
  datePublished: string;
  dateModified: string;
  /** 3–5 one-sentence takeaways. */
  takeaways: string[];
  /** Introductory paragraphs (before the first H2). */
  intro: string[];
  body: ArticleBlock[];
  faqs: { question: string; answer: string }[];
  /** Closing paragraphs, rendered under a "Conclusion" H2. */
  conclusion: string[];
  /** Only sources that were actually consulted. */
  sources: Source[];
  /** Slugs of other articles to recommend. */
  related: string[];
  /** Service slugs, e.g. "seo". */
  services: string[];
  /** Tool slugs, e.g. "schema-generator". */
  tools: string[];
};
