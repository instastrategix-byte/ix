import type { Article } from "../types";

export const article: Article = {
  slug: "future-of-search-marketing",
  title: "The Future of Search Marketing",
  metaTitle: "The Future of Search Marketing: Evidence and Scenarios",
  metaDescription:
    "What the evidence says about zero-click AI answers, ads inside AI search and agentic shopping, with three planning scenarios and what to do about them now.",
  excerpt:
    "Search is shifting from lists of links to answers, ads inside answers and agents that act for buyers. Here is what is documented, what is still uncertain, and how to plan without guessing.",
  category: "AI Search",
  primaryKeyword: "future of search marketing",
  relatedKeywords: [
    "how will ai change seo",
    "is seo dead because of ai",
    "ads in ai overviews and ai mode",
    "ads in chatgpt for businesses",
    "agentic commerce and search",
    "zero-click search and ai answers",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "The documented shift is real: AI answers sit above or replace classic results for many queries, and independent research shows fewer clicks to websites when they appear.",
    "Paid search is following users into AI interfaces — Google is expanding ads in AI Mode and OpenAI is running ads in ChatGPT — so search budgets will increasingly buy placement next to answers.",
    "Agentic checkout protocols from OpenAI and Google mean some purchases may be researched and completed without a visit to the seller's site, which makes product data a marketing asset.",
    "Plan with scenarios, not predictions: the fundamentals that hold across all of them are accessible websites, a distinctive brand, trustworthy information and first-party relationships.",
  ],
  intro: [
    "Every few years someone declares that search marketing is dead. It has not died yet, but it is changing faster now than at any time since mobile. Google answers many questions with AI-generated summaries, conversational assistants handle research that used to take a dozen searches, advertisers are paying for placement inside those answers, and AI agents are starting to complete purchases on a buyer's behalf.",
    "The difficulty for marketing leaders is separating what is documented from what is speculation. This article does that deliberately. It starts with what platforms and independent researchers have actually published, sets out three plausible scenarios for the next few years, and ends with the actions that make sense regardless of which one plays out.",
  ],
  body: [
    { type: "h2", text: "What has already changed" },
    {
      type: "p",
      text: "In May 2025 Google [described](https://blog.google/products/search/google-search-ai-mode-update/) AI Mode as its most powerful AI search, using a “query fan-out” technique that breaks a question into subtopics and issues many searches at once. It also previewed Deep Search, which can run hundreds of searches to produce a cited report, and agentic features that compare ticket options across sites and fill in forms. Google reported that in the US and India, AI Overviews drove an increase of over 10% in usage for the types of queries that show them.",
    },
    {
      type: "p",
      text: "The behavioural effect on websites has been measured independently. A [Pew Research Center study](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) of 900 US adults' browsing in March 2025 found that users clicked a traditional search result on 8% of visits to results pages with an AI summary, against 15% without one. Links inside the summary itself were clicked on just 1% of visits, and users ended their browsing session more often after seeing a summary.",
    },
    {
      type: "answer",
      question: "Is SEO dead because of AI search?",
      text: "No. AI search features retrieve and cite web pages, and Google states that appearing in AI Overviews and AI Mode requires a page to be indexed and eligible for a snippet — classic SEO foundations. What is changing is the payoff: fewer clicks per query, more visibility without a visit, and more emphasis on being the source an answer relies on.",
    },

    { type: "h2", text: "Zero-click is becoming the default for simple questions" },
    {
      type: "p",
      text: "Questions with a short factual answer — definitions, opening hours, quick comparisons — were already resolved on the results page before AI. Generative answers extend that to more complex questions. The practical consequence is that a growing share of search's value is delivered as exposure rather than traffic: your brand is named, your data is quoted, but the visit happens later, through another channel, or not at all.",
    },
    {
      type: "p",
      text: "That makes measurement harder and brand more important. Google's own guidance has argued that clicks from pages with AI Overviews tend to be higher quality, with visitors spending more time on site. Whether that holds for your business is testable: Search Console now reports [generative AI impressions and clicks](/blog/measuring-ai-search-visibility), so you can compare those visits' conversion rate with the rest of your organic traffic.",
    },

    { type: "h2", text: "Ads are moving inside the answer" },
    {
      type: "p",
      text: "Paid search is following attention into AI interfaces. In October 2026 Google [expanded ads in AI Mode](https://blog.google/products/ads-commerce/ads-in-ai-mode-global/) to ten more countries, launched “multiturn” ads that can appear on follow-up questions in the US, and said it planned to add the UK, Brazil and Mexico in the fourth quarter of 2026. Google also said click-through rates were already similar for sponsored and organic product listings within AI Mode.",
    },
    {
      type: "p",
      text: "OpenAI began [testing ads in ChatGPT](https://openai.com/index/testing-ads-in-chatgpt/) in early 2026 for logged-in adults on its Free and Go tiers, and by August 2026 had launched them in the UK, Mexico, Brazil, Japan and South Korea. OpenAI says ads are labelled, shown separately from the answer and do not influence what ChatGPT says.",
    },
    {
      type: "callout",
      tone: "tip",
      title: "What this means for paid budgets",
      text: "Google's [ads help page](https://support.google.com/google-ads/answer/18826097) says existing Search, Shopping and Performance Max campaigns are automatically eligible for AI Overviews and AI Mode, and that you cannot target or opt out of those surfaces separately from Search. Your current campaigns are already competing there, so feed quality, landing page relevance and conversion tracking matter more than ever. Keep an eye on cost per acquisition by placement using the [CPC and CPA calculator](/tools/cpc-cpa-calculator).",
    },

    { type: "h2", text: "Agents that browse and buy" },
    {
      type: "p",
      text: "The most consequential shift may be from answers to actions. In September 2025 OpenAI launched [Instant Checkout](https://openai.com/index/buy-it-in-chatgpt/) in ChatGPT for US users, built on an open Agentic Commerce Protocol developed with Stripe; merchants remain responsible for orders, payments and fulfilment. In January 2026 Google [announced the Universal Commerce Protocol](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms), co-developed with Shopify, Etsy, Wayfair, Target and Walmart, to power checkout from eligible US retailers within AI Mode and Gemini.",
    },
    {
      type: "p",
      text: "These systems are young and changeable. OpenAI launched an AI browser, ChatGPT Atlas, in October 2025 and its announcement page now says Atlas has been deprecated. The direction is clear, but any specific product may not last; build for the underlying requirement — machine-readable, accurate product, price, availability and policy data — rather than for one interface.",
    },

    { type: "h2", text: "Three scenarios to plan around" },
    {
      type: "p",
      text: "Nobody can say with confidence how quickly behaviour will move. Rather than bet on one forecast, test your plans against three scenarios. These are our planning hypotheses, not predictions.",
    },
    {
      type: "table",
      caption: "Planning scenarios for search marketing",
      head: ["Scenario", "What it looks like", "Signals that it is happening", "Where to invest"],
      rows: [
        ["Blended search", "Classic results and AI answers coexist; clicks fall gradually for informational queries but commercial queries still drive visits", "Stable branded traffic, modest declines in top-of-funnel clicks", "SEO fundamentals, AI-citable content, conversion rate on fewer visits"],
        ["Answer-first", "Most research happens in AI interfaces; websites are visited mainly to verify and buy", "Rising AI impressions with flat clicks; more self-reported AI discovery", "Brand, third-party presence, AI placements in paid search, first-party data"],
        ["Agent-mediated", "Agents shortlist and transact for buyers in some categories", "Agentic checkout available in your category; orders arriving via AI platforms", "Product feeds, structured policies, protocol integrations, retention marketing"],
      ],
    },
    {
      type: "p",
      text: "Different parts of the same business can sit in different scenarios. A B2B consultancy's complex service enquiries may stay firmly in the blended world while its simple informational content moves answer-first. Review the signals quarterly and shift budget as evidence accumulates.",
    },

    { type: "h2", text: "What stays constant" },
    {
      type: "ul",
      items: [
        "**Accessible, indexable websites.** AI search features retrieve from the web; Google's AI features documentation is explicit that indexing and snippet eligibility come first. See our guide to [preparing your website for AI search](/blog/preparing-website-for-ai-search).",
        "**Distinctive, trustworthy information.** Google's guidance for AI experiences emphasises unique, non-commodity content. Generic content is the easiest for an answer engine to replace.",
        "**Brand demand.** People still search for names they already know. A brand that is recognised and recommended is resilient to whichever interface wins.",
        "**First-party relationships.** Email lists, customer accounts and communities do not depend on any platform's results page; our guide to [email marketing automation](/blog/email-marketing-automation) covers building them.",
        "**Measurement discipline.** Each new surface brings new reports; the skill of tying visibility to revenue does not change.",
      ],
    },

    { type: "h2", text: "What to do in the next 12 months" },
    {
      type: "steps",
      title: "A no-regrets action plan",
      items: [
        { title: "Audit your exposure", text: "Identify which of your traffic depends on simple informational queries most likely to be answered without a click." },
        { title: "Shift content effort", text: "Invest in original data, expert opinion and comparison content that answers depend on, rather than definitions anyone can write." },
        { title: "Strengthen brand signals", text: "Earn reviews, mentions and coverage in the places AI systems and buyers both trust." },
        { title: "Prepare your data", text: "Clean product feeds, pricing, availability and policies so they are ready for shopping and agentic surfaces." },
        { title: "Build a combined scorecard", text: "Report AI impressions, clicks and conversions alongside classic organic and paid metrics, and review the scenario signals quarterly." },
      ],
    },
    {
      type: "p",
      text: "For the distinctions between optimisation approaches, our explainer on [SEO vs GEO vs AEO](/blog/seo-vs-geo-vs-aeo) is a useful companion to this plan.",
    },
  ],
  faqs: [
    {
      question: "Will AI search replace Google?",
      answer:
        "There is no evidence to support a confident answer either way. Google has integrated AI answers into Search itself, so the more useful question is how buyers' research is split between AI interfaces, and planning with scenarios handles that uncertainty better than a single forecast.",
    },
    {
      question: "Should we move SEO budget into paid AI placements?",
      answer:
        "Not wholesale. On Google, AI Mode and AI Overviews placements come through existing Search, Shopping and Performance Max campaigns, so evaluate them through your current paid search activity, measure cost per acquisition by placement, and keep investing in the organic foundations that AI answers draw on.",
    },
    {
      question: "How should small businesses prepare for AI search?",
      answer:
        "Focus on the basics that work in every scenario: a fast, crawlable site, accurate business information everywhere, genuine reviews, content that reflects real expertise, and a way to stay in touch with customers directly.",
    },
  ],
  conclusion: [
    "The future of search marketing is less about a single new channel and more about the same buyer intent being served through answers, ads within answers and agents that act. The evidence so far supports adapting steadily: protect the foundations, invest in being the source answers rely on, and let measured signals rather than headlines decide how fast to shift.",
    "If you want a search strategy that stays robust across these scenarios, our [SEO team](/services/seo) and [Google Ads specialists](/services/google-ads) plan organic and paid together, or you can [talk to us](/contact) about where your business is most exposed.",
  ],
  sources: [
    { title: "AI in Search: Going beyond information to intelligence", publisher: "Google", url: "https://blog.google/products/search/google-search-ai-mode-update/", date: "2025-05-20" },
    { title: "Google users are less likely to click on links when an AI summary appears in the results", publisher: "Pew Research Center", url: "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/", date: "2025-07-22" },
    { title: "Top ways to ensure your content performs well in Google's AI experiences on Search", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search", date: "2025-05-21" },
    { title: "Optimizing for generative AI features on Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/ai-features" },
    { title: "Ads in AI Mode expand to new markets", publisher: "Google", url: "https://blog.google/products/ads-commerce/ads-in-ai-mode-global/", date: "2026-10-28" },
    { title: "About ads in AI-powered experiences in Google Search", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/18826097" },
    { title: "Testing ads in ChatGPT", publisher: "OpenAI", url: "https://openai.com/index/testing-ads-in-chatgpt/", date: "2026-02-09" },
    { title: "Buy it in ChatGPT: Instant Checkout and the Agentic Commerce Protocol", publisher: "OpenAI", url: "https://openai.com/index/buy-it-in-chatgpt/", date: "2025-09-29" },
    { title: "New tech and tools for retailers to succeed in an agentic shopping era", publisher: "Google", url: "https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms", date: "2026-01-11" },
    { title: "Introducing ChatGPT Atlas", publisher: "OpenAI", url: "https://openai.com/index/introducing-chatgpt-atlas/", date: "2025-10-21" },
    { title: "Introducing Search Generative AI performance reports in Search Console", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports", date: "2026-06-03" },
  ],
  related: ["seo-vs-geo-vs-aeo", "preparing-website-for-ai-search", "measuring-ai-search-visibility", "seo-strategy-for-businesses"],
  services: ["seo", "google-ads"],
  tools: ["cpc-cpa-calculator", "roi-roas-calculator"],
};
