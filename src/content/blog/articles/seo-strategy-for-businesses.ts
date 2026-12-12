import type { Article } from "../types";

export const article: Article = {
  slug: "seo-strategy-for-businesses",
  title: "The Complete SEO Strategy for Businesses in 2027",
  metaTitle: "SEO Strategy for Businesses: A Complete 2027 Plan",
  metaDescription:
    "How to build an SEO strategy end to end: commercial goals, buyer research, technical foundations, content, authority, measurement and AI search.",
  excerpt:
    "An end-to-end plan for building SEO around business goals rather than rankings — covering foundations, content, authority, measurement and where AI search fits in.",
  category: "SEO",
  primaryKeyword: "seo strategy",
  relatedKeywords: [
    "how to build an seo strategy for a small business",
    "seo strategy template",
    "what should an seo strategy include",
    "seo roadmap for the first year",
    "does seo still work with ai overviews",
    "how long does seo take to work",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "An SEO strategy is a set of decisions about which searches are worth winning for the business, and what the site must become to deserve them.",
    "Work in sequence: commercial goals, buyer research, technical foundation, content, authority, then measurement that feeds back into the next cycle.",
    "Google says its AI Overviews and AI Mode are rooted in its core ranking systems, so the same foundations serve classic results and AI answers.",
    "Judge SEO on qualified leads and revenue from organic search, reviewed over quarters rather than days; Google notes some changes take several months to show.",
  ],
  intro: [
    "Ask ten businesses for their SEO strategy and most will hand you a list of keywords and a content calendar. Those are outputs. A strategy is the reasoning that comes before them: which customers you want from search, what they type when they are ready to buy, what your website must have to earn that visibility, and how you will know whether it is working.",
    "This guide walks through building that reasoning from scratch, in the order the decisions depend on each other. It deliberately stays at the level of the whole plan. Each stage links to a dedicated article where we go into depth, so you can use this page as the map and the others as the field guides.",
  ],
  body: [
    { type: "h2", text: "What an SEO strategy is (and is not)" },
    {
      type: "answer",
      question: "What should an SEO strategy include?",
      text: "A complete SEO strategy includes the business goals search should support, the audiences and queries that serve those goals, a technically sound website that search engines can crawl and index, content mapped to each important query, a plan for earning trust and links, and a measurement routine that ties organic visits to leads or sales.",
    },
    {
      type: "p",
      text: "It is not a promise of positions. Google's own guidance on hiring help is blunt: “No one can guarantee a #1 ranking on Google.” Rankings are a means. A strategy that cannot explain how a ranking turns into a customer is a reporting exercise, not a plan.",
    },
    {
      type: "flow",
      title: "The six decisions, in dependency order",
      items: ["Goals", "Audience & queries", "Technical foundation", "Content", "Authority", "Measurement"],
    },
    {
      type: "p",
      text: "Each decision constrains the next: you cannot choose keywords well without knowing which customers matter, or measure success you never defined.",
    },

    { type: "h2", text: "Start with commercial goals, not keywords" },
    {
      type: "p",
      text: "Write down what the business needs from organic search over the next 12 months, in commercial language. Then translate each goal into something SEO can directly influence and a metric you can actually observe.",
    },
    {
      type: "table",
      caption: "Translating business goals into SEO objectives",
      head: ["Business goal", "SEO objective", "Primary metric"],
      rows: [
        ["More enquiries for a high-margin service", "Win visibility for buying-stage queries on that service", "Organic form submissions and calls to the service page"],
        ["Enter a new city", "Build local presence for the new area", "Map pack impressions and direction or call actions"],
        ["Reduce paid search costs", "Rank organically for terms that currently cost the most per click", "Organic clicks on those terms vs paid spend"],
        ["Grow online sales of a product line", "Improve category and product page visibility", "Organic revenue for that category"],
      ],
    },
    {
      type: "p",
      text: "Use the table as a filter: if a proposed blog series, link campaign or rebuild serves no row, it can wait.",
    },

    { type: "h2", text: "Learn how your buyers actually search" },
    {
      type: "p",
      text: "Google's Search Essentials put it simply: use the words people would use to look for your content. Those words rarely match internal jargon. A firm that sells “managed print services” may find its buyers searching for “office printer lease” or “photocopier rental for small office”.",
    },
    {
      type: "p",
      text: "Collect real language from sales calls, support tickets, reviews and the Queries tab of Search Console, then expand it with keyword tools. Group terms by what the searcher wants to accomplish, because the same topic can carry very different intent. Our guide to [keyword research and search intent](/blog/keyword-research-search-intent) covers classifying intent from the results page and mapping each group to a single URL.",
    },
    {
      type: "callout",
      tone: "note",
      title: "Search is personal and local",
      text: "Google says relevance is determined by hundreds of factors, which can include the searcher's location, language and device. Check important queries from the locations your customers are in, not just from your office.",
    },

    { type: "h2", text: "Secure the technical foundation" },
    {
      type: "p",
      text: "Google describes Search as three stages — crawling, indexing and serving results — and notes that not every page makes it through each one. Before investing in content, confirm that your important pages can be found, rendered and indexed. Google also states that it does not accept payment to crawl a site more often or rank it higher, so there is no shortcut around this work.",
    },
    {
      type: "ul",
      items: [
        "**Crawlability and indexing** — robots.txt, `noindex`, canonicals and sitemaps. The [technical SEO audit framework](/blog/technical-seo-audit-framework) sets out the checks in order.",
        "**Site structure** — logical hierarchy, sensible URLs and internal links that put priority pages within a few clicks. See [website architecture and internal linking](/blog/website-architecture-internal-linking).",
        "**Performance and mobile experience** — pages that load quickly and stay stable on phones. Our [Core Web Vitals guide](/blog/core-web-vitals-guide) explains the metrics and fixes.",
      ],
    },

    { type: "h2", text: "Build content that earns its place" },
    {
      type: "p",
      text: "Content is where most SEO budget goes, and where most is wasted. Every page in the plan should answer a defined query group better than what currently ranks for it, and lead the reader towards a next step that matters to the business.",
    },
    {
      type: "p",
      text: "Google's guidance on helpful content asks whether a page offers original information, research or analysis and whether it provides substantial value compared with other results. It also lists writing to a particular word count as a warning sign. Plan pages around the reader's task, not a length target.",
    },
    {
      type: "compare",
      title: "Content that compounds vs content that decays",
      left: {
        label: "Compounds",
        items: [
          "Service and product pages built around buyer questions",
          "Original comparisons, data or worked examples",
          "Guides that support a commercial page through internal links",
          "Pages reviewed and updated as facts change",
        ],
      },
      right: {
        label: "Decays",
        items: [
          "Articles chosen only because a tool showed volume",
          "Rewrites of what already ranks, with nothing added",
          "Near-identical pages for every city or variant",
          "Posts published and never revisited",
        ],
      },
    },
    {
      type: "p",
      text: "The page-level craft — titles, headings, body copy, images and on-page trust signals — is covered in [on-page SEO best practices](/blog/on-page-seo-best-practices). Planning which topics to cover, and in what order, belongs to your [SEO content strategy](/blog/seo-content-strategy).",
    },

    { type: "h2", text: "Earn authority and trust beyond your own site" },
    {
      type: "p",
      text: "Search Essentials includes a recommendation that is easy to overlook: tell people about your site. Links and mentions from relevant, reputable sources remain one of the ways search systems judge which businesses are worth showing. For local businesses, Google's own local ranking help page says prominence draws on how many websites link to the business and how many reviews it has.",
    },
    {
      type: "p",
      text: "Earn those signals by being genuinely useful to other publishers: original data, expert commentary, partnerships with suppliers and associations, and resources people want to cite. Avoid anything that looks like buying rankings: Google's spam policies define link spam as creating links primarily to manipulate rankings, list exchanging money or goods for links as an example, and warn that such behaviour can lead to lower rankings or removal. If you serve customers in specific areas, our [local SEO strategy](/blog/local-seo-strategy) covers reviews, Business Profile and local links in detail.",
    },

    { type: "h2", text: "Where AI search fits into the plan" },
    {
      type: "p",
      text: "AI Overviews, AI Mode and assistants such as ChatGPT and Perplexity have changed how some answers are delivered. They have not created a separate rulebook for Google. Its documentation on AI features says they are rooted in Google's core Search ranking and quality systems, and that to be eligible as a supporting link a page must be indexed and eligible to be shown with a snippet — with no additional technical requirements.",
    },
    {
      type: "p",
      text: "Google is also explicit that you do not need special AI text files, new markup or Markdown versions of pages to appear. What changes is emphasis. Its AI features can use “query fan-out”, issuing related searches behind the scenes, so pages that answer the follow-up questions around a topic clearly have more chances to be drawn on. Our articles on [SEO vs GEO vs AEO](/blog/seo-vs-geo-vs-aeo) and [AI search visibility](/blog/ai-search-visibility) cover the other platforms and the off-site work involved.",
    },

    { type: "h2", text: "Measure what the business cares about" },
    {
      type: "p",
      text: "Search Console reports clicks, impressions, click-through rate and average position, and Google says it now also lets you see how people find your content through AI experiences such as AI Overviews and AI Mode. Those are leading indicators. The lagging indicators — enquiries, sales, pipeline — live in your analytics and CRM, and they are what the strategy is judged on.",
    },
    {
      type: "p",
      text: "Set expectations about timing honestly. Google's SEO Starter Guide notes that some changes take effect in a few hours while others could take several months, and suggests waiting a few weeks before judging whether a change had an effect. A quarterly review rhythm suits most businesses. For report design and attribution, see [SEO performance measurement and reporting](/blog/seo-reporting-and-measurement).",
    },

    { type: "h2", text: "A worked first-year roadmap" },
    {
      type: "p",
      text: "Consider, as an example, a regional accountancy firm with two offices that wants more enquiries for business tax advisory. A realistic first year could be sequenced like this:",
    },
    {
      type: "steps",
      title: "Example 12-month sequence",
      items: [
        { title: "Months 1–2: Diagnose", text: "Agree goals and metrics, audit indexing and site structure, review Search Console queries, and set up conversion tracking for forms and calls." },
        { title: "Months 2–4: Fix and focus", text: "Resolve blocking technical issues, rebuild the tax advisory service page around buyer questions, and complete both Business Profiles." },
        { title: "Months 4–8: Expand", text: "Publish supporting guides that link to the service page, add one page per genuinely distinct service, and start a steady review-request routine." },
        { title: "Months 8–12: Compound", text: "Pursue links through local business associations and expert commentary, refresh pages that are losing clicks, and re-prioritise from the data." },
      ],
    },
    {
      type: "p",
      text: "The order matters more than the dates. To pressure-test an existing plan, the [common SEO mistakes](/blog/common-seo-mistakes) checklist is a quick way to spot gaps.",
    },
  ],
  faqs: [
    {
      question: "How long does an SEO strategy take to show results?",
      answer:
        "It depends on the starting point and the competition. Google says some changes take effect within hours and others take several months. Technical fixes on an established site can show quickly; new content in a competitive market usually needs several months before it can be fairly judged.",
    },
    {
      question: "Does SEO still work now that AI Overviews exist?",
      answer:
        "Yes. Google states that its AI features are built on its core ranking and quality systems, and pages need to be indexed and snippet-eligible to be linked from them. The fundamentals still apply, though some informational queries may send fewer clicks than before.",
    },
    {
      question: "Should a small business do SEO in-house or hire an agency?",
      answer:
        "Many small businesses handle content and their Business Profile in-house and bring in specialists for audits, technical fixes and strategy. Whoever does the work, ask how results will be measured and insist on seeing every change made to the site.",
    },
    {
      question: "How often should an SEO strategy be reviewed?",
      answer:
        "Review performance monthly for problems and quarterly for direction. Revisit the whole strategy once a year, or sooner if the business launches new services, enters new markets or rebuilds the website.",
    },
  ],
  conclusion: [
    "A good SEO strategy is less about finding clever tactics and more about making a sequence of sensible decisions and sticking to them long enough to see the results. Tie every activity to a commercial goal, build on a site search engines can process, publish pages that deserve to win, and measure the outcomes the business actually values.",
    "If you would like help turning this framework into a plan for your own site, our [SEO team](/services/seo) builds and runs strategies end to end, and you can [get in touch](/contact) for an initial review.",
  ],
  sources: [
    { title: "Do You Need an SEO?", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo" },
    { title: "Google Search Essentials", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/essentials" },
    { title: "In-Depth Guide to How Google Search Works", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/how-search-works" },
    { title: "Creating Helpful, Reliable, People-First Content", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
    { title: "AI features and your website", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/ai-features" },
    { title: "SEO Starter Guide", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
    { title: "Tips to improve your local ranking on Google", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/7091" },
    { title: "Spam policies for Google web search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
    { title: "Performance report (Search results)", publisher: "Search Console Help", url: "https://support.google.com/webmasters/answer/7576553" },
  ],
  related: ["technical-seo-audit-framework", "keyword-research-search-intent", "seo-content-strategy", "seo-reporting-and-measurement", "seo-vs-geo-vs-aeo"],
  services: ["seo", "local-seo"],
  tools: ["keyword-cluster-builder", "title-tag-checker"],
};
