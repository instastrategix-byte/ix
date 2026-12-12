import type { FAQItem } from "@/types";
import type { coreServiceSlugs } from "@/data/services";

export type CoreServiceSlug = (typeof coreServiceSlugs)[number];
export type MarketId = "uk" | "usa" | "india" | "canada" | "uae";

/**
 * One city landing page: /locations/<slug>.
 *
 * Content rules (enforced by __tests__/locations.test.ts):
 * - Every page is written for its city. No shared paragraphs between pages.
 * - No invented statistics, percentages, clients, results, awards or rankings.
 * - No claim of an office, address or local staff in the city. We work with
 *   clients remotely; only India pages may say the team is based in India.
 * - Laws and regulators are named accurately and described in general terms;
 *   the page adds a "not legal advice" note.
 */
export type LocationPage = {
  /** "digital-marketing-agency-<city>" */
  slug: string;
  city: string;
  /** State, province, nation or emirate, e.g. "England", "Ontario", "Emirate of Dubai". */
  region: string;
  market: MarketId;
  /** IANA time zone, used for the live local-time card. */
  timeZone: string;
  /** Languages businesses commonly market in, most common first. */
  languages: string[];
  /** 30–60 characters, no brand name (the layout appends it where needed). */
  metaTitle: string;
  /** 110–160 characters. */
  metaDescription: string;
  /** H1, at most 70 characters. */
  headline: string;
  /** Hero paragraph, 2–3 sentences. */
  intro: string;
  /** The local market in 2–3 paragraphs: what makes marketing here different. */
  context: { heading: string; paragraphs: string[] };
  /** 4–6 sectors that are prominent in the city, each with a one-sentence note. */
  sectors: { name: string; note: string }[];
  /** 4–6 of our core services, each with a city-specific reason. */
  services: { slug: CoreServiceSlug; why: string }[];
  /** 3–4 local factors: search behaviour, language, advertising and privacy rules. */
  considerations: { title: string; body: string }[];
  /** 4–6 city-specific questions. */
  faqs: FAQItem[];
};

export type Market = {
  id: MarketId;
  name: string;
  short: string;
  /** For running text: "the UK", "India", "the UAE". */
  inText: string;
  currency: string;
  /** Rules that apply across the market; city pages add local ones in `considerations`. */
  regulations: { name: string; note: string }[];
  /** True only where the team is based (India). Controls "remote" wording on the page. */
  teamBased: boolean;
};
