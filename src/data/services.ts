import {
  Search,
  Globe,
  Bot,
  Megaphone,
  ShoppingCart,
  MapPin,
  PenTool,
  Mail,
  Compass,
  Sparkles,
  Target,
  Share2,
  FileText,
  Magnet,
  Filter,
} from "lucide-react";
import type { Service, MegaMenuItem } from "@/types";

export const services: Service[] = [
  {
    slug: "digital-marketing-strategy",
    title: "Digital Marketing Strategy",
    tagline: "One plan across every channel",
    description:
      "Positioning, channel mix, budgets and measurement joined into a plan your team can actually run.",
    icon: Compass,
    features: ["Market & audience research", "Channel planning", "Budget allocation", "Measurement plan"],
  },
  {
    slug: "seo",
    title: "SEO",
    tagline: "Rank higher, compound forever",
    description:
      "Technical, on-page, and content SEO engineered to win the searches that actually convert.",
    icon: Search,
    features: ["Technical audits", "Content strategy", "Link building", "Local & national"],
  },
  {
    slug: "website-development",
    title: "Website Development",
    tagline: "Fast, beautiful, conversion-first",
    description:
      "Next.js sites built for speed, accessibility, and measurable business outcomes.",
    icon: Globe,
    features: ["Next.js & headless", "Core Web Vitals", "CMS integration", "A/B testing"],
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    tagline: "Put your growth on autopilot",
    description:
      "Custom AI agents and workflows that qualify leads, answer customers, and remove busywork.",
    icon: Bot,
    features: ["Lead qualification", "Chat & voice agents", "Workflow automation", "CRM sync"],
  },
  {
    slug: "google-ads",
    title: "Google Ads",
    tagline: "Profitable paid search at scale",
    description:
      "Full-funnel search and performance campaigns tuned to your unit economics.",
    icon: Megaphone,
    features: ["Search & PMax", "Landing pages", "Conversion tracking", "Bid strategy"],
  },
  {
    slug: "geo-ai-search",
    title: "GEO & AI Search Optimisation",
    tagline: "Be the answer AI gives",
    description:
      "Content, entities and technical signals that help AI assistants and AI search features find and cite you.",
    icon: Sparkles,
    features: ["AI visibility audits", "Entity & schema work", "Answer-ready content", "Citation tracking"],
  },
  {
    slug: "meta-ads",
    title: "Meta Ads & Paid Social",
    tagline: "Creative that earns attention",
    description:
      "Facebook, Instagram and paid social campaigns built on creative testing and clean conversion data.",
    icon: Target,
    features: ["Creative testing", "Audience strategy", "Conversions API", "Reporting"],
  },
  {
    slug: "social-media",
    title: "Social Media Management",
    tagline: "Show up consistently, sound like you",
    description:
      "Planning, content production, publishing and community management across the channels your buyers use.",
    icon: Share2,
    features: ["Content calendars", "Production", "Community management", "Monthly insights"],
  },
  {
    slug: "content-marketing",
    title: "Content Marketing",
    tagline: "Content that earns its place",
    description:
      "Guides, articles and resources planned around buyer questions and built to rank, convert and be cited.",
    icon: FileText,
    features: ["Content strategy", "Editorial calendar", "Writing & editing", "Distribution"],
  },
  {
    slug: "lead-generation",
    title: "Lead Generation",
    tagline: "More of the right enquiries",
    description:
      "Offers, landing pages, channels and qualification joined up so sales spends time on real opportunities.",
    icon: Magnet,
    features: ["Offer design", "Landing pages", "Lead scoring", "CRM handover"],
  },
  {
    slug: "marketing-funnels",
    title: "Marketing Funnels & CRO",
    tagline: "Fix the leaks between click and customer",
    description:
      "Journey mapping, conversion rate optimisation and nurture sequences that move visitors to the next step.",
    icon: Filter,
    features: ["Funnel mapping", "A/B testing", "Nurture sequences", "Analytics"],
  },
  {
    slug: "ecommerce",
    title: "Ecommerce",
    tagline: "Turn traffic into revenue",
    description:
      "Storefront, retention, and paid engines built to grow AOV and lifetime value.",
    icon: ShoppingCart,
    features: ["Shopify & headless", "CRO", "Retention flows", "Feed management"],
  },
  {
    slug: "local-seo",
    title: "Local SEO",
    tagline: "Own your neighborhood",
    description:
      "Dominate the map pack and local searches that send ready-to-buy customers.",
    icon: MapPin,
    features: ["GBP optimization", "Local citations", "Reviews engine", "Geo content"],
  },
  {
    slug: "branding",
    title: "Branding",
    tagline: "A brand people remember",
    description:
      "Identity systems and messaging that make premium positioning feel inevitable.",
    icon: PenTool,
    features: ["Identity systems", "Messaging", "Design systems", "Guidelines"],
  },
  {
    slug: "email-marketing",
    title: "Email Marketing",
    tagline: "Own your audience",
    description:
      "Lifecycle email and automation that turns one-time buyers into loyal revenue.",
    icon: Mail,
    features: ["Lifecycle flows", "Segmentation", "Deliverability", "Reporting"],
  },
];

/** The twelve core services, in the order the Services menu shows them. */
export const coreServiceSlugs = [
  "digital-marketing-strategy",
  "seo",
  "local-seo",
  "geo-ai-search",
  "google-ads",
  "meta-ads",
  "social-media",
  "content-marketing",
  "website-development",
  "ai-automation",
  "lead-generation",
  "marketing-funnels",
] as const;

export const megaMenuServices: MegaMenuItem[] = coreServiceSlugs.map((slug) => {
  const s = services.find((x) => x.slug === slug)!;
  return { label: s.title, href: `/services/${s.slug}`, description: s.tagline, icon: s.icon };
});
