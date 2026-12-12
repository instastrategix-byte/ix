/**
 * Editorial curation for the Digital Pulse front page. Maintained by hand
 * (later: by the admin publishing system). Unknown slugs are ignored, and any
 * empty slot falls back to the newest stories, so the page never breaks.
 */
export type PulseCuration = {
  /** The featured intelligence story. */
  lead: string | null;
  /** Stories shown beside the lead. */
  secondary: string[];
  editorsPicks: string[];
};

export const pulseCuration: PulseCuration = {
  lead: "ai-search-updates",
  secondary: ["ai-agents-business-trends", "google-search-industry-update", "eu-ai-act-omnibus-december-deadlines"],
  editorsPicks: [
    "seo-industry-insights",
    "agentic-commerce-2026-checkout-shake-out",
    "chrome-cookies-stay-privacy-sandbox-retired",
    "web-accessibility-deadlines-2026-ada-title-ii-eaa",
  ],
};
