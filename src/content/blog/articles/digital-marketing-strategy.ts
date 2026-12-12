import type { Article } from "../types";

export const article: Article = {
  slug: "digital-marketing-strategy",
  title: "Building a Digital Marketing Strategy",
  metaTitle: "How to Build a Digital Marketing Strategy (Template)",
  metaDescription:
    "Write a digital marketing strategy that gets used: situation analysis, SMART objectives, audience inputs, channel choice, budget, plan and measurement.",
  excerpt:
    "A practical method for writing a 12-month digital marketing strategy document — from the situation analysis to the measurement plan — with a section-by-section template you can copy.",
  category: "Growth Marketing",
  primaryKeyword: "digital marketing strategy",
  relatedKeywords: [
    "how to write a digital marketing strategy",
    "digital marketing strategy template",
    "how to choose marketing channels for a small business",
    "how to allocate a digital marketing budget",
    "marketing objectives examples smart okr",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "A strategy is a set of choices — which customers, which problems, which channels and what you will not do — not a list of every tactic available.",
    "Start from evidence: a short situation analysis of performance, customers, competitors and capabilities should drive every later decision.",
    "Objectives need a commercial outcome, a number and a deadline; channel metrics belong underneath them, not in their place.",
    "Choose channels by where your audience's demand sits and what your team can sustain, then fund a small number properly rather than many thinly.",
    "Write the measurement plan before launch so you can tell, quarter by quarter, whether the strategy is working.",
  ],
  intro: [
    "Many businesses have plenty of digital marketing activity and no digital marketing strategy. There is a social calendar, an agency running ads, a newsletter that goes out when someone remembers, and a website that was redesigned two years ago. Each piece has its own owner and its own metrics, and nobody can say which of them is moving revenue.",
    "A strategy document fixes that by forcing choices into the open. This guide walks through writing one for the next six to twelve months: the analysis to do first, how to set objectives, how to pick channels and split budget, how to turn it into a plan, and how to measure it. A copyable outline sits at the end.",
  ],
  body: [
    { type: "h2", text: "What a digital marketing strategy document is for" },
    {
      type: "answer",
      question: "What should a digital marketing strategy include?",
      text: "A digital marketing strategy should include a situation analysis, clear commercial objectives, a defined target audience and positioning, the channels you will prioritise and why, a budget split, a quarterly plan with owners, and a measurement framework. It should fit on a few pages and explain what you will stop doing as well as start.",
    },
    {
      type: "p",
      text: "The document has three jobs. It aligns leadership, marketing and sales on what success looks like. It gives the team a filter for saying no to attractive distractions. And it gives you a baseline to review against, so next year's strategy is built on what was learned rather than on fresh opinions.",
    },
    {
      type: "p",
      text: "Keep the scope short to medium term. Long-range questions such as reducing dependence on rented platforms or building lifetime value belong in a [sustainable online growth strategy](/blog/sustainable-online-growth-strategy); this document is the working plan that sits beneath it.",
    },

    { type: "h2", text: "Step 1: Situation analysis" },
    {
      type: "p",
      text: "Before deciding where to go, establish where you are. Limit this to evidence that will change a decision — a 30-page audit nobody reads helps no one.",
    },
    {
      type: "table",
      caption: "Situation analysis: what to gather and why",
      head: ["Area", "Questions to answer", "Typical evidence"],
      rows: [
        ["Performance", "Which channels produce leads or sales, and at what cost?", "Analytics by channel, CRM source data, ad platform spend"],
        ["Customers", "Who buys, why, and how did they find you?", "Customer interviews, sales call notes, reviews, survey responses"],
        ["Competitors", "Where do they show up, and what do they claim?", "Search results, ad libraries, social profiles, pricing pages"],
        ["Capabilities", "What can the team actually produce and maintain?", "Headcount, skills, agency support, content backlog"],
        ["Constraints", "What limits the plan?", "Budget, regulation, sales capacity, seasonality"],
      ],
    },
    {
      type: "p",
      text: "Pay particular attention to tracking quality. If half your conversions show as “direct” or “(not set)”, fix that before trusting any channel comparison. Google Analytics' own guidance is to always use `utm_source`, `utm_medium` and `utm_campaign`, keep values consistently lowercase, and use one medium per channel; missing parameters produce “(not set)” values in reporting. Our [UTM builder](/tools/utm-builder) enforces that consistency.",
    },
    {
      type: "p",
      text: "Close the analysis with three to five plain-language findings, such as: “Organic search produces 60% of our qualified leads but we publish nothing new”, or “Paid social drives traffic but almost no enquiries”. Use your own numbers here — these findings are what the rest of the document responds to.",
    },

    { type: "h2", text: "Step 2: Objectives that connect to revenue" },
    {
      type: "p",
      text: "Objectives should describe a business outcome, not an activity. “Post three times a week” is a tactic. “Generate 120 sales-qualified leads per quarter by Q4 at under £150 each” is an objective. Either the SMART format (specific, measurable, achievable, relevant, time-bound) or objectives and key results (OKRs) work; what matters is that each objective has a number, a deadline and an owner.",
    },
    {
      type: "compare",
      title: "Weak versus strong objectives",
      left: {
        label: "Weak",
        items: ["Increase brand awareness", "Grow our social following", "Improve SEO", "Get more leads"],
      },
      right: {
        label: "Strong",
        items: [
          "Raise branded search volume 25% year on year by December",
          "Generate 40 enquiries a quarter from LinkedIn by Q3",
          "Rank in the top three for ten priority service terms within nine months",
          "Deliver 120 sales-qualified leads per quarter at under £150 each",
        ],
      },
    },
    {
      type: "p",
      text: "Limit yourself to three to five objectives. Underneath each, list the channel metrics that indicate progress — click-through rates, cost per lead, email open rates — but treat those as diagnostics. Our article on [digital marketing metrics that matter](/blog/digital-marketing-metrics) sets out a metric hierarchy for this.",
    },

    { type: "h2", text: "Step 3: Audience and positioning inputs" },
    {
      type: "p",
      text: "The strategy should name the specific customer segments you are prioritising and what each one needs to believe before buying. Two or three segments is plenty. For each, record the trigger that puts them in the market, the questions they ask, the objections they raise and where they look for answers.",
    },
    {
      type: "p",
      text: "Buying journeys rarely run in a straight line. Google's research on the “messy middle” describes the space between a purchase trigger and a decision as non-linear, the place where customers are won and lost, and notes that shoppers who do not feel confident about a purchase will not click “buy”. That is an argument for planning content and proof that reduce doubt at each stage, which our guide to [marketing funnels and customer journeys](/blog/marketing-funnels-customer-journeys) maps in detail.",
    },
    {
      type: "p",
      text: "Positioning — what category you compete in and why you are different — should be settled before channel plans are written. If it is not, flag it as a dependency; the work is covered in [brand positioning and digital identity](/blog/brand-positioning-digital-identity).",
    },

    { type: "h2", text: "Step 4: Channel selection" },
    {
      type: "p",
      text: "Choose channels with three filters: where your priority segments already spend attention, whether demand exists to capture or needs creating, and whether your team can sustain the channel at a quality that will work.",
    },
    {
      type: "steps",
      title: "Channel selection filters",
      items: [
        { title: "Audience presence", text: "Are your buyers there in useful numbers? Pew Research Center's 2026 data shows LinkedIn use among US adults rises to 51% for college graduates, against 31% overall — useful context for professional services." },
        { title: "Demand state", text: "If people already search for your solution, search (organic and paid) usually comes first. If they do not, social and content must create the demand." },
        { title: "Capability fit", text: "A channel you cannot feed consistently — video, for example — will underperform a simpler one done well." },
        { title: "Economics", text: "Estimate the cost per acquisition each channel must hit, using margin and customer value, before committing budget." },
      ],
    },
    {
      type: "p",
      text: "Most small and mid-sized businesses do better with two or three core channels run properly than seven run thinly. A common core is a well-converting website, search (SEO and paid), one social platform and email for nurture. Our comparison of [Google Ads and Meta Ads](/blog/google-ads-vs-meta-ads) helps if paid media is a candidate.",
    },

    { type: "h2", text: "Step 5: Budget allocation" },
    {
      type: "p",
      text: "Allocate budget across three buckets: always-on channels that you know work, growth bets you are scaling, and a smaller test budget for experiments. Revisit the split each quarter as evidence arrives.",
    },
    {
      type: "p",
      text: "Also decide the balance between short-term activation (ads and offers that drive immediate response) and longer-term brand building. Les Binet and Peter Field's 2013 IPA report *The Long and the Short of It* found an optimum of roughly 60:40 in favour of brand building, and their later *Effectiveness in Context* work put it at 62:38. Treat that as a reference point from large-brand effectiveness data, not a rule for a small business with a short runway — but do not let the brand share fall to zero by default.",
    },
    {
      type: "callout",
      tone: "tip",
      title: "Fund to learn, not to sprinkle",
      text: "A test budget too small to produce a meaningful number of conversions tells you nothing. Fewer, properly funded tests beat many under-funded ones.",
    },

    { type: "h2", text: "Step 6: The plan and the measurement framework" },
    {
      type: "p",
      text: "Turn the strategy into a quarterly roadmap: the initiatives for each channel, the owner, the dependencies and the date. Keep it at initiative level — “launch comparison landing pages for three core services” — and leave weekly tasks to the team's project tool.",
    },
    {
      type: "p",
      text: "Then define how you will measure. For each objective, specify the source of truth (usually your CRM or sales system, not an ad platform), the reporting cadence and the decision each review should prompt. Note your attribution approach too: in Google Analytics, the first-click, linear, time-decay and position-based models were removed in November 2023, leaving data-driven and last-click options, so set expectations about what reports can and cannot tell you.",
    },
    { type: "h3", text: "A copyable strategy outline" },
    {
      type: "ol",
      items: [
        "**Summary** — the three biggest choices in one paragraph.",
        "**Situation analysis** — three to five evidence-backed findings.",
        "**Objectives** — three to five, each with a number, deadline and owner.",
        "**Audience and positioning** — priority segments, triggers, objections.",
        "**Channel strategy** — chosen channels, their role and what you are deprioritising.",
        "**Budget** — always-on, growth and test buckets; brand versus activation.",
        "**Quarterly roadmap** — initiatives, owners, dates and dependencies.",
        "**Measurement** — sources of truth, dashboard, review cadence.",
        "**Risks and assumptions** — what would make you change course.",
      ],
    },
  ],
  faqs: [
    {
      question: "How long should a digital marketing strategy be?",
      answer:
        "Usually five to ten pages plus appendices. If leadership cannot read the core document in twenty minutes, it will not guide decisions. Keep detailed audits and data tables in an appendix.",
    },
    {
      question: "How often should a digital marketing strategy be updated?",
      answer:
        "Review progress monthly, adjust budgets and initiatives quarterly, and rewrite the strategy annually or after a major change such as a new product, market or significant shift in performance.",
    },
    {
      question: "What is the difference between a strategy and a marketing plan?",
      answer:
        "The strategy sets the choices: which customers, objectives, channels and budget balance. The plan schedules the work that delivers those choices — campaigns, content, owners and dates. A plan without a strategy tends to become a list of activity.",
    },
    {
      question: "Can a small business build a strategy without an agency?",
      answer:
        "Yes. The method above works at any size. The hardest parts are usually honest situation analysis and saying no to channels. An outside view can help with both, but it is not required.",
    },
  ],
  conclusion: [
    "A good digital marketing strategy is short, evidence-led and opinionated. It names the customers you are chasing, the results that count, the few channels that will deliver them and the measurement that will tell you whether they did. Everything else is execution.",
    "If you would like help turning analysis into a strategy and then delivering it, our [SEO](/services/seo) and [Google Ads](/services/google-ads) teams work from exactly this kind of plan — or [get in touch](/contact) to talk it through.",
  ],
  sources: [
    { title: "[GA4] URL builders: Collect campaign data with custom URLs", publisher: "Google Analytics Help", url: "https://support.google.com/analytics/answer/10917952?hl=en" },
    { title: "[GA4] Get started with attribution", publisher: "Google Analytics Help", url: "https://support.google.com/analytics/answer/10596866" },
    { title: "The next chapter for ‘The Long and The Short of It’", publisher: "IPA", url: "https://ipa.co.uk/knowledge/ipa-blog/the-next-chapter-for-the-long-and-the-short-of-it/", date: "2023-09-13" },
    { title: "Decoding decisions: the messy middle of the consumer decision-making process", publisher: "Think with Google", url: "https://business.google.com/uk/think/consumer-insights/the-consumer-decision-making-process/", date: "2023-09" },
    { title: "Social Media Fact Sheet", publisher: "Pew Research Center", url: "https://www.pewresearch.org/internet/fact-sheet/social-media/", date: "2026-10-19" },
  ],
  related: ["digital-marketing-metrics", "marketing-funnels-customer-journeys", "sustainable-online-growth-strategy", "google-ads-vs-meta-ads"],
  services: ["seo", "google-ads", "email-marketing"],
  tools: ["utm-builder", "roi-roas-calculator"],
};
