/**
 * Long-form content for a /services/[slug] page. The card-level data (title,
 * tagline, icon) stays in `src/data/services.ts`; this file holds the page.
 *
 * Editorial rules (enforced by `__tests__/services.test.ts`):
 * - No invented results: no percentages, client counts, rankings or
 *   "average uplift" claims. Describe what we do and what we measure.
 * - No guarantees of rankings, traffic or revenue.
 * - Timelines are typical ranges, phrased as such.
 */

export type ServiceAudience = { title: string; description: string };

export type ServiceDeliverableGroup = {
  title: string;
  description: string;
  /** 3–6 concrete deliverables. */
  items: string[];
};

export type ServiceStep = {
  title: string;
  /** Typical range, e.g. "Weeks 1–2". */
  timing: string;
  description: string;
  /** What the client receives at the end of the step. */
  outputs: string[];
};

export type ServiceMetric = { name: string; why: string };

export type ServiceEngagement = {
  name: string;
  description: string;
  /** Typical length or cadence, e.g. "6–10 weeks" or "Monthly, 6-month minimum". */
  timeline: string;
  bestFor: string;
};

export type ServiceDetail = {
  /** Must match a slug in src/data/services.ts. */
  slug: string;
  /** <title> without brand, 25–60 characters. */
  metaTitle: string;
  /** 110–165 characters. */
  metaDescription: string;
  /** On-page H1. */
  headline: string;
  /** 1–2 sentence standfirst under the H1. */
  standfirst: string;
  /** Opening paragraphs: the problem this service solves, in plain English. */
  overview: string[];
  /** "You probably need this if…" — 4–6 symptoms. */
  signals: string[];
  /** Who it is for (3–4) and, honestly, who it is not for (1–3). */
  audience: ServiceAudience[];
  notFor: string[];
  /** 3–5 groups of deliverables. */
  deliverables: ServiceDeliverableGroup[];
  /** 4–6 steps. */
  process: ServiceStep[];
  /** 4–6 KPIs we report on, with why each matters. No targets or promises. */
  metrics: ServiceMetric[];
  /** 2–3 ways to engage. Pricing lives on /pricing; do not quote prices here. */
  engagements: ServiceEngagement[];
  /** Real platforms and tools we work with. */
  stack: string[];
  /** 5–8 questions buyers actually ask. */
  faqs: { question: string; answer: string }[];
  /** Other service slugs that pair well. */
  relatedServices: string[];
  /** Free tool slugs from src/data/tools.ts. */
  tools: string[];
  /** Blog guide slugs to feature first; more are pulled in by the blog's `services` field. */
  guides: string[];
};
