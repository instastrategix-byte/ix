/**
 * Digital Pulse content model.
 *
 * Digital Pulse is a separate editorial product from the evergreen /blog guides:
 * it reports and analyses what is *changing* across AI, search, marketing, web
 * and commerce. Every story is source-attributed and carries an editorial
 * verification record. Nothing here is a live feed: content is curated and
 * maintained by hand until an admin publishing system (e.g. Supabase) is wired
 * in through `src/lib/pulse/repository.ts`.
 *
 * Body blocks reuse the blog block model, so inline text supports the same
 * markdown subset: **bold**, *italic*, `code`, [label](/internal) and [label](https://external).
 */
import type { ArticleBlock, Source } from "@/content/blog/types";

export type { ArticleBlock };

export type PulseCategorySlug =
  | "artificial-intelligence"
  | "ai-agents-automation"
  | "search-seo"
  | "ai-search"
  | "marketing-advertising"
  | "technology-software"
  | "web-design-development"
  | "ecommerce-growth";

/** Homepage desks group related categories into editorial sections. */
export type PulseDesk = "ai-technology" | "search" | "marketing" | "web" | "growth";

export type PulseCategory = {
  slug: PulseCategorySlug;
  name: string;
  /** Short label for chips and kickers. */
  short: string;
  description: string;
  desk: PulseDesk;
};

export type PulseTopic = {
  slug: string;
  label: string;
};

/**
 * - briefing: a dated announcement or change, what it means and who it affects.
 * - analysis: interpretation of a development or a set of related changes.
 * - explainer: background on a concept that recent changes made important.
 * - trend-watch: a pattern across several sourced developments.
 */
export type PulseFormat = "briefing" | "analysis" | "explainer" | "trend-watch";

/**
 * Editor verification status.
 * - verified: every factual claim was checked against the cited sources, with
 *   at least one primary source (the organisation that made the change).
 * - developing: verified as of `checkedOn`, but the story is still moving
 *   (rollouts, consultations, legal timelines). Readers are told so.
 */
export type VerificationStatus = "verified" | "developing";

export type PulseVerification = {
  status: VerificationStatus;
  /** ISO date the facts were last checked. */
  checkedOn: string;
  /** Short, reader-facing note about what is still uncertain or moving. */
  note?: string;
};

export type PulseSource = Source & {
  /** primary = the organisation that made the announcement or published the data. */
  kind: "primary" | "secondary";
};

export type PulseArticle = {
  slug: string;
  /** H1. */
  headline: string;
  /** Standfirst under the headline; also used on cards. */
  subtitle: string;
  /** <title>, 25–60 characters, without the brand name. */
  metaTitle: string;
  /** 110–165 characters. */
  metaDescription: string;
  category: PulseCategorySlug;
  /** Topic slugs from PULSE_TOPICS. */
  tags: string[];
  format: PulseFormat;
  /** ISO dates of our publication — never the date of the underlying event. */
  datePublished: string;
  dateModified: string;
  /** Author id from PULSE_AUTHORS. */
  author: string;
  verification: PulseVerification;
  /** 3–5 one-sentence takeaways. */
  takeaways: string[];
  /** Opening paragraphs before the first H2. */
  intro: string[];
  body: ArticleBlock[];
  /** Optional reader questions, rendered as an FAQ. */
  faqs?: { question: string; answer: string }[];
  sources: PulseSource[];
  /** Other Digital Pulse slugs. */
  relatedPulse: string[];
  /** Evergreen /blog guides that go deeper. */
  relatedBlog: string[];
  services: string[];
  tools: string[];
};

/**
 * A verified, dated update for the "Latest verified updates" wire. Each one
 * records a real announcement and links to the organisation's own source.
 */
export type PulseUpdate = {
  id: string;
  /** ISO date of the announcement, as shown by the primary source. */
  date: string;
  organisation: string;
  headline: string;
  /** One or two factual sentences. */
  summary: string;
  category: PulseCategorySlug;
  topics: string[];
  source: PulseSource;
  /** Digital Pulse story that covers it in depth, if any. */
  articleSlug?: string;
  /** ISO date an editor confirmed the source. */
  verifiedOn: string;
};

export type PulseAuthor = {
  id: string;
  name: string;
  role: string;
  bio: string;
  url: string;
};

/** Lightweight card data that is safe to send to client components. */
export type PulseCard = {
  slug: string;
  headline: string;
  subtitle: string;
  category: PulseCategorySlug;
  categoryName: string;
  tags: string[];
  format: PulseFormat;
  datePublished: string;
  dateModified: string;
  readingTime: number;
  verification: VerificationStatus;
};
