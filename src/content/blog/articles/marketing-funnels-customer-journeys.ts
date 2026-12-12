import type { Article } from "../types";

export const article: Article = {
  slug: "marketing-funnels-customer-journeys",
  title: "Marketing Funnels and Customer Journeys",
  metaTitle: "Marketing Funnels and Customer Journey Mapping Guide",
  metaDescription:
    "Funnel models compared — AIDA, TOFU/MOFU/BOFU and the flywheel — plus a practical journey-mapping method, content for each stage and how to find funnel leaks.",
  excerpt:
    "Funnels are useful simplifications of messy buying behaviour. Learn where each model helps, where it misleads, and how to map and fix the journey your customers actually take.",
  category: "Growth Marketing",
  primaryKeyword: "marketing funnel",
  relatedKeywords: [
    "tofu mofu bofu content examples",
    "funnel vs flywheel marketing",
    "how to map a customer journey",
    "b2b buying group journey",
    "how to find leaks in a marketing funnel",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "A funnel is a model for organising marketing work, not a description of how people buy; real journeys loop, stall and skip stages.",
    "Journey maps built from customer interviews and behavioural data reveal touchpoints that funnel diagrams leave out, especially after the sale.",
    "In B2B, a buying group researches mostly without you — Gartner research reported that buyers spend just 17% of their time meeting potential suppliers.",
    "Diagnose leaks by measuring stage-to-stage conversion, then investigate the worst drop with qualitative evidence before changing anything.",
  ],
  intro: [
    "Almost every marketing plan contains a funnel diagram: a wide band of awareness at the top, a narrow sliver of customers at the bottom. It is a helpful picture for allocating budget and content. It is also a poor picture of how anyone actually decides to buy something — and teams that confuse the two end up optimising stages their customers never pass through in that order.",
    "This guide compares the main funnel models and their limits, sets out a practical method for mapping real customer journeys, suggests content for each stage, explains what changes when a group rather than a person makes the decision, and shows how to find and fix the leaks that cost you the most.",
  ],
  body: [
    { type: "h2", text: "Three funnel models and what each is good for" },
    {
      type: "p",
      text: "Funnel models are lenses. Each highlights something different, and each hides something. Choose the one that answers the question you are asking.",
    },
    {
      type: "table",
      caption: "Common funnel models compared",
      head: ["Model", "Stages", "Most useful for", "Main blind spot"],
      rows: [
        ["AIDA", "Attention → Interest → Desire → Action", "Structuring a single ad, email or landing page", "Ends at the sale; ignores retention and referral"],
        ["TOFU / MOFU / BOFU", "Top, middle and bottom of funnel", "Planning content and campaigns by buyer readiness", "Implies a neat, one-way progression"],
        ["Flywheel", "Attract → Engage → Delight, in a loop", "Making customers a source of growth, not an endpoint", "Harder to map onto budgets and channel reports"],
      ],
    },
    {
      type: "p",
      text: "HubSpot, which popularised the flywheel, argues that the funnel's major flaw is that it treats customers as an afterthought rather than a driving force. Its model adds two practical ideas: *forces*, the activities that speed the wheel up (content, automation, proactive service), and *friction*, anything that slows it down — siloed teams, confusing pricing, poor handovers. Spotting friction is often the fastest win.",
    },
    {
      type: "answer",
      question: "What is the difference between a marketing funnel and a customer journey?",
      text: "A marketing funnel is an internal model that groups prospects by readiness to buy so you can plan content and measure conversion between stages. A customer journey is the actual sequence of needs, questions, touchpoints and emotions a customer experiences, including after purchase. The funnel organises your work; the journey shows what customers really do.",
    },

    { type: "h2", text: "Mapping the journey your customers actually take" },
    {
      type: "p",
      text: "A journey map should be built from evidence, not from a whiteboard session about what the team hopes happens. The method below works for a single segment and can be completed in two to three weeks.",
    },
    {
      type: "steps",
      title: "A five-step journey mapping method",
      items: [
        { title: "Pick one segment and one outcome", text: "For example, “operations managers at 50–200 person firms buying their first automation project”. One map per segment keeps it specific." },
        { title: "Interview recent buyers and near-misses", text: "Six to ten conversations with people who bought, and a few who chose an alternative. Ask what triggered the search, who else was involved and what nearly stopped them." },
        { title: "Pull behavioural data", text: "Landing pages, paths to conversion, content consumed before enquiry, time from first visit to sale, CRM stage history." },
        { title: "Draw the map", text: "Columns for each phase; rows for the customer's goal, questions, touchpoints, emotions and the moments of doubt." },
        { title: "Mark gaps and owners", text: "Highlight questions you never answer and touchpoints no team owns. These become the action list." },
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Start from the trigger",
      text: "The most valuable column is usually the first: what happened that made someone start looking? Triggers such as a new regulation, a failed audit or a key person leaving are the buying situations your content and ads should be linked to.",
    },

    { type: "h2", text: "Touchpoints and content for each stage" },
    {
      type: "p",
      text: "Once you know the real questions at each phase, content planning becomes a matter of answering them in the formats and places customers already use. The TOFU/MOFU/BOFU split remains a practical way to organise that work.",
    },
    {
      type: "compare",
      title: "Matching content to buyer readiness",
      left: {
        label: "Earlier-stage content (problem-aware)",
        items: [
          "Guides that explain the problem and its cost",
          "Checklists, calculators and benchmarks",
          "Short social and video explainers",
          "Search content targeting “how to” and “why” queries",
        ],
      },
      right: {
        label: "Later-stage content (solution-aware)",
        items: [
          "Comparison pages and honest alternatives",
          "Pricing explanations and scoping guides",
          "Case studies with method and outcome",
          "Demos, consultations and proposal templates",
        ],
      },
    },
    {
      type: "p",
      text: "Middle-of-funnel content bridges the two — webinars, detailed how-to guides, implementation plans — and it is where email nurture earns its place. Our guide to [email marketing automation](/blog/email-marketing-automation) covers sequencing those messages, and [SEO content strategy](/blog/seo-content-strategy) explains how to choose topics that match each stage's search intent. Don't forget post-purchase touchpoints: onboarding, support, invoices and renewals are part of the journey too, and they decide whether the flywheel turns.",
    },

    { type: "h2", text: "B2B journeys and buying groups" },
    {
      type: "p",
      text: "In B2B, the “customer” is rarely one person. A finance lead, an end user, IT and a senior sponsor each enter the journey at different points with different questions — and they spend most of their time without you in the room. Gartner research reported by *CRM Magazine* found that B2B buyers spend just 17% of their time meeting potential suppliers, 45% researching independently and 22% in meetings with other members of the buying group.",
    },
    {
      type: "p",
      text: "If you are one of three suppliers on a shortlist, that leaves you a very small share of direct contact. The implication is to equip your champion to sell internally when you are absent:",
    },
    {
      type: "ul",
      items: [
        "Create role-specific content: a business case for finance, a security and integration summary for IT, a day-in-the-life for end users.",
        "Publish pricing guidance or ranges so the group can self-qualify before a call.",
        "Offer shareable assets — one-page summaries, ROI models and comparison tables — that survive being forwarded.",
        "Track account-level engagement, not just individual leads, so sales can see when several people from one company are researching.",
      ],
    },
    {
      type: "p",
      text: "Generating and qualifying those accounts is a topic in itself; see [lead generation strategies for B2B businesses](/blog/b2b-lead-generation-strategies).",
    },

    { type: "h2", text: "Diagnosing funnel leaks" },
    {
      type: "p",
      text: "A leak is a stage where unusually many people drop out compared with your history, your other segments or a reasonable expectation. Finding it requires stage-to-stage conversion rates, not just top-line totals.",
    },
    {
      type: "flow",
      title: "A typical lead-generation funnel to instrument",
      items: ["Visit", "Engaged session", "Key page view", "Enquiry", "Qualified lead", "Proposal", "Customer"],
    },
    {
      type: "ol",
      items: [
        "**Instrument every stage.** GA4's funnel exploration lets you define up to 10 steps and choose an open funnel (users can enter at any step) or a closed one (they must start at step one). An “engaged session”, in GA4's terms, is one lasting over 10 seconds, including a key event or viewing two or more pages. CRM stages cover what happens after the enquiry.",
        "**Calculate each step's conversion rate** — people reaching the next stage divided by people at this stage. Our [conversion rate calculator](/tools/conversion-rate-calculator) is handy for quick checks.",
        "**Find the biggest relative drop**, then segment it by device, channel, landing page and audience. Leaks are usually concentrated, not uniform.",
        "**Add qualitative evidence** — session recordings, form analytics, sales call notes and short on-site surveys — to learn *why* people stop.",
        "**Fix, then re-measure** over a comparable period. Change one significant thing at a time where you can.",
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "The leak is not always where it shows",
      text: "A low proposal-to-customer rate may be caused upstream by ads that attract the wrong audience. Before redesigning the late stage, check whether the people entering the funnel match the segment you mapped. Leads from mismatched [paid campaigns](/blog/google-ads-vs-meta-ads) often look like a sales problem.",
    },
    {
      type: "p",
      text: "Many leaks are website problems in disguise: slow mobile pages, forms that ask too much, unclear next steps. Our guide to [website UX and conversion rate optimisation](/blog/ux-conversion-rate-optimisation) covers the most common fixes.",
    },
  ],
  faqs: [
    {
      question: "Is the marketing funnel dead?",
      answer:
        "No, but its role has narrowed. Funnels remain useful for planning content and measuring conversion between stages. They are misleading when treated as a literal description of buying behaviour, which loops and skips stages, or when they stop at the sale and ignore retention and referral.",
    },
    {
      question: "How many stages should my funnel have?",
      answer:
        "As few as you can measure reliably and act on. Most businesses work well with five to seven stages that map to real events — a visit, an engaged session, an enquiry, a qualified lead, a proposal and a sale. Stages you cannot track are guesses.",
    },
    {
      question: "How often should a customer journey map be updated?",
      answer:
        "Review it at least once a year, and whenever you launch a new offer, enter a new segment or see a sustained change in conversion data. Keep the interview notes and data sources with the map so the next update can build on them.",
    },
  ],
  conclusion: [
    "Funnels help you organise; journeys help you understand. Use a funnel model to plan content and measure stage-to-stage conversion, but build it on a journey map drawn from real buyers, including everyone in the buying group and everything that happens after the sale. Then work on the leak that costs you most, with evidence for why it is happening.",
    "If you want help instrumenting your funnel and turning the leaks into a prioritised plan, our [conversion-focused website team](/services/website-development) and [email marketing specialists](/services/email-marketing) can work through it with you, or you can [get in touch](/contact) to talk it through.",
  ],
  sources: [
    { title: "The Flywheel Model", publisher: "HubSpot", url: "https://www.hubspot.com/flywheel" },
    { title: "Buyer Enablement Is the Key to B2B Sales", publisher: "CRM Magazine (destinationCRM)", url: "https://www.destinationcrm.com/Articles/CRM-Insights/Insight/Buyer-Enablement-Is-the-Key-to-B2B-Sales-127790.aspx", date: "2018-10-01" },
    { title: "[GA4] Funnel exploration", publisher: "Google Analytics Help", url: "https://support.google.com/analytics/answer/9327974" },
    { title: "[GA4] Engagement rate and bounce rate", publisher: "Google Analytics Help", url: "https://support.google.com/analytics/answer/12195621" },
  ],
  related: ["b2b-lead-generation-strategies", "email-marketing-automation", "ux-conversion-rate-optimisation", "seo-content-strategy"],
  services: ["website-development", "email-marketing"],
  tools: ["conversion-rate-calculator", "utm-builder"],
};
