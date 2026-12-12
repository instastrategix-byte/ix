import type { Article } from "../types";

export const article: Article = {
  slug: "keyword-research-search-intent",
  title: "Keyword Research and Search Intent",
  metaTitle: "Keyword Research and Search Intent: A Practical Process",
  metaDescription:
    "A practical keyword research process: gathering real buyer language, reading intent from the SERP, judging volume estimates, mapping keywords to pages.",
  excerpt:
    "A repeatable process for finding the searches worth targeting, reading intent from the results page, treating volume figures with care and giving every keyword group one home.",
  category: "SEO",
  primaryKeyword: "keyword research",
  relatedKeywords: [
    "how to do keyword research for a small business",
    "how to identify search intent",
    "are keyword search volumes accurate",
    "how to map keywords to pages",
    "how to avoid keyword cannibalisation",
    "long-tail keywords examples",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Start from the language customers already use — sales calls, support tickets and Search Console queries — before opening any keyword tool.",
    "The results page is the best evidence of intent: the type of pages Google ranks tells you the type of page you need to build.",
    "Volume figures are rounded, averaged estimates; use them to compare options, not to forecast traffic.",
    "Map each keyword group to exactly one URL so pages do not compete with each other.",
  ],
  intro: [
    "Keyword research has a reputation as a spreadsheet exercise: export thousands of terms, sort by volume, work down the list. That approach reliably produces content that ranks for things nobody buys from, and pages that quietly compete with each other for the same query.",
    "Done properly, keyword research answers three questions. What do the people we want as customers type into search? What are they trying to achieve when they type it? And which page on our site should be the answer? This article sets out a process for each, with honest notes on what the data can and cannot tell you.",
  ],
  body: [
    { type: "h2", text: "What good keyword research produces" },
    {
      type: "answer",
      question: "How do I find the right keywords for my business?",
      text: "Begin with the words your customers use in calls, emails and reviews, then check which queries already bring impressions in Search Console. Expand that list with autocomplete and keyword tools, group terms by the searcher's goal, inspect the results page for each group, and keep the groups where your business can offer the best answer and the visit has commercial value.",
    },
    {
      type: "p",
      text: "The deliverable is not a long list. It is a short keyword map: groups of closely related queries, the intent behind each group, the page that will serve it, and a priority. Everything else in this article is about producing that map with as little guesswork as possible.",
    },
    {
      type: "flow",
      title: "From raw language to a keyword map",
      items: ["Collect", "Expand", "Group", "Read the SERP", "Prioritise", "Map to URLs"],
    },

    { type: "h2", text: "Collecting seed terms from real language" },
    {
      type: "p",
      text: "Keyword tools can only expand on what you give them, so the quality of your seeds sets the ceiling. The best seeds come from sources where customers describe problems in their own words.",
    },
    {
      type: "ul",
      items: [
        "**Sales and support conversations** — note the exact phrases prospects use to describe their problem before they know your product names.",
        "**Search Console's Performance report** — the Queries dimension shows the searches your site already appears for, including ones you never targeted. Note that Google omits anonymised queries, those issued by relatively few users, to protect privacy.",
        "**Google autocomplete** — Google says predictions reflect real searches, adjusted for language, location and trending interest. Type your seed and note the completions.",
        "**Reviews and forums** — your own reviews and competitors' reveal the outcomes people care about and the words they use for them.",
      ],
    },
    {
      type: "p",
      text: "Only then open a keyword tool to expand each seed into variants, questions and related topics. Our [keyword cluster builder](/tools/keyword-cluster-builder) helps group the resulting list by shared terms before you review it by hand.",
    },

    { type: "h2", text: "Reading intent from the results page" },
    {
      type: "p",
      text: "Intent labels — informational, commercial, transactional, navigational — are useful shorthand, but you should not guess them from the wording alone. Search the query in a private window from a relevant location and look at what Google has chosen to show. The results are Google's current best guess at what most searchers want, and they tell you the format you will be competing against.",
    },
    {
      type: "table",
      caption: "What the results page suggests about intent",
      head: ["What you see ranking", "Likely intent", "Page type to build"],
      rows: [
        ["Guides, definitions, an AI Overview", "Informational", "In-depth article or explainer"],
        ["“Best”, comparison and review pages", "Commercial investigation", "Comparison, alternatives or buyer's guide"],
        ["Product, pricing or booking pages, shopping results", "Transactional", "Product, service or pricing page"],
        ["A map with local businesses", "Local / transactional", "Location or service page plus Business Profile"],
        ["One brand's site dominates", "Navigational", "Usually not worth targeting unless it is your brand"],
      ],
    },
    {
      type: "p",
      text: "Mixed results are common and informative. If a query shows both guides and product pages, Google is hedging between intents, and either format can compete. If every result is a guide, a sales page is unlikely to break in however well it is optimised.",
    },

    { type: "h2", text: "Long-tail and conversational queries" },
    {
      type: "p",
      text: "Google says that every day, fifteen percent of the searches it sees are ones it has not seen before. Much of real demand therefore sits in specific, low-volume phrasings that tools under-report or omit. Keyword Planner itself notes that keywords with very low search volumes are not discoverable or forecastable.",
    },
    {
      type: "p",
      text: "Those long, conversational queries often carry clearer intent than short head terms. Compare “accounting software” with “accounting software for a sole trader who invoices in euros”: the second searcher has already told you who they are and what they need. Rather than building a page for every variant, build pages that answer a cluster of related questions thoroughly.",
    },
    {
      type: "callout",
      tone: "note",
      title: "Fan-out makes follow-up questions matter",
      text: "Google describes query fan-out in its AI features as a set of concurrent, related queries generated by the model — its example expands a lawn-weed question into searches such as best herbicides for lawns. Pages that cover the natural follow-up questions within a topic have more ways to be relevant.",
    },

    { type: "h2", text: "What volume estimates can and cannot tell you" },
    {
      type: "p",
      text: "Search volume is the most quoted and least understood number in SEO. Google's Keyword Planner documentation describes average monthly searches as the number of searches for a keyword and its close variants, averaged by default over 12 months, and states that the figures are rounded. Third-party tools model their own estimates from different data, which is why two tools rarely agree.",
    },
    {
      type: "compare",
      title: "Using volume data honestly",
      left: {
        label: "Reasonable uses",
        items: [
          "Comparing the relative size of two phrasings",
          "Spotting seasonality across the year",
          "Deciding which topics deserve a full page",
          "Sense-checking a topic has any demand at all",
        ],
      },
      right: {
        label: "Unreliable uses",
        items: [
          "Forecasting traffic or revenue to the visit",
          "Dismissing terms a tool shows as zero",
          "Treating two tools' figures as precise",
          "Choosing keywords on volume alone",
        ],
      },
    },
    {
      type: "p",
      text: "For trends rather than totals, Google Trends is useful, but note that it normalises data: each point is divided by total searches for that geography and time range, then scaled from 0 to 100. A score of 100 means peak relative interest, not a count of searches.",
    },

    { type: "h2", text: "Prioritising the keyword groups" },
    {
      type: "p",
      text: "Once queries are grouped and intent is known, score each group on three questions. Volume becomes a tiebreaker rather than the lead criterion.",
    },
    {
      type: "steps",
      title: "Three-part prioritisation",
      items: [
        { title: "Business value", text: "If this searcher became a customer, how much would that be worth, and how directly does the query relate to what you sell?" },
        { title: "Intent fit", text: "Does the results page reward the kind of page you can credibly build, and can you offer something better than what ranks?" },
        { title: "Achievability", text: "Who ranks now? Pages from very large brands or specialist publishers with deep coverage will take longer to compete with than thin or outdated pages." },
      ],
    },
    {
      type: "p",
      text: "A practical example: a garden-design studio might find that “garden design ideas” has far more estimated searches than “garden designer for a sloping garden”. The first returns inspiration galleries from big publishers; the second returns local designers and specific case-study pages. For a studio that wants commissions, the second group is the better first target.",
    },

    { type: "h2", text: "Mapping keywords to pages" },
    {
      type: "p",
      text: "Give each keyword group a single home. A simple map records the group, its primary phrasing, intent, the URL that serves it and whether that URL exists or must be created.",
    },
    {
      type: "table",
      caption: "Example keyword map for a garden-design studio",
      head: ["Keyword group", "Intent", "Target URL", "Status"],
      rows: [
        ["garden designer for sloping garden, terraced garden design", "Commercial", "/services/sloping-garden-design", "Create"],
        ["garden design cost, how much does a garden designer charge", "Commercial investigation", "/pricing", "Improve"],
        ["how to level a sloping garden", "Informational", "/blog/levelling-a-sloping-garden", "Create, link to service"],
      ],
    },
    {
      type: "p",
      text: "Informational pages should link to the commercial page they support, so visitors and search engines can follow the path from question to service. How those pages sit in your overall hierarchy is covered in [website architecture and internal linking](/blog/website-architecture-internal-linking), and how to plan the content calendar around the map is in [SEO content strategy](/blog/seo-content-strategy). Once a page is assigned, apply [on-page SEO best practices](/blog/on-page-seo-best-practices) to the title, headings and copy.",
    },

    { type: "h2", text: "Avoiding keyword cannibalisation" },
    {
      type: "p",
      text: "Cannibalisation happens when two or more of your pages target the same intent, so search engines must choose between them and neither performs as well as one strong page would. It is common on sites that have published for years without a map — several blog posts on the same question, or a service page and a blog post chasing the same buying query.",
    },
    {
      type: "ol",
      items: [
        "In Search Console, filter the Performance report by a query and switch to the Pages tab to see whether several URLs receive impressions for it.",
        "Check whether those pages genuinely serve different intents. If they do, sharpen each page's focus and title so the difference is obvious.",
        "If they serve the same intent, merge the content into the stronger page and redirect the weaker URL to it.",
        "Update internal links so they point to the surviving page with descriptive anchor text.",
      ],
    },
    {
      type: "p",
      text: "Maintaining the keyword map as new content is planned is the cheapest prevention. Before briefing any new page, check whether its group already has an owner.",
    },
  ],
  faqs: [
    {
      question: "Are keyword search volumes accurate?",
      answer:
        "They are estimates. Google's Keyword Planner rounds its figures and averages them over 12 months by default, and third-party tools use their own models. Treat volumes as a way to compare options, not as a forecast of visits.",
    },
    {
      question: "Should I target keywords with zero search volume?",
      answer:
        "Sometimes. Tools often show zero for specific, low-frequency phrasings that real buyers still use, and Keyword Planner says very low-volume keywords are not discoverable. If customers ask the question and the intent is commercial, a page that answers it can be worthwhile.",
    },
    {
      question: "How many keywords should one page target?",
      answer:
        "One keyword group: a primary query plus its close variants and related questions that share the same intent. If two queries need different types of page to satisfy them, they belong to different groups and different URLs.",
    },
    {
      question: "How often should keyword research be updated?",
      answer:
        "Review the map whenever you plan new content or services, and revisit it fully about once a year. Check Search Console queries quarterly for new phrasings your pages already appear for.",
    },
  ],
  conclusion: [
    "Keyword research earns its keep when it changes what you build. Start from real customer language, let the results page tell you what each query needs, treat volume as a rough comparison, and give every keyword group one clear owner on your site. The result is a smaller list than most tools produce, and a far more useful one.",
    "If you would like a keyword map built for your business and turned into a page plan, our [SEO team](/services/seo) does this as the first step of every strategy, and our [complete SEO strategy guide](/blog/seo-strategy-for-businesses) shows where it fits in the bigger picture.",
  ],
  sources: [
    { title: "About Keyword Planner forecasts", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/3022575" },
    { title: "Use Keyword Planner", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/7337243" },
    { title: "FAQ about Google Trends data", publisher: "Google Trends Help", url: "https://support.google.com/trends/answer/4365533" },
    { title: "How Google autocomplete predictions work", publisher: "Google Search Help", url: "https://support.google.com/websearch/answer/7368877" },
    { title: "Our Approach – How Google Search Works", publisher: "Google", url: "https://www.google.com/search/howsearchworks/our-approach/" },
    { title: "Performance report (Search results)", publisher: "Search Console Help", url: "https://support.google.com/webmasters/answer/7576553" },
    { title: "A deep dive into Search Console performance data filtering and limits", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2022/10/performance-data-deep-dive", date: "2022-10-19" },
    { title: "AI features and your website", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/ai-features" },
  ],
  related: ["seo-strategy-for-businesses", "seo-content-strategy", "website-architecture-internal-linking", "common-seo-mistakes"],
  services: ["seo"],
  tools: ["keyword-cluster-builder"],
};
