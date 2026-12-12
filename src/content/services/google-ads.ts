import type { ServiceDetail } from "./types";

export const service: ServiceDetail = {
  slug: "google-ads",
  metaTitle: "Google Ads Management: Search, PMax & Shopping",
  metaDescription:
    "Google Ads management built on clean conversion tracking and bid targets set from your margins: Search, Performance Max, Shopping, Demand Gen and YouTube.",
  headline: "Google Ads run on your unit economics, not on the platform's suggestions",
  standfirst:
    "Accurate conversion tracking, bid targets worked out from your margins, and campaigns across Search, Performance Max, Shopping and YouTube that are managed for profit rather than clicks.",
  overview: [
    "Most under-performing Google Ads accounts have the same few problems. Conversion tracking counts the wrong things, or counts the right things twice. Bidding targets were picked because they sounded reasonable, not because the business can afford them. Broad match and automated campaigns spend on searches nobody reviewed, and every ad sends people to a homepage that was never built to convert paid traffic.",
    "We start with measurement, because Google's bidding is only as good as the signals you feed it. That means GA4 and Google Tag Manager set up properly, enhanced conversions, Consent Mode v2 where you have EEA or UK traffic, and, for lead-generation businesses, importing qualified leads and closed sales from your CRM so the algorithm learns which clicks become revenue, not just which ones fill in a form.",
    "From there we work out what a customer is worth to you and what you can afford to pay for one, set CPA or ROAS targets from those numbers, and build campaigns around them. Then the ongoing work starts: search-term reviews, negative keywords, creative and asset testing, landing-page improvements and budget moves based on what the data shows.",
    "You own the ad account, always. We work inside it with access you grant and can remove at any time, so your data, history and audiences stay with you whatever happens. Our management fee is billed separately from your ad spend, which you pay directly to Google.",
  ],
  signals: [
    "You are spending on Google Ads but cannot say which campaigns produce customers rather than clicks.",
    "Conversions in Google Ads do not match the leads or orders you actually see.",
    "Performance Max is taking most of your budget and you cannot tell what it is doing.",
    "Search-term reports are full of irrelevant queries you are paying for.",
    "Your CPA or ROAS target was never checked against your margins.",
    "Your agency or freelancer owns the ad account, or you do not have admin access to it.",
  ],
  audience: [
    {
      title: "Lead-generation businesses",
      description:
        "Service firms, B2B companies and professional practices that win work through calls and forms, and need paid search to bring qualified enquiries, not just volume.",
    },
    {
      title: "Ecommerce brands",
      description:
        "Online stores that need Shopping and Performance Max run against product margins, with a clean Merchant Center feed and sensible product segmentation.",
    },
    {
      title: "Businesses taking ads in-house or switching agency",
      description:
        "Teams that want an account rebuilt on solid tracking, with full ownership and documentation they can keep.",
    },
    {
      title: "Companies launching into new markets",
      description:
        "Businesses that need demand quickly while organic search catches up, and want spend controlled from the first day.",
    },
  ],
  notFor: [
    "Businesses that cannot measure a conversion at all, such as no form, call tracking or online checkout. We will fix tracking first, but ads will not run until it works.",
    "Budgets too small to gather enough conversion data for Google's bidding to learn. We will tell you honestly if your market and budget make that likely, and suggest alternatives.",
    "Anyone wanting guaranteed returns from ad spend. Auctions, competitors and demand change daily; what we commit to is disciplined management and transparent reporting.",
  ],
  deliverables: [
    {
      title: "Measurement and tracking",
      description: "Conversion data accurate enough for you to make decisions and for Google's bidding to learn from.",
      items: [
        "GA4 and Google Tag Manager audit and set-up",
        "Enhanced conversions for web and leads",
        "Consent Mode v2 implementation for EEA and UK traffic",
        "Offline conversion imports from your CRM (qualified leads and closed sales)",
        "Call tracking and conversion value rules where relevant",
        "Conversion action review so only meaningful actions drive bidding",
      ],
    },
    {
      title: "Strategy and account structure",
      description: "Campaigns organised around how your customers search and what each product or service is worth.",
      items: [
        "Unit-economics model: margin, customer value and affordable CPA or ROAS",
        "Account structure across Search, Performance Max, Shopping, Demand Gen and YouTube where relevant",
        "Bidding strategy selection and target setting tied to the model",
        "Keyword research and match-type plan",
        "Audience signals and first-party data lists",
      ],
    },
    {
      title: "Ongoing campaign management",
      description: "The weekly work that keeps spend going to searches and placements that pay back.",
      items: [
        "Search-term reviews and negative keyword lists",
        "Performance Max asset group, search theme and brand exclusion management",
        "Merchant Center feed optimisation and product segmentation for Shopping",
        "Budget pacing and reallocation between campaigns",
        "Policy, disapproval and account health monitoring",
      ],
    },
    {
      title: "Creative and landing pages",
      description: "Ads and pages that match the search, answer the buyer's questions and make the next step obvious.",
      items: [
        "Responsive search ad copy and asset testing",
        "Image and video assets for Performance Max, Demand Gen and YouTube",
        "Landing-page recommendations or new pages built for paid traffic",
        "Message-match reviews between keyword, ad and page",
        "Structured A/B tests with documented results",
      ],
    },
    {
      title: "Reporting",
      description: "Reports that start with customers and revenue, then explain the platform metrics behind them.",
      items: [
        "Looker Studio dashboard combining Google Ads, GA4 and CRM data",
        "Monthly report with commentary and next actions",
        "Quarterly strategy review against your unit economics",
      ],
    },
  ],
  process: [
    {
      title: "Account and tracking audit",
      timing: "Weeks 1–2",
      description:
        "We review the account history, conversion set-up, search terms, campaign structure and landing pages, and talk to you about margins, sales process and what a good customer looks like.",
      outputs: ["Account audit", "Tracking gap report", "Unit-economics model"],
    },
    {
      title: "Fix measurement",
      timing: "Weeks 2–4",
      description:
        "We implement or repair GA4, Tag Manager, enhanced conversions, Consent Mode v2 and CRM imports, then check that what Google Ads reports matches what your business records.",
      outputs: ["Verified conversion tracking", "Measurement documentation"],
    },
    {
      title: "Plan and build",
      timing: "Weeks 3–5",
      description:
        "We restructure or build campaigns, write ads, set up feeds and audiences, agree bidding targets with you and flag any landing pages that need work before launch.",
      outputs: ["Campaign plan", "Launched or restructured campaigns", "Landing-page brief"],
    },
    {
      title: "Learn and stabilise",
      timing: "Weeks 5–10",
      description:
        "Automated bidding needs time and data to settle. We watch search terms and spend closely, add negatives, and avoid making changes that reset learning without good reason.",
      outputs: ["Weekly check-ins", "First negative keyword and exclusion lists"],
    },
    {
      title: "Optimise and scale",
      timing: "Ongoing, from around month 3",
      description:
        "We test ads, assets and landing pages, move budget towards what pays back, adjust targets as your margins or capacity change, and expand into new campaign types when the data supports it.",
      outputs: ["Monthly report", "Test log", "Quarterly strategy review"],
    },
  ],
  metrics: [
    { name: "Cost per qualified lead or acquisition", why: "What you pay for an outcome that matters, measured against the affordable CPA from your unit economics." },
    { name: "ROAS and contribution margin", why: "For ecommerce, revenue per pound spent only matters once product margins and costs are taken into account." },
    { name: "Offline conversions and pipeline", why: "Qualified leads and closed sales imported from your CRM show which campaigns bring real customers, not just form fills." },
    { name: "Conversion rate by landing page", why: "Shows whether the problem is the traffic or the page it lands on." },
    { name: "Search-term quality and wasted spend", why: "How much budget goes to irrelevant queries, and whether that share is shrinking." },
    { name: "Impression share lost to budget or rank", why: "Tells us whether growth is limited by budget, bids or ad quality, so we know which lever to pull." },
  ],
  engagements: [
    {
      name: "Google Ads audit",
      description:
        "A one-off review of tracking, structure, bidding, search terms and landing pages, with a prioritised fix list your team can act on.",
      timeline: "2–3 weeks",
      bestFor: "Businesses managing ads in-house, or anyone who wants a second opinion before changing agency.",
    },
    {
      name: "Ongoing management",
      description:
        "Tracking set-up, campaign build and weekly management across the campaign types that suit your business, with monthly reporting and a named specialist.",
      timeline: "Monthly, with a 3-month initial term",
      bestFor: "Businesses that want paid search run end to end and tied to revenue.",
    },
    {
      name: "Tracking and measurement set-up",
      description:
        "GA4, Tag Manager, enhanced conversions, Consent Mode v2 and CRM conversion imports, set up and documented without ongoing management.",
      timeline: "3–6 weeks",
      bestFor: "Teams that run their own campaigns but need trustworthy data underneath them.",
    },
  ],
  stack: [
    "Google Ads",
    "Google Ads Editor",
    "Google Analytics 4",
    "Google Tag Manager",
    "Google Merchant Center",
    "Looker Studio",
    "HubSpot",
    "Salesforce",
    "CallRail",
    "YouTube",
  ],
  faqs: [
    {
      question: "Who owns the ad account?",
      answer:
        "You do, always. If you already have an account we work inside it; if not, we set one up in your name with your billing details. We access it through our manager account with permissions you control, and if we ever part ways you keep the account, its history, audiences and conversion data.",
    },
    {
      question: "Is your fee included in my ad spend?",
      answer:
        "No. Ad spend is paid by you directly to Google, and our management fee is invoiced separately. That keeps spend transparent and means you can see exactly what Google charged. Fees are set out on our pricing page.",
    },
    {
      question: "How do you decide our CPA or ROAS target?",
      answer:
        "From your numbers, not a benchmark. We look at gross margin, average order or contract value, how often customers come back and how many leads turn into sales, then work out what you can afford to pay for a customer while staying profitable. That figure becomes the target bidding works towards.",
    },
    {
      question: "Should we use Performance Max?",
      answer:
        "Sometimes. It can work well for ecommerce with a good product feed and for businesses with strong conversion data, but it gives you less control and visibility than Search. We usually run it alongside Search with brand exclusions, clear asset groups and good conversion signals, and check whether it is finding new customers or just claiming ones you would have won anyway.",
    },
    {
      question: "Why do you care so much about conversion tracking?",
      answer:
        "Because Google's automated bidding optimises towards whatever you tell it is a conversion. If tracking counts spam leads, duplicates or page views, it will find more of those. Enhanced conversions, Consent Mode v2 and CRM imports give the algorithm better signals, which usually matters more than any campaign setting.",
    },
    {
      question: "How long before we see results?",
      answer:
        "Search campaigns start bringing traffic as soon as they launch, but automated bidding typically needs several weeks of conversion data to settle. We would expect a clear read on performance within two to three months, depending on budget and how many conversions the account gets.",
    },
    {
      question: "Can you build our landing pages?",
      answer:
        "Yes. We can brief changes to your existing pages, or design and build dedicated landing pages for paid traffic. Often the landing page, not the campaign, is where the biggest improvement is.",
    },
    {
      question: "What do you need from us to start?",
      answer:
        "Admin access to Google Ads, GA4, Tag Manager and Merchant Center if you sell online, a conversation about margins and your sales process, and access to your CRM or a regular export so we can import offline conversions.",
    },
  ],
  relatedServices: ["website-development", "ecommerce", "seo"],
  tools: ["roi-roas-calculator", "cpc-cpa-calculator", "conversion-rate-calculator", "utm-builder"],
  guides: ["performance-marketing-roi", "google-ads-vs-meta-ads", "landing-page-design-lead-generation", "digital-marketing-metrics"],
};
