import type { Article } from "../types";

export const article: Article = {
  slug: "digital-marketing-metrics",
  title: "Digital Marketing Metrics That Matter",
  metaTitle: "Digital Marketing Metrics That Matter (With Formulas)",
  metaDescription:
    "A four-level metric hierarchy with formulas for CAC, LTV, conversion rate, CPA, ROAS and retention — plus how to spot vanity metrics and design a dashboard.",
  excerpt:
    "Most marketing dashboards track too much and explain too little. Organise metrics into a hierarchy, define each one precisely, and report the few that drive decisions.",
  category: "Growth Marketing",
  primaryKeyword: "digital marketing metrics",
  relatedKeywords: [
    "marketing kpis for small business",
    "how to calculate cac and ltv",
    "roas vs cpa which to use",
    "vanity metrics vs actionable metrics",
    "how to build a marketing dashboard",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Arrange metrics in four levels — north star, business KPIs, channel metrics and diagnostics — so every number on a report has a clear job.",
    "Write down the exact formula, data source and time window for each KPI; most reporting disputes are definition disputes.",
    "ROAS and CPA describe channel efficiency, while CAC and LTV describe whether the business model works; you need both views.",
    "A metric is actionable only if a change in it would change a decision; everything else belongs in a diagnostic view, not the headline dashboard.",
  ],
  intro: [
    "Modern marketing platforms produce more numbers than any team can read. Ad accounts, analytics, email tools and CRMs each have their own dashboards, their own definitions and their own way of claiming credit. The result is a monthly report that is long, colourful and oddly hard to act on.",
    "The fix is not another tool but a structure. This guide sets out a four-level metric hierarchy, defines the formulas that matter most, explains how to tell vanity metrics from actionable ones, and shows how to design a dashboard that leadership will actually use.",
  ],
  body: [
    { type: "h2", text: "The four-level metric hierarchy" },
    {
      type: "p",
      text: "Every metric you report should sit at one level of a hierarchy and connect to the level above it. When a number cannot be connected upwards, it is a candidate for deletion from the main report.",
    },
    {
      type: "steps",
      title: "From strategy to diagnosis",
      items: [
        { title: "North-star metric", text: "One measure of the value customers get from you that also predicts revenue — for example, active paying customers, repeat orders per month or qualified pipeline value." },
        { title: "Business KPIs", text: "Three to six numbers leadership reviews monthly: revenue, new customers, customer acquisition cost, lifetime value, retention and marketing-sourced pipeline." },
        { title: "Channel metrics", text: "Efficiency and volume per channel: cost per acquisition, return on ad spend, organic sessions to key pages, email revenue per recipient." },
        { title: "Diagnostics", text: "The detail you check when a higher-level number moves: click-through rate, engagement rate, quality score, page speed, form abandonment." },
      ],
    },
    {
      type: "answer",
      question: "What are the most important digital marketing metrics?",
      text: "For most businesses: customer acquisition cost, customer lifetime value, conversion rate at each key stage, cost per acquisition or return on ad spend by channel, and retention or repeat-purchase rate. Together they show whether marketing is acquiring the right customers profitably. Reach, impressions and follower counts are useful diagnostics but rarely belong among headline KPIs.",
    },

    { type: "h2", text: "Core definitions and formulas" },
    {
      type: "p",
      text: "Agree these definitions in writing before you build any report. Note the time window and whether figures include tax, refunds and fees — the same label can hide very different calculations.",
    },
    {
      type: "table",
      caption: "Formulas for the metrics most businesses should track",
      head: ["Metric", "Formula", "What it tells you"],
      rows: [
        ["Conversion rate", "Conversions ÷ visitors (or sessions) × 100", "How well a page, step or campaign turns attention into action"],
        ["Cost per acquisition (CPA)", "Channel spend ÷ conversions from that channel", "What one lead, sign-up or sale costs in a given channel"],
        ["Return on ad spend (ROAS)", "Revenue attributed to ads ÷ ad spend", "Revenue generated per unit of ad spend"],
        ["Customer acquisition cost (CAC)", "Total sales and marketing cost ÷ new customers", "The full cost of winning a customer, across all channels and people"],
        ["Customer lifetime value (LTV)", "Average order value × purchase frequency × customer lifespan × gross margin", "Gross profit a typical customer generates over the relationship"],
        ["Retention rate", "(Customers at end of period − new customers) ÷ customers at start × 100", "The share of existing customers you kept"],
      ],
    },
    {
      type: "p",
      text: "Google Ads expresses target ROAS as a percentage: its help documentation describes $5 in sales from $1 of ad spend as a 500% target ROAS. Some teams prefer a ratio (5:1); either works if the whole team uses the same one. Our [ROI and ROAS calculator](/tools/roi-roas-calculator) and [CPC and CPA calculator](/tools/cpc-cpa-calculator) handle the arithmetic.",
    },
    { type: "h3", text: "A worked example (hypothetical figures)" },
    {
      type: "p",
      text: "Suppose a subscription business spends £30,000 a quarter on marketing and sales and wins 150 customers: CAC is £200. Customers pay £40 a month at a 75% gross margin and stay 20 months on average, so LTV is £40 × 20 × 0.75 = £600. The LTV:CAC ratio is 3:1, and it takes about seven months of gross profit (£200 ÷ £30) to recover the acquisition cost. If ads alone show a ROAS of 4:1 on first-month revenue, they may look weak — the LTV view shows why that can still be a profitable channel.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Platform-reported numbers overlap",
      text: "Ad platforms, analytics and email tools each attribute conversions with their own rules, so channel totals added together often exceed real sales. Use one source of truth — usually your CRM or order system — for business KPIs, and treat platform figures as channel diagnostics.",
    },

    { type: "h2", text: "Engagement metrics in GA4" },
    {
      type: "p",
      text: "Google Analytics 4 replaced the old bounce-rate-first view with engagement. A session counts as *engaged* if it lasts longer than 10 seconds, includes a key event, or has two or more page or screen views. Engagement rate is the share of sessions that are engaged, and bounce rate is simply its opposite — together they add up to 100%.",
    },
    {
      type: "p",
      text: "*Key events* are the actions you mark as important to your business, such as an enquiry form submission, a booked call or a purchase. Marking an event as key affects reporting only from that point forward and does not rewrite historical data, so set them up before a campaign launches, not after. Engagement rate is a useful diagnostic for landing pages and content; it is not a business KPI on its own.",
    },

    { type: "h2", text: "Vanity metrics versus actionable metrics" },
    {
      type: "p",
      text: "A vanity metric is one that can rise while the business stays flat. It is not useless — it can explain *why* something else moved — but it should not be the headline.",
    },
    {
      type: "compare",
      title: "The same activity, measured two ways",
      left: {
        label: "Vanity framing",
        items: [
          "Impressions and reach",
          "Follower count",
          "Total sessions",
          "Email open rate",
          "Number of leads",
        ],
      },
      right: {
        label: "Actionable framing",
        items: [
          "Cost per qualified visit from the target audience",
          "Enquiries or sales attributed to social",
          "Engaged sessions on commercial pages",
          "Revenue or pipeline per email recipient",
          "Qualified leads and lead-to-customer rate",
        ],
      },
    },
    {
      type: "p",
      text: "Apply a simple test to each metric: *if this number doubled or halved next month, what would we do differently?* If the answer is “nothing”, demote it. Be careful in the other direction too. Les Binet and Peter Field's IPA research found that short-term metrics such as direct response rates can be a poor guide to long-term success, so a brand campaign judged only on next-week clicks will usually look worse than it is. Our guide to [brand positioning and digital identity](/blog/brand-positioning-digital-identity) explains how brand effects show up in performance data.",
    },

    { type: "h2", text: "Retention deserves a seat on the dashboard" },
    {
      type: "p",
      text: "Acquisition metrics dominate most marketing reports because they are easiest to attribute. Retention is harder to tie to a single campaign but often matters more. Writing for Bain & Company, Fred Reichheld noted that in financial services a 5% increase in customer retention produces more than a 25% increase in profit, because returning customers tend to buy more over time and cost less to serve. The exact figure will differ in your sector; the direction is why retention belongs alongside CAC.",
    },
    {
      type: "p",
      text: "Track repeat-purchase rate or revenue retention by monthly cohort, so you can see whether customers acquired through a particular channel or offer stay longer. That single view often changes where acquisition budget goes. The longer-term case for retention is developed in [building a sustainable online growth strategy](/blog/sustainable-online-growth-strategy).",
    },

    { type: "h2", text: "Designing a dashboard people use" },
    {
      type: "ol",
      items: [
        "**One page for leadership.** North-star metric and business KPIs only, each with the previous period, the same period last year and the target.",
        "**One page per channel.** Channel metrics with spend, volume and efficiency side by side, so trade-offs are visible.",
        "**Diagnostics on request.** Keep detailed views available but out of the monthly meeting unless a KPI has moved.",
        "**Annotate changes.** Record launches, price changes, tracking fixes and algorithm updates on the timeline; unexplained spikes erode trust.",
        "**Consistent tagging.** Use the same UTM conventions everywhere — our [UTM builder](/tools/utm-builder) helps — so channel data is comparable.",
      ],
    },
    {
      type: "p",
      text: "For channel-specific reporting, see [SEO performance measurement and reporting](/blog/seo-reporting-and-measurement) and [performance marketing and ROI](/blog/performance-marketing-roi), which goes deeper into attribution and incrementality.",
    },
  ],
  faqs: [
    {
      question: "What is a good LTV to CAC ratio?",
      answer:
        "There is no universal benchmark. A ratio comfortably above 1:1 after gross margin is the minimum for profitable growth, and many businesses aim higher to cover overheads and risk. What matters more is the trend and the payback period — how many months of gross profit it takes to recover CAC.",
    },
    {
      question: "Should I use ROAS or CPA to judge campaigns?",
      answer:
        "Use ROAS where revenue is known at the point of conversion, such as ecommerce. Use CPA where the conversion is a lead or sign-up whose value comes later, and pair it with lead-to-customer rate so you are not buying cheap leads that never close.",
    },
    {
      question: "How many KPIs should a marketing team report?",
      answer:
        "Keep the leadership view to roughly three to six business KPIs plus one north-star metric. Channel teams can track more, but each additional headline number dilutes attention and makes it harder to see which change actually matters.",
    },
    {
      question: "Why do my analytics and ad platform numbers not match?",
      answer:
        "They use different attribution models, conversion windows, time zones and counting rules, and ad platforms can include modelled or view-through conversions. Some gap is normal. Document which source you trust for each metric and monitor whether the gap stays stable over time.",
    },
  ],
  conclusion: [
    "The metrics that matter are the ones that connect: a channel diagnostic explains a channel metric, which explains a business KPI, which moves the north star. Define each one precisely, keep vanity numbers in their place, give retention the same attention as acquisition, and build a dashboard that answers “what should we do next?” rather than “what happened?”.",
    "If you would like help setting up tracking, defining KPIs or building a reporting view across channels, our [Google Ads team](/services/google-ads) and [SEO specialists](/services/seo) can audit your measurement and set it up properly.",
  ],
  sources: [
    { title: "[GA4] Engagement rate and bounce rate", publisher: "Google Analytics Help", url: "https://support.google.com/analytics/answer/12195621" },
    { title: "[GA4] About key events", publisher: "Google Analytics Help", url: "https://support.google.com/analytics/answer/13128484" },
    { title: "About Target ROAS bidding", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/6268637" },
    { title: "Prescription for cutting costs", publisher: "Bain & Company (Fred Reichheld)", url: "https://media.bain.com/Images/BB_Prescription_cutting_costs.pdf", date: "2001-10" },
    { title: "The Long and the Short of It", publisher: "Thinkbox / IPA", url: "https://www.thinkbox.tv/research/thinkbox-research/the-long-and-the-short-of-it", date: "2012-12-06" },
  ],
  related: ["performance-marketing-roi", "seo-reporting-and-measurement", "sustainable-online-growth-strategy", "brand-positioning-digital-identity"],
  services: ["google-ads", "seo"],
  tools: ["roi-roas-calculator", "cpc-cpa-calculator", "conversion-rate-calculator", "utm-builder"],
};
