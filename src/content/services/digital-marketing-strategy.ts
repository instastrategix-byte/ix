import type { ServiceDetail } from "./types";

export const service: ServiceDetail = {
  slug: "digital-marketing-strategy",
  metaTitle: "Digital Marketing Strategy: One Plan, Every Channel",
  metaDescription:
    "A digital marketing strategy built from your positioning, buyers and unit economics: channel mix, budgets, a 90-day plan and a measurement framework you can run.",
  headline: "A digital marketing strategy your team can actually run",
  standfirst:
    "Positioning, audience research, channel mix, budgets and measurement joined into one plan, with clear priorities and the reasoning behind every choice.",
  overview: [
    "Many businesses do not lack marketing activity. They have an agency running ads, someone posting on social, a newsletter that goes out when there is time and a website that was redesigned two years ago. What they lack is a plan that connects those pieces, says which ones matter most and explains how anyone will know whether they are working.",
    "Without that plan, budgets follow habit rather than evidence. Channels compete for credit, reports measure activity instead of outcomes, and every new idea gets tried for a month and quietly dropped. The result is a lot of effort and very little compounding.",
    "Our strategy work starts with the commercial basics: who buys from you, why they choose you over the alternatives, what a customer is worth and what you can afford to spend to win one. From there we decide which channels deserve investment, in what order, with what budget, and how each one will be measured. The output is a working document your team or ours can execute, not a slide deck that sits in a shared drive.",
    "We are channel-neutral by design. If the right answer is fewer channels done properly, or fixing the website before spending more on traffic, that is what the plan will say.",
  ],
  signals: [
    "You are active on several channels but cannot say which ones bring customers.",
    "Marketing budget is set by last year's figure rather than by what a customer is worth.",
    "Different agencies or freelancers each report their own success and nobody owns the whole picture.",
    "Your positioning sounds like every competitor's, so campaigns struggle to stand out.",
    "You are entering a new market or launching a new offer and need a plan before spending.",
    "Leadership asks what marketing is delivering and the answer is a list of activities.",
  ],
  audience: [
    {
      title: "Growing small and mid-sized businesses",
      description:
        "Companies that have outgrown ad hoc marketing and need a structured plan before hiring or adding agencies.",
    },
    {
      title: "Founders and leadership teams",
      description:
        "Decision-makers who want to understand where marketing money goes and what it should return, in plain English.",
    },
    {
      title: "In-house marketing teams",
      description:
        "Teams that can execute but need an outside view on priorities, channel mix and measurement, plus a plan to align stakeholders.",
    },
    {
      title: "Businesses launching something new",
      description:
        "New products, services, locations or markets that need a go-to-market plan rather than a guess.",
    },
  ],
  notFor: [
    "Anyone wanting a plan without being willing to share margins, sales data or customer insight. A strategy built on assumptions is just a guess with formatting.",
    "Businesses that need campaigns live this week. Strategy takes a few weeks; if speed matters more, we can start a single channel while planning the rest.",
  ],
  deliverables: [
    {
      title: "Research and positioning",
      description: "A clear picture of your market, your buyers and the reason they should choose you.",
      items: [
        "Customer and stakeholder interviews",
        "Audience segments and buyer journey mapping",
        "Competitor review of messaging, channels and offers",
        "Positioning statement and core value proposition",
        "Messaging framework by audience segment",
      ],
    },
    {
      title: "Channel and budget plan",
      description: "Which channels to invest in, in what order, and how much each should receive.",
      items: [
        "Unit-economics model: customer value, margin and affordable acquisition cost",
        "Channel mix recommendation with the reasoning for each channel",
        "Budget allocation across channels and phases",
        "Test-and-learn plan for unproven channels",
        "Resourcing view: what to do in-house, outsource or automate",
      ],
    },
    {
      title: "Execution roadmap",
      description: "Turning the strategy into work that can start on Monday.",
      items: [
        "90-day action plan with owners and dependencies",
        "Twelve-month phased roadmap",
        "Campaign and content themes tied to the buying cycle",
        "Website and conversion priorities that support the plan",
      ],
    },
    {
      title: "Measurement framework",
      description: "Agreed definitions of success and the tracking needed to see them.",
      items: [
        "KPI tree from business goals down to channel metrics",
        "Tracking and attribution audit across GA4, ad platforms and CRM",
        "UTM and naming conventions",
        "Dashboard specification and reporting cadence",
      ],
    },
  ],
  process: [
    {
      title: "Discovery",
      timing: "Weeks 1–2",
      description:
        "We interview your leadership, sales and customer-facing teams, review existing data and past campaigns, and speak to a sample of customers where possible.",
      outputs: ["Discovery summary", "Data and tracking gap list"],
    },
    {
      title: "Market and audience research",
      timing: "Weeks 2–3",
      description:
        "We map buyer segments and journeys, review competitors and look at search demand and channel behaviour for your audience.",
      outputs: ["Audience segments", "Competitor review", "Buyer journey map"],
    },
    {
      title: "Positioning and economics",
      timing: "Weeks 3–4",
      description:
        "We agree how you want to be known and what a customer is worth, which sets the limits on what each channel can spend.",
      outputs: ["Positioning and messaging framework", "Unit-economics model"],
    },
    {
      title: "Channel plan and roadmap",
      timing: "Weeks 4–6",
      description:
        "We choose channels, set budgets, define tests and sequence the work into a 90-day plan and a longer roadmap, then walk your team through it.",
      outputs: ["Channel and budget plan", "90-day action plan", "Twelve-month roadmap"],
    },
    {
      title: "Measurement set-up",
      timing: "Weeks 5–7",
      description:
        "We agree KPIs, fix the tracking gaps that matter most and specify the dashboard everyone will use to judge progress.",
      outputs: ["KPI framework", "Tracking fixes or tickets", "Dashboard"],
    },
    {
      title: "Review and adapt",
      timing: "Quarterly",
      description:
        "Plans meet reality. We review results against the plan each quarter, keep what works, cut what does not and rebalance budget.",
      outputs: ["Quarterly review", "Updated roadmap"],
    },
  ],
  metrics: [
    { name: "Customer acquisition cost by channel", why: "Shows what each channel really costs to win a customer, compared with what the unit-economics model says you can afford." },
    { name: "Pipeline or revenue attributed to marketing", why: "The outcome leadership cares about, measured consistently so channels can be compared fairly." },
    { name: "Marketing efficiency ratio", why: "Total revenue against total marketing spend gives a blended view that is harder to game than any single channel's own reporting." },
    { name: "Lead-to-customer conversion rate", why: "Tells us whether marketing is bringing the right people, not just more of them." },
    { name: "Progress against the 90-day plan", why: "Strategy only works if it gets executed. We track what shipped, what slipped and why." },
  ],
  engagements: [
    {
      name: "Strategy sprint",
      description:
        "Discovery, research, positioning, channel and budget plan, roadmap and measurement framework delivered as a working document and a team workshop.",
      timeline: "5–7 weeks",
      bestFor: "Businesses with an in-house team or existing agencies who need a clear plan to work from.",
    },
    {
      name: "Strategy and ongoing leadership",
      description:
        "The strategy sprint followed by monthly strategic oversight: reviewing performance, coordinating channels and agencies and updating the plan each quarter.",
      timeline: "Sprint, then monthly with a 6-month initial term",
      bestFor: "Companies without a senior marketing lead who want strategic direction without a full-time hire.",
    },
    {
      name: "Go-to-market plan",
      description:
        "A focused plan for a single launch: a new product, service, location or market, with positioning, channels, budget and launch timeline.",
      timeline: "3–5 weeks",
      bestFor: "Teams launching something specific who need a plan before committing spend.",
    },
  ],
  stack: ["Google Analytics 4", "Google Tag Manager", "Looker Studio", "HubSpot", "Semrush", "SparkToro", "Google Trends", "Miro"],
  faqs: [
    {
      question: "What exactly do we get at the end?",
      answer:
        "A written strategy covering positioning, audiences, channel mix, budgets and measurement, a 90-day action plan with owners, a longer roadmap and a dashboard specification. We present it in a workshop so your team understands the reasoning, not just the conclusions.",
    },
    {
      question: "Do we have to use you to run the channels afterwards?",
      answer:
        "No. The plan is written so your team or any agency can execute it. Many clients do ask us to run some channels, but the strategy is yours either way.",
    },
    {
      question: "How do you decide which channels to recommend?",
      answer:
        "From where your buyers spend time and attention, how they research a purchase, what a customer is worth and how quickly you need results. Search suits active demand, paid social suits creating demand, and email and content suit longer buying cycles. Most plans focus on a small number of channels done well.",
    },
    {
      question: "How do you set the marketing budget?",
      answer:
        "We work backwards from customer value and margin to what you can afford to pay for a customer, then estimate what each channel would need to reach your goals. Where a channel is unproven we set a test budget with clear criteria for scaling or stopping.",
    },
    {
      question: "What if our tracking is a mess?",
      answer:
        "That is common, and it is part of the work. We audit GA4, ad platforms and your CRM, fix the gaps that block decisions and agree honest proxies where perfect attribution is not possible.",
    },
    {
      question: "How often should a strategy be updated?",
      answer:
        "We review against results every quarter and do a fuller refresh once a year, or sooner if something material changes, such as a new offer, a new competitor or a shift in how your buyers search.",
    },
  ],
  relatedServices: ["seo", "google-ads", "meta-ads", "content-marketing", "marketing-funnels"],
  tools: ["roi-roas-calculator", "cpc-cpa-calculator", "conversion-rate-calculator", "utm-builder"],
  guides: ["digital-marketing-strategy", "digital-marketing-metrics", "performance-marketing-roi", "marketing-funnels-customer-journeys", "sustainable-online-growth-strategy"],
};
