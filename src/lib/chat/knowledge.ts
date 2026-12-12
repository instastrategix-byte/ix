import { siteConfig } from "@/constants/site";

/**
 * What the site assistant knows. Every answer restates something the site
 * already says: no prices, timelines, results or guarantees are invented here.
 * Edit this file (or replace the engine with a CMS- or AI-driven responder)
 * to change what the assistant says.
 */

export type ChatLink = { label: string; href: string };

/** "lead": show the details form so the team can follow up. */
export type ChatAction = "lead";

export type Intent = {
  id: string;
  /** Lower-case words or phrases; phrases score higher than single words. */
  keywords: string[];
  text: string;
  links?: ChatLink[];
  quickReplies?: string[];
  action?: ChatAction;
  /** Broad intents (greetings, "what do you do") lose to a specific topic in the same message. */
  generic?: boolean;
};

const address = `${siteConfig.address.street}, ${siteConfig.address.locality}, ${siteConfig.address.region} ${siteConfig.address.postalCode}`;

/** Shown on open and after "start over". */
export const WELCOME = {
  text: `Hi, I'm the ${siteConfig.name} assistant. I can tell you about our services, how we work and how to book a call. What can I help with?`,
  quickReplies: ["What services do you offer?", "Book a call", "Pricing", "Talk to a person"],
};

export const FALLBACK: Omit<Intent, "id" | "keywords"> = {
  text: "I'm not sure I have a good answer for that. Leave your details and someone from our team will reply within one business day, or pick a topic below.",
  quickReplies: ["What services do you offer?", "Book a call", "Leave my details"],
  action: "lead",
};

export const INTENTS: Intent[] = [
  {
    id: "greeting",
    generic: true,
    keywords: ["hi", "hello", "hey", "good morning", "good afternoon", "good evening", "namaste"],
    text: "Hello! Ask me about our services, pricing, how we work or booking a call.",
    quickReplies: ["What services do you offer?", "How do you work?", "Book a call"],
  },
  {
    id: "thanks",
    generic: true,
    keywords: ["thanks", "thank you", "thx", "great", "perfect", "cheers"],
    text: "You're welcome. Anything else I can help with?",
    quickReplies: ["Book a call", "Leave my details"],
  },
  {
    id: "services",
    generic: true,
    keywords: ["services", "service", "what do you do", "offer", "capabilities", "help with", "what can you do"],
    text: "We bring digital marketing, creative production, web development and AI automation together: SEO and AI search visibility, Google Ads, social media, video editing and broadcast media, website design and development, AI automation, lead generation, brand strategy and content marketing.",
    links: [{ label: "See all services", href: "/services" }],
    quickReplies: ["SEO", "Google Ads", "Website development", "AI automation"],
  },
  {
    id: "seo",
    keywords: ["seo", "search engine", "rank", "ranking", "google search", "organic", "keywords", "local seo"],
    text: "Our SEO work covers technical SEO, on-page and off-page SEO, local SEO and content optimisation, with an eye on how your business appears in AI-powered search too. No agency can guarantee rankings; we agree what we'll measure up front.",
    links: [
      { label: "SEO services", href: "/services/seo" },
      { label: "Local SEO", href: "/services/local-seo" },
    ],
    quickReplies: ["AI search (AEO/GEO)", "Book a call"],
  },
  {
    id: "ai-search",
    keywords: ["aeo", "geo", "ai search", "ai overviews", "chatgpt", "perplexity", "answer engine", "generative engine"],
    text: "Alongside traditional SEO we work on Answer Engine Optimisation (AEO) and Generative Engine Optimisation (GEO): helpful content, technical accessibility, clear information and a credible brand presence. No agency can guarantee placement in an AI-generated answer.",
    links: [{ label: "AI search visibility", href: "/services/geo-ai-search" }],
    quickReplies: ["SEO", "Book a call"],
  },
  {
    id: "ads",
    keywords: ["ads", "google ads", "ppc", "paid", "advertising", "campaign", "campaigns", "meta ads", "facebook ads", "remarketing"],
    text: "We plan and manage Google Ads and paid media around your audience, objectives, landing pages and measurable actions, with conversion tracking and regular reporting.",
    links: [
      { label: "Google Ads", href: "/services/google-ads" },
      { label: "Meta Ads", href: "/services/meta-ads" },
    ],
    quickReplies: ["Pricing", "Book a call"],
  },
  {
    id: "social",
    keywords: ["social", "social media", "instagram", "linkedin", "reels", "facebook", "content calendar"],
    text: "We develop social media strategies, creative content and platform-specific campaigns, from content planning and design to community engagement and paid social.",
    links: [{ label: "Social media marketing", href: "/services/social-media" }],
    quickReplies: ["Video editing", "Book a call"],
  },
  {
    id: "video",
    keywords: ["video", "editing", "video editing", "broadcast", "media", "post-production", "motion graphics", "youtube"],
    text: "We provide video editing, post-production, motion graphics and content preparation, plus broadcast-focused media support, with deliverables planned around the format and platform.",
    links: [{ label: "Tell us about your project", href: "/contact#form" }],
    quickReplies: ["Leave my details", "Book a call"],
  },
  {
    id: "web",
    keywords: ["website", "web", "site", "web development", "ecommerce", "e-commerce", "landing page", "cms", "redesign", "shopify", "wordpress"],
    text: "We design and develop modern websites: business sites, e-commerce, landing pages and CMS builds, with attention to user experience, performance, accessibility and search-friendly foundations.",
    links: [
      { label: "Website development", href: "/services/website-development" },
      { label: "Ecommerce growth", href: "/services/ecommerce" },
    ],
    quickReplies: ["Pricing", "Book a call"],
  },
  {
    id: "automation",
    keywords: ["ai", "automation", "automate", "agent", "agents", "chatbot", "workflow", "workflows", "crm", "integration", "integrations"],
    text: "We build practical AI workflows: lead qualification, CRM automation, enquiry management, reporting automation and system integrations, with human approval wherever decisions need attention.",
    links: [{ label: "AI automation", href: "/services/ai-automation" }],
    quickReplies: ["Book a call", "Leave my details"],
  },
  {
    id: "leads",
    keywords: ["leads", "lead generation", "funnel", "funnels", "enquiries", "conversion", "cro", "nurture"],
    text: "We connect landing pages, campaigns, content and follow-up journeys into a more structured approach to lead generation, including conversion optimisation and CRM integration.",
    links: [
      { label: "Lead generation", href: "/services/lead-generation" },
      { label: "Marketing funnels", href: "/services/marketing-funnels" },
    ],
    quickReplies: ["Book a call"],
  },
  {
    id: "brand",
    keywords: ["brand", "branding", "logo", "identity", "positioning", "guidelines"],
    text: "We bring together positioning, messaging and visual direction: brand strategy, visual identity, brand guidelines and creative direction.",
    links: [{ label: "Brand strategy", href: "/services/branding" }],
    quickReplies: ["Book a call"],
  },
  {
    id: "content",
    keywords: ["content", "blog", "copywriting", "articles", "writing", "email marketing", "newsletter"],
    text: "We plan and write content with a clear purpose: SEO content, website copy, blog articles, educational resources and email marketing.",
    links: [
      { label: "Content marketing", href: "/services/content-marketing" },
      { label: "Email marketing", href: "/services/email-marketing" },
    ],
    quickReplies: ["SEO", "Book a call"],
  },
  {
    id: "pricing",
    keywords: ["price", "pricing", "cost", "costs", "how much", "budget", "quote", "packages", "package", "plans", "rates", "fee", "fees"],
    text: "Our plans and growth packages are on the pricing pages. Every project is scoped to your goals, so the best next step for an exact figure is a short call or a written brief.",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Growth packages", href: "/services/growth-packages" },
    ],
    quickReplies: ["Book a call", "Leave my details"],
  },
  {
    id: "book",
    keywords: ["book", "booking", "call", "meeting", "demo", "consultation", "schedule", "appointment", "talk to sales", "sales"],
    text: "You can pick a time on our Talk to Sales page. Calls are free video calls of 30 to 45 minutes, shown in your own time zone.",
    links: [{ label: "Book a call", href: "/talk-to-sales" }],
    quickReplies: ["What happens on the call?", "Leave my details"],
  },
  {
    id: "call-agenda",
    keywords: ["what happens on the call", "agenda", "prepare", "what to expect"],
    text: "We talk through your goals, where you are today and whether we're the right team to help, with no obligation to go ahead. You leave with clear next steps in writing.",
    links: [{ label: "Book a call", href: "/talk-to-sales" }],
  },
  {
    id: "process",
    keywords: ["process", "how do you work", "how you work", "approach", "steps", "onboarding", "get started", "start"],
    text: "We work in four stages: Discover (your business, audience and challenges), Strategise (priorities, deliverables and how progress is measured), Execute (we design, build and launch in structured stages) and Optimise (we review against the agreed objectives and plan the next stage).",
    links: [{ label: "Start a project", href: "/contact#form" }],
    quickReplies: ["Book a call", "Pricing"],
  },
  {
    id: "timeline",
    keywords: ["how long", "timeline", "turnaround", "deadline", "when can you start", "duration"],
    text: "It depends on the scope. Timelines, deliverables and responsibilities are agreed in writing during the strategy stage, before any work starts.",
    quickReplies: ["Book a call", "Leave my details"],
  },
  {
    id: "results",
    keywords: ["guarantee", "guaranteed", "results", "roi", "promise", "case study", "case studies", "portfolio", "examples", "clients"],
    text: "We don't promise specific results; we agree the objectives and measures up front and report against them. You can see examples of our work in the portfolio and case studies.",
    links: [
      { label: "Portfolio", href: "/portfolio" },
      { label: "Case studies", href: "/case-studies" },
    ],
    quickReplies: ["Book a call"],
  },
  {
    id: "location",
    keywords: ["where", "office", "address", "located", "location", "bhopal", "india", "country", "remote", "visit"],
    text: `Our only office is in Bhopal, India: ${address}. We work remotely with businesses across India, the UK, the USA, Canada and the UAE.`,
    links: [{ label: "Open in Google Maps", href: siteConfig.address.mapsUrl }],
    quickReplies: ["Book a call"],
  },
  {
    id: "contact",
    keywords: ["contact", "email", "mail", "reach", "phone", "number", "whatsapp"],
    text: `You can email us at ${siteConfig.email} or send a brief through the contact form. We reply within one business day.`,
    links: [
      { label: "Contact form", href: "/contact#form" },
      { label: `Email ${siteConfig.email}`, href: `mailto:${siteConfig.email}` },
    ],
    quickReplies: ["Leave my details"],
  },
  {
    id: "human",
    keywords: ["human", "person", "agent please", "real person", "talk to someone", "someone", "team", "talk to a person", "leave my details", "callback", "call me"],
    text: "Of course. Leave your details below and someone from our team will reply within one business day.",
    action: "lead",
  },
  {
    id: "partners",
    keywords: ["partner", "partners", "partnership", "referral", "affiliate", "white label", "agency partner"],
    text: "Our partner programme page explains how partnering with us works and how to apply.",
    links: [{ label: "Partner programme", href: "/partners" }],
  },
  {
    id: "careers",
    keywords: ["job", "jobs", "career", "careers", "hiring", "vacancy", "internship", "work for you"],
    text: "Open roles are listed on our careers page.",
    links: [{ label: "Careers", href: "/careers" }],
  },
  {
    id: "ongoing",
    keywords: ["ongoing", "retainer", "monthly", "maintenance", "support"],
    text: "Yes. We work on defined projects as well as ongoing arrangements where strategy, execution, maintenance and optimisation develop over time.",
    quickReplies: ["Pricing", "Book a call"],
  },
];
