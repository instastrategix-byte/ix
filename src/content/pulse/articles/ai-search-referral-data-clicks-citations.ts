import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "ai-search-referral-data-clicks-citations",
  headline: "Google now reports clicks from AI Overviews and AI Mode: what each platform's AI search data actually shows",
  subtitle:
    "Search Console added AI clicks and CTR on 1 December 2026, Bing reports Copilot citations and GA4 has an AI Assistant channel. The numbers measure different things, and they will not reconcile.",
  metaTitle: "AI Search Data Explained: Clicks, Citations, Channels",
  metaDescription:
    "Search Console now shows clicks from AI Overviews and AI Mode. What Google, Bing and Google Analytics each report about AI search, and where the gaps remain.",
  category: "ai-search",
  tags: ["measurement", "search-console", "ai-search-visibility", "ai-mode"],
  format: "explainer",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "Google's query groups and impression share are rolling out gradually from 1 December 2026, so not every property will see them yet. Report definitions may change as the features leave preview.",
  },
  takeaways: [
    "Since 1 December 2026, Search Console's generative AI reports show clicks and CTR from AI Overviews and AI Mode, not just impressions.",
    "A new Generative AI features card in Search Console Insights groups queries into themes and shows a banded impression share, without exposing individual queries.",
    "Bing Webmaster Tools reports how often Copilot and Bing AI answers cite your pages, but its AI Performance report is about citations, not clicks.",
    "GA4's AI Assistant channel covers referrals from assistants such as ChatGPT, Gemini and Copilot, but excludes AI Overviews and AI Mode, which stay in Organic Search.",
  ],
  intro: [
    "Until this year, measuring AI search meant inference: you saw traffic fall or rise and guessed at the cause. On 1 December 2026, Google added clicks and click-through rate to the generative AI reports in Search Console. Combined with Microsoft's citation reporting and Google Analytics' AI Assistant channel, site owners now have first-party data from the platforms themselves.",
    "That data is useful, but each source counts something different. This explainer sets out what every platform reports, as documented by the platform, and why the figures will never add up neatly.",
  ],
  body: [
    { type: "h2", text: "What Google added on 1 December" },
    {
      type: "p",
      text: "Google's generative AI performance reports first appeared on 3 June 2026 and, according to the [Search Central announcement](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports), showed only impressions at launch, broken down by page, country, device and date. They reached all properties on 31 August. On 1 December, Google's Search Console team [added clicks and average CTR](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) to both the Search and Discover versions.",
    },
    {
      type: "p",
      text: "The same update split the queries section of the Search Console Insights report into two cards, one for all search results and one for generative AI features. The new card groups semantically similar queries into top, trending-up and trending-down groups. For each group it shows impressions and an impression share: the proportion of relevant AI responses that linked to your property, displayed as one of five ranges and only for groups with more than 100 impressions. Google said this card is rolling out gradually.",
    },
    {
      type: "p",
      text: "Google's [consumer announcement](https://blog.google/products-and-platforms/products/search/discovery-updates-insights) explained why individual queries are not shown: grouping is how it meets its privacy standards. It also said that among sites with daily impressions in its AI features, 50% see a higher click-through rate from those features than from Search overall. That is Google's own aggregate figure, and it says nothing about whether your site is in that half.",
    },
    {
      type: "answer",
      question: "Can I see AI Mode clicks separately from AI Overviews clicks in Search Console?",
      text: "Not as documented in December 2026. Google's help page for the generative AI performance report lists AI Overviews and AI Mode as the included features, and reports them together. It excludes Search Labs experiments and the Gemini app.",
    },

    { type: "h2", text: "What each platform reports" },
    {
      type: "table",
      caption: "First-party AI search data available as of December 2026",
      head: ["Source", "What it measures", "Main gap"],
      rows: [
        ["Search Console generative AI report", "Clicks, impressions and CTR from AI Overviews and AI Mode, by page, country, device and date", "No split between AI Overviews and AI Mode; no position metric"],
        ["Search Console Insights, AI card", "Query groups with impressions and a banded impression share", "No individual queries; gradual rollout"],
        ["`googsrc=ai-uk` URL parameter", "Organic clicks from Google's AI features by UK users", "UK only; not added to ad clicks"],
        ["Bing Webmaster Tools AI Performance", "Citations, cited pages and sampled grounding queries across Copilot, Bing AI summaries and some partners", "Citations, not clicks or visits"],
        ["GA4 AI Assistant channel", "Sessions referred by assistants such as ChatGPT, Gemini, Deepseek, Copilot and Grok", "Excludes AI Overviews and AI Mode"],
      ],
    },
    {
      type: "p",
      text: "The UK parameter is easy to miss. Google's [traffic identification documentation](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic) says it adds `googsrc=ai-uk` to organic links clicked by UK users in AI Overviews, AI Mode and Discover's AI features. You can segment on it in analytics, provided your redirects do not strip it before the analytics tag fires.",
    },

    { type: "h3", text: "Microsoft: citations, intents and citation share" },
    {
      type: "p",
      text: "Microsoft put [AI Performance into public preview](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) in Bing Webmaster Tools on 10 February 2026. It reports total citations, average cited pages per day, a sample of grounding queries and page-level citation counts. On 16 June, Microsoft [added intents, topics, citation share and a period comparison](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare). Microsoft describes citation share as an observational metric, not a ranking system, and says it does not represent traffic share.",
    },

    { type: "h3", text: "ChatGPT and other assistants" },
    {
      type: "p",
      text: "We found no publisher performance report from OpenAI in the documentation we could open. What OpenAI does document is eligibility: its [crawler page](https://developers.openai.com/api/docs/bots) says sites that block OAI-SearchBot will not be shown in ChatGPT search answers. Visits from ChatGPT therefore have to be measured in your own analytics, where [GA4's default channel group](https://support.google.com/analytics/answer/9756891?hl=en) assigns them to the AI Assistant channel when the referrer matches Google's list of assistants.",
    },

    { type: "h2", text: "Why the numbers will not reconcile" },
    {
      type: "flow",
      title: "Where each figure is recorded",
      items: ["AI answer shown (impression)", "Your page cited or linked", "Searcher clicks", "Analytics tag fires", "Session assigned to a channel"],
    },
    {
      type: "ul",
      items: [
        "**Different events.** Bing counts citations, Search Console counts link impressions and clicks, and GA4 counts sessions. A citation can occur without a click, and a click can fail to become a recorded session.",
        "**Different aggregation.** Search Console's help page says chart totals aggregate by property, while the pages table aggregates by URL, so the two can differ. Tables are limited to 1,000 rows and dates are in Pacific Time.",
        "**Different channels.** In GA4, clicks from AI Overviews and AI Mode fall into Organic Search, not AI Assistant. Comparing the AI Assistant channel with Search Console's AI report compares two different audiences.",
        "**Thresholds.** Properties with too few AI impressions may see no generative AI report at all, and impression share is hidden for query groups under 100 impressions.",
      ],
    },
    {
      type: "p",
      text: "For a deeper treatment of reporting design, our evergreen guide on [measuring AI search visibility](/blog/measuring-ai-search-visibility) covers metrics and dashboards that do not depend on any single platform.",
    },

    { type: "h2", text: "A measurement set-up for 2027" },
    {
      type: "steps",
      items: [
        { title: "Export a baseline", text: "Download the generative AI report with clicks, impressions and CTR by page for the last three months, noting that unavailable values export as zeros." },
        { title: "Verify Bing Webmaster Tools", text: "If you have not, verify your site and review AI Performance citations and grounding queries alongside Google's data." },
        { title: "Build an AI segment in GA4", text: "Combine the AI Assistant channel with a landing-page filter for `googsrc=ai-uk` if you have UK traffic, and judge conversions, not just sessions." },
        { title: "Report the gaps honestly", text: "Present each source separately with its definition, rather than adding citations, impressions and sessions into one total." },
      ],
    },
    {
      type: "p",
      text: "Our [SEO service](/services/seo) includes setting up this reporting. When you tag your own campaigns, the [UTM builder](/tools/utm-builder) keeps parameters consistent so they do not collide with platform-added ones such as `googsrc`.",
    },

    { type: "h2", text: "What is still uncertain" },
    {
      type: "ul",
      items: [
        "Google says query groups are rolling out gradually, and early click data reportedly looked inconsistent across sites in the first days.",
        "Google lists only AI Overviews and AI Mode in the report today and says it expects to update that list over time.",
        "GA4's help page names example assistants but does not publish the full referrer list, so smaller answer engines may still land in Referral.",
      ],
    },
  ],
  faqs: [
    {
      question: "Why does GA4 show little AI traffic when Search Console shows AI clicks?",
      answer:
        "GA4 puts clicks from AI Overviews and AI Mode in Organic Search. Its AI Assistant channel only covers referrals from assistants such as ChatGPT, Gemini and Copilot.",
    },
    {
      question: "Does Bing report clicks from Copilot answers?",
      answer:
        "Microsoft's February and June 2026 announcements describe citations, cited pages, grounding queries and citation share. Neither mentions click metrics.",
    },
  ],
  sources: [
    { title: "Introducing Search Generative AI performance reports in Search Console", publisher: "Google Search Central", url: "https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports", date: "2026-06-03", kind: "primary" },
    { title: "Deeper insights into your Search generative AI and property group performance in Search Console", publisher: "Google Search Central", url: "https://developers.google.com/search/blog/2026/12/search-generative-ai-insights", date: "2026-12-01", kind: "primary" },
    { title: "Build your audience and measure performance with new Search updates", publisher: "Google", url: "https://blog.google/products-and-platforms/products/search/discovery-updates-insights", date: "2026-12-01", kind: "primary" },
    { title: "Generative AI performance report (Search)", publisher: "Google Search Console Help", url: "https://support.google.com/webmasters/answer/16984139?hl=en", kind: "primary" },
    { title: "Identify Google Search traffic", publisher: "Google for Developers", url: "https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic", kind: "primary" },
    { title: "Default channel group", publisher: "Google Analytics Help", url: "https://support.google.com/analytics/answer/9756891?hl=en", kind: "primary" },
    { title: "Introducing AI Performance in Bing Webmaster Tools Public Preview", publisher: "Microsoft Bing", url: "https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview", date: "2026-02-10", kind: "primary" },
    { title: "New AI Visibility Insights in Bing Webmaster Tools: Intents, Topics, Citation Share, Compare", publisher: "Microsoft Bing", url: "https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare", date: "2026-06-16", kind: "primary" },
    { title: "Overview of OpenAI crawlers", publisher: "OpenAI", url: "https://developers.openai.com/api/docs/bots", kind: "primary" },
    { title: "Google Search Console generative AI click, query and impression share data", publisher: "Search Engine Roundtable", url: "https://seroundtable.com/google-search-console-generative-ai-data-42650.html", date: "2026-12-01", kind: "secondary" },
  ],
  relatedPulse: ["ai-search-updates", "ai-crawler-controls-search-console-cloudflare"],
  relatedBlog: ["measuring-ai-search-visibility", "seo-reporting-and-measurement"],
  services: ["seo"],
  tools: ["utm-builder"],
};
