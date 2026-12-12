import {
  Bot,
  ClipboardCheck,
  Compass,
  KeyRound,
  Layers,
  LineChart,
  Magnet,
  MapPin,
  Megaphone,
  Rocket,
  Search,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { FAQItem } from "@/types";
import type { CoreServiceSlug } from "@/content/locations/types";
import type { PricingPlan } from "@/types";

/*
 * Growth packages: ready-made combinations of core services for common goals.
 * They are starting points, not fixed products: each one is tailored in a
 * scoped proposal. Packages run on an existing pricing plan (see data/pricing.ts):
 * Growth covers up to 3 core services, Scale is custom. No new prices here.
 */

export type GrowthPackage = {
  id: string;
  name: string;
  icon: LucideIcon;
  /** One-line promise of what the package is for (no outcome guarantees). */
  tagline: string;
  /** What you want more of: used by the chooser chips. */
  want: string;
  bestFor: string;
  services: CoreServiceSlug[];
  /** What we set up and run in the first 90 days. */
  first90: string[];
  /** Numbers we report on. */
  measures: string[];
  plan: PricingPlan["id"];
};

export const growthPackages: GrowthPackage[] = [
  {
    id: "local-growth",
    name: "Local Growth",
    icon: MapPin,
    tagline: "Get found by nearby customers and answer every enquiry fast.",
    want: "Local customers",
    bestFor: "Clinics, trades, restaurants, studios and multi-location businesses that win customers in a defined area.",
    services: ["local-seo", "google-ads", "ai-automation"],
    first90: [
      "Google Business Profile audit and optimisation for each location",
      "Local landing pages for the areas you genuinely serve",
      "Search campaigns targeted by location and intent",
      "Instant replies and booking prompts for calls, forms and WhatsApp",
    ],
    measures: ["Calls, bookings and direction requests", "Cost per enquiry", "Response time to new leads"],
    plan: "growth",
  },
  {
    id: "lead-engine",
    name: "Lead Engine",
    icon: Magnet,
    tagline: "A steady flow of qualified enquiries, not just more form fills.",
    want: "Qualified leads",
    bestFor: "B2B firms and high-value service businesses with a sales team or a considered buying process.",
    services: ["google-ads", "lead-generation", "marketing-funnels"],
    first90: [
      "Offer and audience review with your sales team",
      "High-intent search campaigns and dedicated landing pages",
      "Lead qualification questions and CRM routing",
      "Nurture sequences for leads that are not ready yet",
    ],
    measures: ["Qualified leads and cost per qualified lead", "Lead-to-meeting rate", "Pipeline value from marketing"],
    plan: "growth",
  },
  {
    id: "search-ai-visibility",
    name: "Search & AI Visibility",
    icon: Search,
    tagline: "Build long-term visibility in Google and AI search tools.",
    want: "Organic visibility",
    bestFor: "Businesses that want to rely less on paid clicks and be understood and cited by AI search.",
    services: ["seo", "geo-ai-search", "content-marketing"],
    first90: [
      "Technical SEO audit and priority fixes",
      "Topic and keyword plan mapped to buyer questions",
      "Content structured for search engines and AI answers",
      "Entity, schema and citation clean-up",
    ],
    measures: ["Rankings and clicks for priority topics", "Visibility in AI answers for tracked queries", "Enquiries from organic search"],
    plan: "growth",
  },
  {
    id: "social-growth",
    name: "Social Growth",
    icon: Megaphone,
    tagline: "Consistent content and paid social that build demand.",
    want: "Brand awareness",
    bestFor: "Consumer brands, ecommerce and lifestyle businesses whose buyers discover them on Instagram and Facebook.",
    services: ["social-media", "meta-ads", "content-marketing"],
    first90: [
      "Content pillars, tone and a monthly calendar",
      "Creative made for each platform, including short video",
      "Meta Ads campaigns for reach, retargeting and conversions",
      "Community management guidelines and response templates",
    ],
    measures: ["Reach and engaged audience", "Cost per result on Meta Ads", "Sales or enquiries from social"],
    plan: "growth",
  },
  {
    id: "launch-and-convert",
    name: "Launch & Convert",
    icon: Rocket,
    tagline: "A clear plan, a fast website and a funnel that converts.",
    want: "A strong launch",
    bestFor: "New businesses, rebrands and companies replacing a website that no longer converts.",
    services: ["digital-marketing-strategy", "website-development", "marketing-funnels"],
    first90: [
      "Positioning, audiences and a channel plan",
      "Conversion-focused website with tracking set up from day one",
      "Lead magnet or offer page and a follow-up sequence",
      "Launch checklist and the first 90-day marketing plan",
    ],
    measures: ["Website conversion rate", "Enquiries or sales after launch", "Progress against the 90-day plan"],
    plan: "growth",
  },
  {
    id: "full-growth-programme",
    name: "Full Growth Programme",
    icon: Bot,
    tagline: "Strategy, channels and AI automation run as one programme.",
    want: "All of it, joined up",
    bestFor: "Businesses ready for a dedicated strategist and a mix of channels, with custom AI agents behind them.",
    services: ["digital-marketing-strategy", "seo", "google-ads", "meta-ads", "ai-automation"],
    first90: [
      "Full audit of channels, tracking and operations",
      "Channel mix and budget plan agreed with leadership",
      "Campaigns, content and automations launched in priority order",
      "Weekly reporting against one shared set of goals",
    ],
    measures: ["Revenue or pipeline from marketing", "Blended cost per acquisition", "Hours saved by automation"],
    plan: "scale",
  },
];

export const packageFAQ: FAQItem[] = [
  {
    question: "Can we change the services in a package?",
    answer:
      "Yes. Packages are starting points. We tailor the mix in your scoped proposal, and after the first 90 days you can swap services as priorities change.",
  },
  {
    question: "How much does a package cost?",
    answer:
      "Packages with up to three core services run on the Growth plan. The Full Growth Programme runs on the custom Scale plan. Current prices are on our pricing page, and your proposal confirms the exact scope and price.",
  },
  {
    question: "Is ad spend included?",
    answer:
      "No. The plan fee covers our work. Ad spend is paid directly to Google, Meta and other platforms through accounts in your name.",
  },
  {
    question: "Can we start with one service instead?",
    answer:
      "Yes. The Starter plan covers a single core service, and you can move to a package later when you are ready to add channels.",
  },
  {
    question: "Which package should we choose?",
    answer:
      "Start from what you want more of: local customers, qualified leads, organic visibility, awareness or a strong launch. If you are unsure, tell us your goal and we will recommend one.",
  },
];

/*
 * Comparison table: which capabilities each package includes. Service rows
 * are worked out from each package's `services`, so the table always matches
 * the cards. `extra` rows describe the engagement and come from the plans.
 */
export type ComparisonGroup = {
  title: string;
  rows: { label: string; service?: CoreServiceSlug; value?: (p: GrowthPackage) => string | boolean }[];
};

export const comparisonGroups: ComparisonGroup[] = [
  {
    title: "Engagement",
    rows: [
      { label: "Runs on plan", value: (p) => (p.plan === "scale" ? "Scale" : "Growth") },
      { label: "Core services", value: (p) => (p.plan === "scale" ? "Any mix" : "Up to 3") },
      { label: "Strategy calls", value: (p) => (p.plan === "scale" ? "Weekly" : "Bi-weekly") },
      { label: "Dedicated strategist", value: (p) => p.plan === "scale" },
    ],
  },
  { title: "Strategy", rows: [{ label: "Marketing strategy", service: "digital-marketing-strategy" }] },
  {
    title: "Search",
    rows: [
      { label: "SEO", service: "seo" },
      { label: "Local SEO", service: "local-seo" },
      { label: "GEO & AI search", service: "geo-ai-search" },
    ],
  },
  {
    title: "Paid media",
    rows: [
      { label: "Google Ads", service: "google-ads" },
      { label: "Meta Ads & paid social", service: "meta-ads" },
    ],
  },
  {
    title: "Content & social",
    rows: [
      { label: "Content marketing", service: "content-marketing" },
      { label: "Social media management", service: "social-media" },
    ],
  },
  {
    title: "Conversion",
    rows: [
      { label: "Website development", service: "website-development" },
      { label: "Funnels & CRO", service: "marketing-funnels" },
      { label: "Lead generation", service: "lead-generation" },
    ],
  },
  { title: "Automation", rows: [{ label: "AI automation", service: "ai-automation" }] },
  {
    title: "Reporting",
    rows: [
      { label: "Live dashboard", value: () => true },
      { label: "Reporting rhythm", value: (p) => (p.plan === "scale" ? "Weekly" : "Monthly review") },
    ],
  },
];

/** Why buy a package rather than separate services. */
export const packageReasons: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Compass, title: "Starts from a goal", description: "Each package is chosen by what you want more of, not by a list of channels." },
  { icon: Layers, title: "Channels that work together", description: "Search, ads, content and automation share one plan, one set of tracking and one report." },
  { icon: ClipboardCheck, title: "Scoped in writing", description: "Services, deliverables and price are agreed in a proposal before any work begins." },
  { icon: Users, title: "One accountable team", description: "One point of contact runs the plan, instead of separate suppliers for each channel." },
  { icon: KeyRound, title: "You keep ownership", description: "Ad accounts, data, content and automations stay in your name if you ever move on." },
];

/** From first call to month-to-month work. */
export const packageProcess = [
  { title: "Tell us the goal", description: "Pick a package or describe what you want more of." },
  { title: "Discovery call", description: "We look at your numbers, channels and constraints together." },
  { title: "Scoped proposal", description: "The services, deliverables and price, agreed in writing." },
  { title: "First 90 days", description: "Audit, build and launch in priority order, with regular reviews." },
  { title: "Month to month", description: "Test, report and adjust, and change the mix as you grow." },
];

/** Suggested starting points by business type, linking to industry pages. */
export const packagePlaybooks: { industry: string; packageId: string; why: string }[] = [
  { industry: "healthcare", packageId: "local-growth", why: "Patients search nearby and book quickly, so local visibility and fast replies come first." },
  { industry: "real-estate", packageId: "lead-engine", why: "High-value enquiries need qualifying and nurturing before a viewing or valuation." },
  { industry: "restaurants", packageId: "local-growth", why: "Maps, reviews and booking prompts drive most first visits." },
  { industry: "legal", packageId: "lead-engine", why: "Considered decisions reward clear landing pages and careful lead qualification." },
  { industry: "saas", packageId: "search-ai-visibility", why: "Buyers research in search and AI tools long before they ask for a demo." },
  { industry: "ecommerce", packageId: "social-growth", why: "Products are often discovered on social, then bought after retargeting." },
];

/** Package finder: how many channels the visitor wants us to run. */
export const finderScopes = [
  { id: "one", label: "One channel to start" },
  { id: "few", label: "Two or three channels" },
  { id: "many", label: "Four or more, joined up" },
] as const;

export type FinderScope = (typeof finderScopes)[number]["id"];

/** Re-exported so the finder can show a line icon per scope. */
export const finderIcons: Record<FinderScope, LucideIcon> = { one: LineChart, few: Layers, many: Bot };
