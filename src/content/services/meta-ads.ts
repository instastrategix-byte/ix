import type { ServiceDetail } from "./types";

export const service: ServiceDetail = {
  slug: "meta-ads",
  metaTitle: "Meta Ads Management: Facebook & Instagram Ads",
  metaDescription:
    "Facebook and Instagram ads built on structured creative testing, Conversions API tracking and targets set from your margins, with Advantage+ used where it fits.",
  headline: "Meta ads built on creative testing and conversion data you can trust",
  standfirst:
    "Facebook and Instagram campaigns where creative does the targeting, the Conversions API feeds Meta clean signals, and budgets follow what actually produces customers.",
  overview: [
    "Paid social has changed. Detailed interest targeting matters far less than it used to, and Meta's automated delivery, including Advantage+ campaigns, now decides most of who sees your ads. That leaves two levers that matter most: the creative you give the system, and the conversion signals you send back to it.",
    "Most struggling accounts fall down on one or both. The same few ads run for months until performance fades. The pixel misses conversions because of browser privacy changes and consent choices, or counts low-value actions as wins. Campaigns are split into so many small ad sets that none gets enough data to learn.",
    "We fix measurement first, with the Conversions API alongside the Meta pixel, proper event deduplication and, where it makes sense, offline or CRM events so Meta learns which people become customers. Then we build a simple account structure and a steady creative testing programme: new concepts, hooks and formats each month, judged on the outcomes that matter to your business.",
    "You own the ad account and Business Manager assets. We work inside them with access you control, and ad spend is paid by you directly to Meta, separate from our fee. Where it suits your audience, we can extend the same approach to LinkedIn or TikTok.",
  ],
  signals: [
    "Results were good for a while, then costs rose and you are not sure why.",
    "The same handful of ads has been running for months.",
    "Purchases or leads in Ads Manager do not match what your shop or CRM records.",
    "You have never set up the Conversions API, or are not sure if it is deduplicating correctly.",
    "Leads from Facebook forms are cheap but rarely turn into customers.",
    "Your account is split into many small ad sets that never leave the learning phase.",
  ],
  audience: [
    {
      title: "Direct-to-consumer and ecommerce brands",
      description:
        "Online stores with visual products that need prospecting and retargeting run against product margins, using catalogue ads and Advantage+ where they fit.",
    },
    {
      title: "Lead-generation businesses",
      description:
        "Service providers, education and local businesses that need paid social to bring enquiries that sales can actually convert.",
    },
    {
      title: "B2B brands building demand",
      description:
        "Companies that use Meta and LinkedIn to reach buyers before they are searching, alongside search campaigns that capture intent.",
    },
    {
      title: "Teams with creative but no system",
      description:
        "Brands producing content who want a structured way to test it in paid campaigns and learn what actually works.",
    },
  ],
  notFor: [
    "Businesses that cannot supply or fund a steady flow of new creative. Paid social runs on fresh ads; without them, performance fades.",
    "Very small budgets where Meta cannot gather enough conversions to optimise. We will tell you honestly if that is likely.",
    "Anyone expecting guaranteed returns from ad spend. Auction costs and audience behaviour change constantly.",
  ],
  deliverables: [
    {
      title: "Tracking and signal quality",
      description: "Conversion data accurate enough for Meta's delivery to optimise against real outcomes.",
      items: [
        "Meta pixel and Conversions API set-up with event deduplication",
        "Event Match Quality review and improvement",
        "Aggregated event and domain verification checks",
        "Offline and CRM conversion uploads for qualified leads and sales",
        "Consent-aware tracking set-up for UK and EEA visitors",
      ],
    },
    {
      title: "Strategy and account structure",
      description: "A simple structure that gives the algorithm room to learn and you a clear view of what works.",
      items: [
        "Unit-economics model and target cost per acquisition or ROAS",
        "Consolidated campaign structure for prospecting and retargeting",
        "Advantage+ shopping and audience campaigns where appropriate",
        "First-party audiences and exclusions from customer lists",
        "Catalogue and product feed set-up for ecommerce",
      ],
    },
    {
      title: "Creative testing",
      description: "A steady supply of new ideas, tested properly and judged on business outcomes.",
      items: [
        "Monthly creative briefs based on test results and customer insight",
        "Static, carousel, video and user-generated style concepts",
        "Hook, angle and format testing with a documented test log",
        "Ad copy and headline variants",
        "Creative fatigue monitoring and refresh plan",
      ],
    },
    {
      title: "Ongoing management",
      description: "The weekly work that keeps spend going where it pays back.",
      items: [
        "Budget pacing and reallocation",
        "Lead form quality checks and qualifying questions",
        "Landing-page recommendations for paid social traffic",
        "Ad policy, rejection and account health monitoring",
        "LinkedIn or TikTok campaigns where they suit your audience",
      ],
    },
    {
      title: "Reporting",
      description: "Reports that start with customers and revenue, then explain the platform numbers behind them.",
      items: [
        "Looker Studio dashboard combining Meta, GA4 and CRM data",
        "Monthly report with creative insights and next actions",
        "Quarterly strategy review",
      ],
    },
  ],
  process: [
    {
      title: "Audit",
      timing: "Weeks 1–2",
      description:
        "We review account history, tracking, structure, creative performance and landing pages, and talk to you about margins, customers and sales process.",
      outputs: ["Account audit", "Tracking gap report", "Unit-economics model"],
    },
    {
      title: "Fix measurement",
      timing: "Weeks 2–4",
      description:
        "We set up or repair the pixel, Conversions API, deduplication and offline events, then check Meta's reported conversions against your own records.",
      outputs: ["Verified tracking", "Measurement documentation"],
    },
    {
      title: "Build and first creative round",
      timing: "Weeks 3–5",
      description:
        "We restructure campaigns, build audiences and exclusions, and launch a first round of creative concepts designed to test distinct angles.",
      outputs: ["Launched campaigns", "First creative test round"],
    },
    {
      title: "Learn",
      timing: "Weeks 5–10",
      description:
        "Delivery needs data to settle. We read early results carefully, avoid changes that reset learning without reason, and brief the next round of creative from what we see.",
      outputs: ["Weekly check-ins", "Test log", "Second creative round"],
    },
    {
      title: "Scale and refresh",
      timing: "Ongoing, from around month 3",
      description:
        "We scale budgets behind what works, refresh creative before fatigue sets in and expand into new formats, audiences or platforms when the data supports it.",
      outputs: ["Monthly report", "Monthly creative briefs", "Quarterly strategy review"],
    },
  ],
  metrics: [
    { name: "Cost per acquisition or qualified lead", why: "What you pay for an outcome that matters, compared with the affordable figure from your unit economics." },
    { name: "ROAS and contribution margin", why: "For ecommerce, revenue only matters once product costs, shipping and returns are accounted for." },
    { name: "Lead-to-customer rate by campaign", why: "Cheap leads that never buy are not cheap. CRM data shows which campaigns bring real customers." },
    { name: "Creative hit rate and fatigue", why: "How many new concepts beat the current best, and how quickly winners wear out, tells us how much creative to produce." },
    { name: "New versus returning customers", why: "Shows whether ads are finding new buyers or mostly reaching people who would have bought anyway." },
    { name: "Event Match Quality", why: "A measure of how well your conversion data can be matched to Meta users, which affects how well delivery optimises." },
  ],
  engagements: [
    {
      name: "Meta Ads audit",
      description:
        "A review of tracking, structure, creative and landing pages with a prioritised fix list your team can act on.",
      timeline: "2–3 weeks",
      bestFor: "Teams running ads in-house, or anyone wanting a second opinion.",
    },
    {
      name: "Ongoing paid social management",
      description:
        "Tracking, account build, weekly management and a monthly creative testing programme, with reporting and a named specialist.",
      timeline: "Monthly, with a 3-month initial term",
      bestFor: "Businesses that want paid social run end to end and tied to revenue.",
    },
    {
      name: "Conversions API and tracking set-up",
      description:
        "Pixel, Conversions API, deduplication and offline event set-up, documented and handed over without ongoing management.",
      timeline: "2–4 weeks",
      bestFor: "Teams who manage their own campaigns but need reliable data underneath them.",
    },
  ],
  stack: [
    "Meta Ads Manager",
    "Meta Business Manager",
    "Meta Conversions API",
    "Meta Events Manager",
    "Google Tag Manager",
    "Google Analytics 4",
    "Shopify",
    "HubSpot",
    "Looker Studio",
    "LinkedIn Campaign Manager",
    "TikTok Ads Manager",
  ],
  faqs: [
    {
      question: "Who owns the ad account?",
      answer:
        "You do. We work inside your Business Manager with partner access you control. If you do not have one, we set it up in your name. If we part ways, you keep the account, pixel, audiences and history.",
    },
    {
      question: "Why does the Conversions API matter?",
      answer:
        "Browser privacy features and ad blockers stop the pixel seeing some conversions. The Conversions API sends events from your server or platform as well, deduplicated against the pixel, so Meta gets a more complete picture and optimises better.",
    },
    {
      question: "Should we use Advantage+ campaigns?",
      answer:
        "Often, but not blindly. Advantage+ can work well with good conversion data and plenty of creative, but it offers less control. We usually test it against a manual structure and check whether it is finding new customers or mostly retargeting existing ones.",
    },
    {
      question: "Who makes the creative?",
      answer:
        "We write briefs and can produce static and simple video ads ourselves. For filmed or user-generated content we work with your team or creators. Either way, each round of creative is planned from what the last round taught us.",
    },
    {
      question: "How much creative do we need?",
      answer:
        "It depends on budget. Larger budgets wear out ads faster and need more new concepts each month. We agree a realistic volume at the start and adjust it based on how quickly ads fatigue in your account.",
    },
    {
      question: "Do you run LinkedIn or TikTok ads too?",
      answer:
        "Yes, where your audience is there. LinkedIn suits B2B targeting by role and company, and TikTok suits younger consumer audiences and native video. We recommend them only when they fit the plan, not by default.",
    },
    {
      question: "Is your fee included in our ad spend?",
      answer:
        "No. You pay Meta directly for ad spend and we invoice our management fee separately, so spend stays transparent. Fees are set out on our pricing page.",
    },
  ],
  relatedServices: ["google-ads", "social-media", "marketing-funnels", "ecommerce"],
  tools: ["roi-roas-calculator", "cpc-cpa-calculator", "conversion-rate-calculator", "utm-builder"],
  guides: ["google-ads-vs-meta-ads", "performance-marketing-roi", "social-media-marketing-for-business", "landing-page-design-lead-generation", "digital-marketing-metrics"],
};
