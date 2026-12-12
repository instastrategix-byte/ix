import type { Article } from "../types";

export const article: Article = {
  slug: "performance-marketing-roi",
  title: "Performance Marketing and ROI",
  metaTitle: "Performance Marketing ROI: ROAS, CAC and Profit",
  metaDescription:
    "Make paid media profitable: ROAS vs ROI vs contribution margin, break-even ROAS, CAC payback, attribution limits and incrementality testing, with worked maths.",
  excerpt:
    "A high ROAS can still lose money. This guide shows how to judge paid media on profit — break-even ROAS, CAC payback and incrementality — and how to scale without eroding margin.",
  category: "Growth Marketing",
  primaryKeyword: "performance marketing roi",
  relatedKeywords: [
    "how to calculate break-even roas",
    "roas vs roi difference",
    "customer acquisition cost payback period",
    "incrementality testing for paid ads",
    "how to scale ad spend profitably",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "ROAS measures revenue per pound of ad spend; profit depends on margin, so every account needs a break-even ROAS calculated from its own costs.",
    "Contribution margin after ad spend is the clearest single measure of whether paid media is creating money or consuming it.",
    "Platform attribution estimates which ads were present before a conversion, not which ads caused it; incrementality tests answer the causal question.",
    "Returns usually diminish as spend rises, so scale in steps and judge each step on the profit from the extra spend, not the account average.",
  ],
  intro: [
    "Performance marketing promises accountability: every pound traceable to a click, every click to a sale. Yet plenty of businesses with healthy-looking dashboards are quietly losing money on paid media. The ad account reports a 4x return, revenue is growing, and the bank balance does not agree.",
    "The gap usually comes from three places: measuring revenue instead of profit, trusting attribution as if it were causation, and scaling spend past the point where extra pounds earn their keep. This guide addresses each, with worked examples you can adapt to your own numbers.",
  ],
  body: [
    { type: "h2", text: "ROAS, ROI and contribution margin are different questions" },
    {
      type: "p",
      text: "The three metrics are often used interchangeably. They should not be.",
    },
    {
      type: "table",
      caption: "Three ways to judge paid media",
      head: ["Metric", "Formula", "What it tells you", "Blind spot"],
      rows: [
        ["ROAS", "Attributed revenue ÷ ad spend", "Revenue efficiency of the ads", "Ignores product cost, fees and overheads"],
        ["ROI (marketing)", "(Profit from ads − ad spend) ÷ ad spend", "Return on the money invested", "Depends heavily on what you count as profit"],
        ["Contribution margin after ads", "Revenue − variable costs − ad spend", "Cash the activity adds towards fixed costs and profit", "Needs reliable cost data per order"],
      ],
    },
    {
      type: "p",
      text: "Google defines target ROAS in exactly the revenue sense: its documentation gives the example of £5 in sales for every £1 spent producing a 500% target. Nothing in that number knows whether your margin is 15% or 80%. That is your job.",
    },
    {
      type: "answer",
      question: "What is a good ROAS?",
      text: "There is no universal good ROAS. A good ROAS is one above your break-even point, which depends on your margins. A business keeping £35 of every £100 sale after product, delivery and payment costs breaks even at about 2.9x; one keeping £70 breaks even near 1.4x. Calculate yours before judging any campaign.",
    },

    { type: "h2", text: "Calculating break-even ROAS" },
    {
      type: "p",
      text: "Break-even ROAS is the point where ad-driven revenue exactly covers the variable costs of fulfilling those orders plus the ad spend. The formula is simple: **break-even ROAS = 1 ÷ contribution margin percentage**, where contribution margin is what remains after cost of goods, delivery, payment fees, packaging and any other costs that rise with each order.",
    },
    {
      type: "steps",
      title: "Worked example (hypothetical online retailer)",
      items: [
        { title: "Average order value", text: "Assume £100 of revenue per order, excluding VAT — always calculate on net revenue, because VAT is not yours to keep." },
        { title: "Variable costs per order", text: "Product cost £45, delivery £8, payment fees £2, packaging and returns allowance £10 — £65 in total." },
        { title: "Contribution margin", text: "£100 − £65 = £35, or 35% of revenue." },
        { title: "Break-even ROAS", text: "1 ÷ 0.35 ≈ 2.86. Below this, every attributed sale loses money before overheads." },
        { title: "Target ROAS", text: "If you want 10% of revenue left as contribution after ads, ad spend can be 25% of revenue: a target of 4.0x." },
      ],
    },
    {
      type: "p",
      text: "Run your own figures through the [ROI and ROAS calculator](/tools/roi-roas-calculator). For lead generation, do the equivalent with cost per acquisition: if a closed client is worth £3,000 in contribution and one in five qualified leads closes, a qualified lead is worth £600 and that is your ceiling cost per lead before profit. The [CPC and CPA calculator](/tools/cpc-cpa-calculator) handles that conversion.",
    },

    { type: "h2", text: "CAC, lifetime value and payback" },
    {
      type: "p",
      text: "Judging every first order on its own contribution undervalues customers who come back. Subscription businesses, consumables and B2B services often accept a loss on acquisition because repeat revenue repays it. The discipline is knowing how long that takes.",
    },
    {
      type: "ul",
      items: [
        "**Customer acquisition cost (CAC):** total acquisition spend in a period ÷ new customers acquired in that period. Include agency fees and tools, not just media.",
        "**Contribution per customer per month:** average monthly revenue per customer × contribution margin percentage.",
        "**CAC payback (months):** CAC ÷ monthly contribution per customer.",
      ],
    },
    {
      type: "p",
      text: "Hypothetically, a software business with a CAC of £600 and customers generating £80 a month at 75% contribution recovers acquisition cost in 10 months (£600 ÷ £60). Whether that is acceptable depends on cash reserves and churn: if many customers leave before month ten, the maths fails. Our guide to [digital marketing metrics](/blog/digital-marketing-metrics) sets out how CAC and lifetime value fit into a wider metric hierarchy.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Separate new and returning customers",
      text: "Ads that mostly reach existing customers inflate ROAS while adding little new revenue. Google Ads' customer acquisition goal lets campaigns bid more for new customers (New Customer Value) or only for new customers (New Customer Only). Whatever the platform, report new-customer revenue separately.",
    },

    { type: "h2", text: "What attribution can and cannot tell you" },
    {
      type: "p",
      text: "Attribution assigns credit for a conversion to the touchpoints that preceded it. Google Ads now offers two models — last click and data-driven — after removing first-click, linear, time-decay and position-based models; conversion actions still using them were switched to data-driven attribution from September 2023. Google Analytics retired the same rule-based models in November 2023.",
    },
    {
      type: "p",
      text: "Data-driven attribution is an improvement on crude rules, but every attribution model shares one limit: it distributes credit among the ads a converter happened to encounter. It cannot tell you whether that person would have bought anyway. Retargeting and branded search are the classic cases — they sit close to purchase, collect plenty of credit, and may cause comparatively few of the sales they are credited with.",
    },
    {
      type: "p",
      text: "Each platform also attributes only within its own walls, so totals across platforms frequently exceed actual sales. Better tracking narrows the gap without closing it: Google's enhanced conversions use hashed first-party data to improve measurement, and Meta's Conversions API sends server-side events alongside the Pixel. Consistent [UTM tagging](/tools/utm-builder) gives you an independent view in your own analytics.",
    },

    { type: "h2", text: "Incrementality: testing what ads actually cause" },
    {
      type: "p",
      text: "Incrementality testing asks the causal question directly by withholding ads from a comparable group and comparing outcomes. Meta's lift studies randomly assign people to a test group that sees ads and a control group that does not, then calculate the difference. Google's Conversion Lift works on the same principle, with user-based or geography-based designs, though Google states it is not available to every account.",
    },
    {
      type: "flow",
      title: "A simple geo holdout test",
      items: ["Pick matched regions", "Pause or cut spend in some", "Hold for several weeks", "Compare sales vs control", "Calculate incremental ROAS"],
    },
    {
      type: "p",
      text: "Where platform tools are unavailable, a geographic holdout run on your own sales data is a credible substitute for businesses with enough regional volume. At larger budgets, marketing mix modelling estimates each channel's contribution from historical spend and sales; Google's open-source Meridian model, for example, can use experiment results as priors to calibrate its estimates. Use incremental ROAS — extra revenue caused divided by spend — in your profit calculations wherever you have it.",
    },

    { type: "h2", text: "Scaling without margin collapse" },
    {
      type: "p",
      text: "Doubling a profitable budget rarely doubles profit. The cheapest, highest-intent conversions are bought first, and each additional pound reaches less responsive people at higher cost. That is why average ROAS can look healthy while the last 20% of spend loses money.",
    },
    {
      type: "steps",
      title: "Marginal scaling discipline",
      items: [
        { title: "Raise budgets in steps", text: "Increase by a set proportion, then hold long enough for bidding to settle and conversions to mature." },
        { title: "Measure the increment", text: "Compare extra contribution with extra spend for that step, not the account's blended average." },
        { title: "Stop at marginal break-even", text: "When the last step returns less contribution than it cost, step back to the previous level." },
        { title: "Expand supply, not just bids", text: "New creative, new keywords, new audiences or a better-converting landing page raise the ceiling; higher bids alone rarely do." },
      ],
    },
    {
      type: "p",
      text: "Improving conversion rate is often the cheapest way to scale, because it lowers acquisition cost on every click you already buy. Our guide to [UX and conversion rate optimisation](/blog/ux-conversion-rate-optimisation) covers the testing process, and the [conversion rate calculator](/tools/conversion-rate-calculator) shows how small lifts change cost per acquisition.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between ROAS and ROI?",
      answer:
        "ROAS divides revenue by ad spend and ignores costs. ROI subtracts costs from revenue before comparing with spend, so it reflects profit. A campaign can show a strong ROAS and a negative ROI if margins are thin.",
    },
    {
      question: "Should I set my target ROAS at break-even?",
      answer:
        "Only if the goal is acquiring customers you expect to profit from later. Otherwise, set the target above break-even by enough to leave the contribution your business needs, and review it when costs or prices change.",
    },
    {
      question: "How often should I run incrementality tests?",
      answer:
        "Test your largest channels and any channel whose attributed performance looks suspiciously strong, such as retargeting or branded search. Re-test after major changes in spend, strategy or market conditions, since results do not last forever.",
    },
    {
      question: "Is data-driven attribution accurate?",
      answer:
        "It is generally more realistic than fixed rules such as last click, because it learns from your account's conversion paths. It still measures correlation within one platform's data, so pair it with blended business results and periodic lift tests.",
    },
  ],
  conclusion: [
    "Profitable performance marketing comes down to a few disciplines: know your break-even ROAS, track contribution rather than revenue, treat attribution as an estimate, test incrementality on the channels that matter, and scale one measured step at a time.",
    "If you want campaigns built around those economics from the start, our [Google Ads management team](/services/google-ads) sets targets from your margins rather than platform averages, and our [ecommerce team](/services/ecommerce) can tighten the store-side conversion and tracking work that profitability depends on.",
  ],
  sources: [
    { title: "About Target ROAS bidding", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/6268637" },
    { title: "About attribution models", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/6259715" },
    { title: "Upgrading rule-based attribution models to data-driven attribution", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/13427716", date: "2023-04-06" },
    { title: "[GA4] Get started with attribution", publisher: "Google Analytics Help", url: "https://support.google.com/analytics/answer/10596866" },
    { title: "About the customer acquisition goal", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/12080169" },
    { title: "About enhanced conversions", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/9888656" },
    { title: "About Conversion Lift", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/12003020?hl=en-GB" },
    { title: "Lift Study", publisher: "Meta for Developers", url: "https://developers.facebook.com/docs/marketing-api/guides/lift-studies" },
    { title: "Conversions API", publisher: "Meta for Developers", url: "https://developers.facebook.com/docs/marketing-api/conversions-api" },
    { title: "Meridian", publisher: "Google for Developers", url: "https://developers.google.com/meridian" },
  ],
  related: ["digital-marketing-metrics", "google-ads-vs-meta-ads", "ux-conversion-rate-optimisation", "sustainable-online-growth-strategy"],
  services: ["google-ads", "ecommerce"],
  tools: ["roi-roas-calculator", "cpc-cpa-calculator", "conversion-rate-calculator", "utm-builder"],
};
