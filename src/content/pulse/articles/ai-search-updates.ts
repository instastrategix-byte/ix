import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "ai-search-updates",
  headline: "AI search in 2026: the confirmed changes from Google, OpenAI and Microsoft",
  subtitle:
    "Gemini 3 in AI Overviews, a billion-user AI Mode, ads inside AI answers and a more task-driven ChatGPT search: what the companies themselves announced this year, and what it means for visibility.",
  metaTitle: "AI Search Updates 2026: What Actually Changed",
  metaDescription:
    "The confirmed 2026 AI search changes from Google, OpenAI and Microsoft, taken from their own announcements, and what each one means for businesses.",
  category: "ai-search",
  tags: ["ai-overviews", "ai-mode", "answer-engines", "ai-search-visibility"],
  format: "briefing",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "Several features were announced for later rollout (for example ads in AI Mode in the UK, planned for Q4 2026). We checked them against the announcements, not against live availability in every market.",
  },
  takeaways: [
    "Google made Gemini 3 the default model for AI Overviews in January 2026 and said in May that AI Mode had passed one billion monthly users.",
    "Follow-up questions now carry searchers from an AI Overview straight into an AI Mode conversation, so more journeys continue inside Google.",
    "Ads in AI Mode expanded to ten more countries in October 2026, with the UK, Brazil and Mexico planned for Q4 2026.",
    "ChatGPT's 2026 search additions were mostly task-based: restaurant reservations, live events, cinema showtimes and shopping try-on.",
    "Publisher controls and reporting arrived late in the year, which makes 2027 the first full year in which AI search visibility can be measured properly.",
  ],
  intro: [
    "AI search stopped being an experiment in 2026. Google rebuilt more of its results page around AI Overviews and AI Mode, started selling ads inside AI answers in more countries, and gave site owners new controls and data. OpenAI kept extending ChatGPT search into everyday tasks, and Microsoft built reporting for the citations its Copilot answers produce.",
    "This briefing lists the changes the companies confirmed in their own announcements, in date order, and explains who each one affects. We have left out anything we could only find in secondary coverage.",
  ],
  body: [
    { type: "h2", text: "Google: AI Overviews and AI Mode move to the centre" },
    {
      type: "p",
      text: "On 27 January 2026, Robby Stein, Google's VP of Product for Search, [announced](https://blog.google/products-and-platforms/products/search/ai-mode-ai-overviews-updates/) that Gemini 3 had become the default model for AI Overviews globally. The same post said mobile users anywhere could now jump from an AI Overview into an AI Mode conversation by asking a follow-up question.",
    },
    {
      type: "p",
      text: "At Google I/O on 19 May, Elizabeth Reid, VP of Search, [set out the next stage](https://blog.google/products-and-platforms/products/search/search-io-2026/). AI Mode had surpassed one billion monthly users, and Gemini 3.5 Flash became its default model for everyone globally. Google said the follow-up flow from AI Overviews into AI Mode was live on desktop and mobile worldwide, and that a redesigned \"intelligent Search box\" would roll out wherever AI Mode is available.",
    },
    {
      type: "table",
      caption: "Google AI search announcements in 2026, as stated by Google",
      head: ["Date", "Announcement", "Stated availability"],
      rows: [
        ["27 Jan", "Gemini 3 becomes default model for AI Overviews; follow-ups into AI Mode", "Global (follow-ups on mobile)"],
        ["19 May", "AI Mode passes one billion monthly users; Gemini 3.5 Flash default in AI Mode", "Global"],
        ["19 May", "Intelligent Search box accepting text, images, files, videos or Chrome tabs", "Wherever AI Mode is available"],
        ["19 May", "Generative UI layouts with visuals, tables and simulations", "Everyone in Search, summer 2026, free"],
        ["19 May", "Agentic booking and AI calling to local businesses", "Everyone in the US, summer 2026"],
        ["19 May", "Information agents that monitor the web and send updates", "Google AI Pro and Ultra subscribers first"],
        ["28 Oct", "Ads in AI Mode expand to ten more countries; multiturn ads", "See below"],
      ],
    },
    {
      type: "p",
      text: "Two of these changes matter most for visibility. First, the follow-up path means a searcher who reads an AI Overview can keep asking questions without returning to the classic results. Second, the booking and calling features put Google between a customer and some local businesses for the first time. Firms in the categories Google named, such as home repair, beauty and pet care, should watch how their listings and booking partners appear.",
    },

    { type: "h2", text: "Advertising arrives inside AI answers" },
    {
      type: "p",
      text: "On 28 October 2026, Shashi Thakur, who runs Google's Search ads business, [announced](https://blog.google/products/ads-commerce/ads-in-ai-mode-global/) that ads in AI Mode were scaling in Australia, Canada, India, Kenya, Malaysia, New Zealand, Nigeria, Pakistan, the Philippines and Singapore. The post said Google planned to add more locales in Q4 2026, including Brazil, Mexico and the United Kingdom. It also launched \"multiturn\" ads in the US, which can appear in follow-up queries, and said ads would be labelled \"Sponsored\".",
    },
    {
      type: "p",
      text: "Google supported the move with its own figures: it said AI Mode queries in the US are on average three times longer than traditional searches. Treat that as Google's internal data rather than an independent measurement. For advertisers, the practical point is that paid placements are now competing for attention inside the same answers that cite organic pages. If you run campaigns, our [Google Ads team](/services/google-ads) can help you decide whether AI Mode inventory belongs in your plan as it reaches your market.",
    },

    { type: "h2", text: "ChatGPT search becomes a place to get things done" },
    {
      type: "p",
      text: "OpenAI's [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) show a different pattern from Google's. Rather than one large relaunch, ChatGPT search gained a series of task-specific abilities during 2026:",
    },
    {
      type: "ul",
      items: [
        "**10 August:** finding available restaurant reservations through OpenTable, Resy and Yelp.",
        "**1 October:** a \"Try on\" button on clothing and accessory product listings.",
        "**30 November:** searching for live events in a city or at a venue, rolling out in the US.",
        "**1 December:** finding films playing nearby and comparing cinemas and showtimes in the US.",
      ],
    },
    {
      type: "p",
      text: "Each addition answers a question that used to send people to a search engine and then to a business's website. Many of them hand the user to a booking partner rather than to the venue's own site. Restaurants, venues and retailers should check how they appear on the partner platforms ChatGPT names, because that is where these journeys end.",
    },

    { type: "h2", text: "Controls and reporting finally catch up" },
    {
      type: "p",
      text: "The year also brought the first serious tools for site owners. On 3 June, Google announced a Search Console setting that lets a site leave AI Overviews and AI Mode without leaving Search, and said on 31 August that it had reached all websites worldwide. In the same June post, Google said AI Overviews had over 2.5 billion monthly active users. We analyse that control, alongside Cloudflare's new crawler defaults, in [our story on AI crawler controls](/digital-pulse/ai-crawler-controls-search-console-cloudflare).",
    },
    {
      type: "p",
      text: "Reporting followed. Microsoft put AI Performance, a citation report for Copilot and Bing AI answers, into public preview in Bing Webmaster Tools on 10 February. On 1 December, Google added clicks and click-through rate to its generative AI reports and merged Preferred Sources in Search with Follows in Discover into a single \"Favorites\" feature. Our [guide to the new AI search data](/digital-pulse/ai-search-referral-data-clicks-citations) explains what each report can and cannot tell you.",
    },

    { type: "h2", text: "What to do now" },
    {
      type: "steps",
      title: "Practical steps for the next quarter",
      items: [
        { title: "Check your eligibility", text: "AI Overviews and AI Mode draw on Google's Search index, so crawlability and indexing remain the foundation. Our guide to [how AI Overviews discover content](/blog/google-ai-overviews-content-discovery) covers what Google documents." },
        { title: "Open the new reports", text: "Look at Search Console's generative AI performance report and Bing's AI Performance report before changing anything, so you have a baseline." },
        { title: "Audit partner listings", text: "If you take bookings or sell products, check the third-party platforms that AI assistants route people to." },
        { title: "Review paid search exposure", text: "If AI Mode ads are live or planned in your market, decide whether to test them and how you will judge the results." },
      ],
    },
    {
      type: "p",
      text: "If you would rather have help, our [SEO team](/services/seo) now treats AI search visibility as part of every technical and content review.",
    },

    { type: "h2", text: "What is still uncertain" },
    {
      type: "ul",
      items: [
        "Google described several May launches as coming \"this summer\" without per-country detail, so availability in the UK and elsewhere may differ from the US.",
        "The UK, Brazil and Mexico expansion of ads in AI Mode was a plan for Q4 2026 as of Google's October post; we have not confirmed it is live.",
        "We did not find a 2026 consumer search announcement from Microsoft comparable to Google's; its notable 2026 change for publishers was reporting.",
      ],
    },
  ],
  faqs: [
    {
      question: "Is AI Mode now the default Google search experience?",
      answer:
        "No. As of December 2026, AI Mode remains a separate mode, although AI Overviews link into it through follow-up questions and the new intelligent Search box is rolling out wherever AI Mode is available.",
    },
    {
      question: "Are ads shown in AI Mode in the UK?",
      answer:
        "Google's 28 October 2026 post listed the UK among locales it planned to add in Q4 2026. It was not in the list of ten countries where ads were already scaling at that date.",
    },
  ],
  sources: [
    { title: "Just ask anything: a seamless new Search experience", publisher: "Google", url: "https://blog.google/products-and-platforms/products/search/ai-mode-ai-overviews-updates/", date: "2026-01-27", kind: "primary" },
    { title: "A new era for AI Search", publisher: "Google", url: "https://blog.google/products-and-platforms/products/search/search-io-2026/", date: "2026-05-19", kind: "primary" },
    { title: "New opportunities, control and insights for website owners", publisher: "Google", url: "https://blog.google/products-and-platforms/products/search/new-opportunities-control-and-insights-for-website-owners/", date: "2026-06-03", kind: "primary" },
    { title: "Ads in AI Mode expand to 10 new countries", publisher: "Google", url: "https://blog.google/products/ads-commerce/ads-in-ai-mode-global/", date: "2026-10-28", kind: "primary" },
    { title: "Build your audience and measure performance with new Search updates", publisher: "Google", url: "https://blog.google/products-and-platforms/products/search/discovery-updates-insights", date: "2026-12-01", kind: "primary" },
    { title: "ChatGPT release notes", publisher: "OpenAI", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes", date: "2026-12", kind: "primary" },
    { title: "Introducing AI Performance in Bing Webmaster Tools Public Preview", publisher: "Microsoft Bing", url: "https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview", date: "2026-02-10", kind: "primary" },
  ],
  relatedPulse: ["ai-crawler-controls-search-console-cloudflare", "ai-search-referral-data-clicks-citations"],
  relatedBlog: ["google-ai-overviews-content-discovery", "future-of-search-marketing", "preparing-website-for-ai-search"],
  services: ["seo", "google-ads"],
  tools: ["seo-meta-preview"],
};
