import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "ai-crawler-controls-search-console-cloudflare",
  headline: "Search, AI answers and AI training are now separate choices: Google's new control and Cloudflare's crawler defaults",
  subtitle:
    "Google's Search Console opt-out for AI Overviews and AI Mode reached every site on 31 August 2026, and Cloudflare changed its crawler defaults on 15 September. Here is how the controls fit together.",
  metaTitle: "AI Crawler Controls in 2026: Google and Cloudflare",
  metaDescription:
    "Google's Search generative AI control and Cloudflare's September 2026 crawler defaults let sites treat search, AI answers and AI training separately. What changed.",
  category: "ai-search",
  tags: ["ai-crawlers", "content-licensing", "search-console", "ai-overviews"],
  format: "analysis",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "Several commitments behind Cloudflare's 'Accountable' crawler list are due in 2027, including Microsoft's robots.txt training preference for Bingbot. Cloudflare's Pay Per Use has no published launch date.",
  },
  takeaways: [
    "Since 31 August 2026, any site can exclude itself from AI Overviews, AI Mode and Discover's AI features in Search Console without affecting its ranking elsewhere in Search.",
    "Excluding a site means no traffic or impressions from those features, and it does not stop AI training; Google points to Google-Extended for that.",
    "Cloudflare's 15 September changes added a 'Disallow AI Training' setting that keeps sites in search while refusing training by crawlers it rates as accountable.",
    "Cloudflare's stricter Block settings now apply to mixed-use crawlers such as Googlebot, Bingbot and Applebot, so they can remove a site from search as well.",
  ],
  intro: [
    "For years, a website that wanted to keep its content away from AI systems faced a blunt trade-off: block the crawler and lose search traffic, or allow it and accept every use. In 2026 that trade-off was split into three separate decisions: whether to appear in search, whether to appear in AI-generated answers, and whether to allow AI training.",
    "Two changes did most of the work. Google added a Search generative AI control to Search Console, and Cloudflare, which sits in front of a large share of the web, rebuilt its crawler defaults around the same distinction. This analysis explains both, how they interact, and who should consider changing anything.",
  ],
  body: [
    { type: "h2", text: "Google's Search generative AI control" },
    {
      type: "p",
      text: "Google [announced the control on 3 June 2026](https://blog.google/products-and-platforms/products/search/new-opportunities-control-and-insights-for-website-owners/), initially as a test with a subset of UK site owners. An update to the same post says it reached all websites worldwide on 31 August 2026. The setting lives under Settings > Search generative AI in Search Console and governs AI Overviews, AI Mode and generative AI features in Discover.",
    },
    {
      type: "p",
      text: "According to Google's [help page for the control](https://support.google.com/webmasters/answer/16908024?hl=en), there are three options. Include is the default for every property. Exclude hides your links and content from those features and stops your content being used to generate their responses. Inherit from parent lets a subdomain or folder property follow a higher-level setting, and child-property owners can override it, with the domain owner notified when they do.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "The cost of excluding",
      text: "Google is explicit that a site which opts out will receive no traffic or impressions from these AI features. The help page says the setting is not used as a ranking or inclusion signal for the rest of Search, and that exclusion usually takes effect within one to two days, sometimes longer.",
    },
    {
      type: "p",
      text: "The control has limits. It does not govern AI training: for that, the help page points to Google-Extended, the robots.txt token Google uses to limit how crawled content trains its models. It also does not override settings in Merchant Center or Google Ads, and Google says excluded content may still help Search understand queries and language.",
    },

    { type: "h2", text: "Cloudflare's new defaults and the 'Accountable' list" },
    {
      type: "p",
      text: "Cloudflare first [blocked AI crawlers by default](https://blog.cloudflare.com/content-independence-day-no-ai-crawl-without-compensation/) for new customers in July 2025. That approach stalled on crawlers that do more than one job, such as Googlebot, which feeds both Search and Google's AI features. On 1 July 2026, Cloudflare [gave AI companies until 15 September](https://www.cloudflare.com/press/press-releases/2026/cloudflare-allows-the-agentic-internet-to-flourish-with-a-simple-philosophy-your-content-your-rules/) to separate search crawling from agent use and training, and said it was turning its Pay Per Crawl marketplace into Pay Per Use, which pays publishers when content creates value rather than when it is fetched.",
    },
    {
      type: "p",
      text: "The changes [went live on 15 September 2026](https://www.cloudflare.com/press/press-releases/2026/cloudflare-helps-end-the-search-or-ai-training-tradeoff/). Cloudflare replaced its single \"Block AI Bots\" switch with three independent controls for search, AI training and AI agents. It also introduced an \"Accountable\" label for crawlers that offer a training opt-out, an opt-out from AI summaries, URL-level visibility of how content is used, and a public promise that a training opt-out will not hurt ranking. Apple, Google and Microsoft were listed as Accountable, having met the criteria or given timelines to do so.",
    },
    {
      type: "p",
      text: "The new \"Disallow AI Training\" setting publishes a no-training preference in robots.txt, keeps accountable mixed-use crawlers allowed for search and blocks other training crawlers. Cloudflare's [technical post](https://blog.cloudflare.com/accountable-mixed-use-ai-crawlers) warns that the older Block and \"Block on pages with ads\" options now apply to mixed-use crawlers too, so they can take a site out of search.",
    },

    { type: "h2", text: "How the controls fit together" },
    {
      type: "table",
      caption: "Which control affects what, according to each company's documentation",
      head: ["Control", "Run by", "What it affects", "What it does not affect"],
      rows: [
        ["Search generative AI control", "Google (Search Console)", "Appearance in AI Overviews, AI Mode and Discover AI features", "AI training; ranking elsewhere in Search"],
        ["Google-Extended (robots.txt)", "Google", "Use of crawled content to train Google's models", "Treated by Google as separate from Search inclusion"],
        ["OAI-SearchBot (robots.txt)", "OpenAI", "Whether a site is shown in ChatGPT search answers", "Training, which GPTBot governs"],
        ["GPTBot (robots.txt)", "OpenAI", "Use of content to train OpenAI's foundation models", "ChatGPT search inclusion"],
        ["Disallow AI Training", "Cloudflare", "Training by crawlers; accountable mixed-use crawlers stay allowed for search", "Search visibility"],
        ["Block / Block on pages with ads", "Cloudflare", "All training crawlers, including mixed-use ones", "Nothing is protected: search can be lost too"],
      ],
    },
    {
      type: "p",
      text: "OpenAI's [crawler documentation](https://developers.openai.com/api/docs/bots) says each of its settings is independent, that sites opted out of OAI-SearchBot will not appear in ChatGPT search answers, and that robots.txt changes take around 24 hours to affect search results. You can check your file with our [robots.txt validator](/tools/robots-txt-validator) before and after any change.",
    },

    { type: "h2", text: "Who should change anything" },
    {
      type: "compare",
      title: "Two reasonable positions",
      left: {
        label: "Stay included in AI answers",
        items: [
          "Businesses that want enquiries, bookings or sales from discovery",
          "Sites whose content is a route to a product or service, not the product itself",
          "Anyone without a baseline yet from the new AI performance reports",
        ],
      },
      right: {
        label: "Consider excluding or limiting",
        items: [
          "Publishers whose revenue depends on visits that AI summaries may replace",
          "Sites licensing their content and needing a clear negotiating position",
          "Owners willing to give up AI traffic and impressions in exchange",
        ],
      },
    },
    {
      type: "p",
      text: "For most businesses that sell services or products, our view is that staying included and refusing training where possible is the sensible default, but it is a judgement call that should follow data. Our evergreen guide to [preparing a website for AI search](/blog/preparing-website-for-ai-search) covers the technical groundwork, and our [SEO team](/services/seo) can review your current crawler and Search Console settings.",
    },

    { type: "h2", text: "What to do now" },
    {
      type: "steps",
      items: [
        { title: "Check Search Console", text: "Confirm the Search generative AI setting on every property, including child properties that may have overridden the parent." },
        { title: "Check Cloudflare, if you use it", text: "Cloudflare migrated existing settings automatically, but review the Training option: Block now affects Googlebot and Bingbot." },
        { title: "Read your robots.txt as a whole", text: "Make sure Google-Extended, GPTBot and OAI-SearchBot rules express what you intend, and that no blanket rule blocks search crawlers." },
        { title: "Decide with data", text: "Use the generative AI performance reports to see what AI features currently send you before you opt out of anything." },
      ],
    },

    { type: "h2", text: "What is still uncertain" },
    {
      type: "ul",
      items: [
        "Cloudflare says Bingbot will not receive a robots.txt no-training preference until Microsoft adds support, which it targets for early 2027; until then Bing relies on the NOARCHIVE meta tag for training preferences.",
        "Google's crawler documentation says it intends to support a shared machine-readable training preference signal, `__usage_ai-training`, in early 2027.",
        "Cloudflare has not published a launch date for Pay Per Use, and its plan to manage AI summary preferences in one place is described as coming next year.",
      ],
    },
  ],
  faqs: [
    {
      question: "Does excluding my site from AI Overviews hurt my normal Google rankings?",
      answer:
        "Google says the Search generative AI control is not used as a ranking or inclusion signal for other parts of Search. You do lose all traffic and impressions from AI Overviews, AI Mode and Discover's AI features.",
    },
    {
      question: "Does blocking Google-Extended remove me from AI Overviews?",
      answer:
        "No. Google-Extended relates to training. Appearance in AI Overviews and AI Mode is governed by the Search generative AI control in Search Console.",
    },
  ],
  sources: [
    { title: "New opportunities, control and insights for website owners", publisher: "Google", url: "https://blog.google/products-and-platforms/products/search/new-opportunities-control-and-insights-for-website-owners/", date: "2026-06-03", kind: "primary" },
    { title: "Search generative AI control", publisher: "Google Search Console Help", url: "https://support.google.com/webmasters/answer/16908024?hl=en", date: "2026-08-31", kind: "primary" },
    { title: "Google's common crawlers", publisher: "Google for Developers", url: "https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers", kind: "primary" },
    { title: "Content Independence Day: no AI crawl without compensation!", publisher: "Cloudflare", url: "https://blog.cloudflare.com/content-independence-day-no-ai-crawl-without-compensation/", date: "2025-07-01", kind: "primary" },
    { title: "Cloudflare Allows the Agentic Internet to Flourish with a Simple Philosophy: Your Content, Your Rules", publisher: "Cloudflare", url: "https://www.cloudflare.com/press/press-releases/2026/cloudflare-allows-the-agentic-internet-to-flourish-with-a-simple-philosophy-your-content-your-rules/", date: "2026-07-01", kind: "primary" },
    { title: "Cloudflare Helps End the Search-or-AI-Training Tradeoff", publisher: "Cloudflare", url: "https://www.cloudflare.com/press/press-releases/2026/cloudflare-helps-end-the-search-or-ai-training-tradeoff/", date: "2026-09-15", kind: "primary" },
    { title: "Have it both ways: stay discoverable in search while disallowing AI training", publisher: "Cloudflare", url: "https://blog.cloudflare.com/accountable-mixed-use-ai-crawlers", date: "2026-09-15", kind: "primary" },
    { title: "Overview of OpenAI crawlers", publisher: "OpenAI", url: "https://developers.openai.com/api/docs/bots", kind: "primary" },
    { title: "Cloudflare's new policy pushes AI companies to pay for publishers' content", publisher: "TechCrunch", url: "https://techcrunch.com/2026/07/01/cloudflares-new-policy-pushes-ai-companies-to-pay-for-publishers-content/", date: "2026-07-01", kind: "secondary" },
  ],
  relatedPulse: ["ai-search-updates", "ai-search-referral-data-clicks-citations"],
  relatedBlog: ["preparing-website-for-ai-search", "google-ai-overviews-content-discovery"],
  services: ["seo", "website-development"],
  tools: ["robots-txt-validator"],
};
