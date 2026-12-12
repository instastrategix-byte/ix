import type { PulseAuthor, PulseCategory, PulseDesk, PulseFormat, PulseTopic } from "./types";

export const PULSE_CATEGORIES: PulseCategory[] = [
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    short: "AI",
    description: "Model releases, capabilities, policy and regulation, and what they change for businesses that build on AI.",
    desk: "ai-technology",
  },
  {
    slug: "ai-agents-automation",
    name: "AI Agents & Automation",
    short: "Agents",
    description: "Agent platforms, protocols and automation tooling, and how they are moving from demos into real operations.",
    desk: "ai-technology",
  },
  {
    slug: "technology-software",
    name: "Technology & Software",
    short: "Tech",
    description: "Browsers, platforms, security and the software shifts that reshape how digital teams work.",
    desk: "ai-technology",
  },
  {
    slug: "search-seo",
    name: "SEO & Google Search",
    short: "Search",
    description: "Google Search updates, ranking systems, Search Console changes and the documentation SEOs need to track.",
    desk: "search",
  },
  {
    slug: "ai-search",
    name: "GEO, AEO & AI Search",
    short: "AI Search",
    description: "AI Overviews, AI Mode, answer engines and assistants: how discovery is changing and how visibility is measured.",
    desk: "search",
  },
  {
    slug: "marketing-advertising",
    name: "Marketing, Social & Advertising",
    short: "Marketing",
    description: "Ad platforms, social media, measurement and privacy changes that affect how campaigns are planned and judged.",
    desk: "marketing",
  },
  {
    slug: "web-design-development",
    name: "Web Design & Development",
    short: "Web",
    description: "Frameworks, browser features, performance, accessibility and the standards behind modern websites.",
    desk: "web",
  },
  {
    slug: "ecommerce-growth",
    name: "Ecommerce & Business Growth",
    short: "Growth",
    description: "Commerce platforms, agentic shopping, payments and the market shifts that affect online growth.",
    desk: "growth",
  },
];

export const PULSE_DESKS: { id: PulseDesk; title: string; kicker: string; description: string }[] = [
  { id: "ai-technology", title: "AI & Technology", kicker: "Desk 01", description: "Models, agents, platforms and the policy around them." },
  { id: "search", title: "Search & SEO Intelligence", kicker: "Desk 02", description: "Google, AI search and the changing mechanics of discovery." },
  { id: "marketing", title: "Marketing & Advertising", kicker: "Desk 03", description: "Platforms, privacy and measurement for people who buy media." },
  { id: "web", title: "Web Design & Development", kicker: "Desk 04", description: "Standards, frameworks and the craft of building for the web." },
  { id: "growth", title: "Business & Growth", kicker: "Desk 05", description: "Commerce, payments and the economics of growing online." },
];

/**
 * Closed topic vocabulary used for tags, trending and filters.
 * Add a topic here before tagging a story with it.
 */
export const PULSE_TOPICS: PulseTopic[] = [
  { slug: "ai-overviews", label: "AI Overviews" },
  { slug: "ai-mode", label: "AI Mode" },
  { slug: "google-search-updates", label: "Google Search updates" },
  { slug: "search-console", label: "Search Console" },
  { slug: "structured-data", label: "Structured data" },
  { slug: "ai-search-visibility", label: "AI search visibility" },
  { slug: "answer-engines", label: "Answer engines" },
  { slug: "ai-crawlers", label: "AI crawlers" },
  { slug: "frontier-models", label: "Frontier models" },
  { slug: "open-models", label: "Open models" },
  { slug: "ai-regulation", label: "AI regulation" },
  { slug: "ai-safety", label: "AI safety" },
  { slug: "ai-agents", label: "AI agents" },
  { slug: "agent-protocols", label: "Agent protocols" },
  { slug: "workflow-automation", label: "Workflow automation" },
  { slug: "agentic-commerce", label: "Agentic commerce" },
  { slug: "ai-browsers", label: "AI browsers" },
  { slug: "browsers", label: "Browsers" },
  { slug: "cybersecurity", label: "Cybersecurity" },
  { slug: "privacy", label: "Privacy" },
  { slug: "paid-search", label: "Paid search" },
  { slug: "paid-social", label: "Paid social" },
  { slug: "social-platforms", label: "Social platforms" },
  { slug: "measurement", label: "Measurement" },
  { slug: "email-marketing", label: "Email marketing" },
  { slug: "web-performance", label: "Web performance" },
  { slug: "accessibility", label: "Accessibility" },
  { slug: "web-platform", label: "Web platform" },
  { slug: "frameworks", label: "Frameworks" },
  { slug: "ecommerce-platforms", label: "Ecommerce platforms" },
  { slug: "payments", label: "Payments" },
  { slug: "developer-tools", label: "Developer tools" },
  { slug: "content-licensing", label: "Content & publishers" },
  { slug: "competition-law", label: "Competition law" },
];

export const PULSE_FORMATS: Record<PulseFormat, string> = {
  briefing: "Briefing",
  analysis: "Analysis",
  explainer: "Explainer",
  "trend-watch": "Trend watch",
};

export const PULSE_AUTHORS: PulseAuthor[] = [
  {
    id: "pulse-desk",
    name: "Digital Pulse Desk",
    role: "Instastrategix Editorial",
    bio: "Digital Pulse is researched and written by the Instastrategix editorial team. Each story is checked against the primary sources it cites, and dated so you know how current it is.",
    url: "/about",
  },
];

export const categoryBySlug = new Map(PULSE_CATEGORIES.map((c) => [c.slug, c]));
export const topicBySlug = new Map(PULSE_TOPICS.map((t) => [t.slug, t]));
export const authorById = new Map(PULSE_AUTHORS.map((a) => [a.id, a]));
