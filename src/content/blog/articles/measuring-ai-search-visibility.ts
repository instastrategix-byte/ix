import type { Article } from "../types";

export const article: Article = {
  slug: "measuring-ai-search-visibility",
  title: "How to Measure AI Search Visibility",
  metaTitle: "How to Measure AI Search Visibility (and Its Limits)",
  metaDescription:
    "Measure AI search visibility with GA4's AI Assistant channel, Search Console's generative AI report, Bing citation data and disciplined prompt sampling.",
  excerpt:
    "AI answers are now measurable in parts: referral traffic, first-party impression and citation reports, and sampled prompts. Here is how to combine them into one honest scorecard.",
  category: "AI Search",
  primaryKeyword: "measure ai search visibility",
  relatedKeywords: [
    "how to track chatgpt traffic in ga4",
    "search console ai overviews report",
    "ai share of voice",
    "how to track brand mentions in ai answers",
    "bing webmaster tools ai performance",
    "prompt tracking for llm visibility",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "No single tool shows your full AI search visibility; combine referral analytics, platform reports and sampled prompts, and label each by how reliable it is.",
    "GA4 now has an AI Assistant channel for visits from tools such as ChatGPT and Gemini, but it excludes Google's AI Overviews and AI Mode, which count as Organic Search.",
    "Google Search Console and Bing Webmaster Tools both report how often your pages appear in their AI features — first-party data that should anchor any report.",
    "AI answers vary from run to run, so track how often you appear across many samples rather than a single “ranking position”.",
  ],
  intro: [
    "A year ago, most attempts to measure AI search visibility involved typing a few prompts into ChatGPT and screenshotting the result. That is no longer good enough, and it is no longer necessary. Analytics platforms now classify AI referrals, Google and Microsoft report AI impressions and citations directly, and research has clarified how much noise there is in manual prompt checks.",
    "The picture is still incomplete. Different platforms expose different data, none show everything, and some of the most commercially important effects — a buyer who reads an AI answer, remembers your name and searches for you a week later — leave no clean trail. This article sets out the measurement methods that exist, what each can and cannot tell you, and how to combine them into a scorecard you can defend in a board meeting.",
  ],
  body: [
    { type: "h2", text: "What “AI search visibility” covers" },
    {
      type: "p",
      text: "Visibility in AI search is not one number. It breaks into at least four distinct outcomes, and they need different instruments.",
    },
    {
      type: "table",
      caption: "Four layers of AI search visibility",
      head: ["Layer", "Question it answers", "Main data source"],
      rows: [
        ["Presence", "Are our pages shown or cited in AI answers?", "Search Console generative AI report, Bing AI Performance"],
        ["Traffic", "Do people click through from AI answers?", "GA4 and server logs"],
        ["Mention", "Is our brand named, even without a link?", "Prompt sampling, brand monitoring"],
        ["Outcome", "Do those visits and mentions produce leads or sales?", "GA4 conversions, CRM attribution, self-reported source"],
      ],
    },
    {
      type: "answer",
      question: "How do I measure my brand's visibility in AI search?",
      text: "Combine three sources. Use Google Search Console's generative AI report and Bing Webmaster Tools' AI Performance report for first-party impressions and citations. Use GA4's AI Assistant channel for click-through traffic from tools like ChatGPT. Then sample a fixed set of buyer prompts repeatedly to estimate how often your brand is mentioned, and track trends rather than single results.",
    },

    { type: "h2", text: "Referral traffic in GA4" },
    {
      type: "p",
      text: "Google Analytics' [default channel group](https://support.google.com/analytics/answer/9756891) now includes an **AI Assistant** channel, described as the channel by which users arrive from sources like ChatGPT, Gemini, Deepseek, Copilot or Grok. Sessions are assigned to it when the medium is `ai-assistant` or the referrer matches Google's list of recognised assistants. Crucially, the definition excludes Google's AI Overviews and AI Mode: clicks from those land in Organic Search.",
    },
    {
      type: "ul",
      items: [
        "**Check the channel first.** Open Traffic acquisition, select the AI Assistant channel and review session source to see which assistants are sending visits.",
        "**Look for leakage.** Filter the Referral channel for hostnames such as `chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com` and `claude.ai`. Anything still appearing there is AI traffic the default rules missed.",
        "**Create a custom channel group if needed.** A copy of the default group with an AI rule placed above Referral keeps reporting consistent while you verify the default behaviour.",
        "**Report engagement and conversions, not just sessions.** Google's own guidance has argued that visits from AI features can be more engaged, so judge the channel on outcomes.",
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Referral data undercounts",
      text: "Whenever an app or browser does not pass a referrer, the visit lands in Direct and no channel rule can recover it. Tag every link you control in email, social and partner placements with our [UTM builder](/tools/utm-builder), so that the Direct traffic left over is smaller and any unexplained growth in it is easier to investigate.",
    },

    { type: "h2", text: "First-party platform reports" },
    { type: "h3", text: "Google Search Console" },
    {
      type: "p",
      text: "In June 2026 Google [introduced](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) Search generative AI performance reports, and its help page says they reached all properties worldwide by 31 August 2026. The [Search report](https://support.google.com/webmasters/answer/16984139) shows clicks, impressions and CTR for AI Overviews and AI Mode, broken down by page, country, device and date. An impression is counted when a link to your site is shown in a generative AI feature. The help page lists no query dimension, and AI Overviews and AI Mode are covered by the same report rather than offered as separate views.",
    },
    {
      type: "p",
      text: "Google's [AI features documentation](https://developers.google.com/search/docs/appearance/ai-features) also describes an Insights view with query groups and an impression share metric — how often AI responses for a query group included a link to your site. If impression share is low on a core commercial topic, that is a prioritised content brief.",
    },
    { type: "h3", text: "Bing Webmaster Tools" },
    {
      type: "p",
      text: "Microsoft's [AI Performance report](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview), in public preview since February 2026, counts citations across Copilot, AI summaries in Bing and select partners. It shows total citations, average cited pages, page-level citation counts and grounding queries — a sample of the phrases the AI used to retrieve your content. A [June 2026 update](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare) added intent and topic grouping and citation share, the percentage of citations for a grounding query attributed to your site. Microsoft describes citation share as observational, not a ranking.",
    },
    {
      type: "p",
      text: "No equivalent first-party report from OpenAI, Anthropic or Perplexity was available at the time of writing, so visibility in those assistants has to be inferred from traffic and sampling.",
    },

    { type: "h2", text: "Prompt sampling done properly" },
    {
      type: "p",
      text: "Prompt sampling means running a fixed set of realistic prompts through AI assistants and recording whether, and how, your brand appears. It is the only way to see unlinked mentions, but it is noisy. A study by SparkToro and Gumshoe.ai, [reported by Search Engine Journal](https://www.searchenginejournal.com/ai-recommendations-change-with-nearly-every-query-sparktoro/566242/), ran 2,961 prompts across ChatGPT, Claude and Google's AI results and found that ChatGPT and Google's AI returned the same list of brands less than 1% of the time. How often a brand appeared across many runs was far more stable than its position.",
    },
    {
      type: "steps",
      title: "A defensible sampling method",
      items: [
        { title: "Write 20–50 buyer prompts", text: "Base them on real sales questions — comparisons, “best for” queries, problem descriptions — not your brand name." },
        { title: "Fix the conditions", text: "Record the platform, model or mode, location and whether you were logged in. Change one variable at a time." },
        { title: "Repeat each prompt", text: "Run each several times per period; a single response tells you almost nothing." },
        { title: "Score appearance rate", text: "Record mentioned or not, cited with a link or not, and which competitors appeared, then calculate the percentage of runs." },
        { title: "Compare periods", text: "Report the trend over months, alongside the first-party data, rather than any single week." },
      ],
    },
    {
      type: "p",
      text: "Commercial trackers automate this at scale. Before buying one, ask how many runs sit behind each figure, which interfaces they query, and how they handle personalisation. Be wary of any tool that reports a precise “AI ranking position”.",
    },

    { type: "h2", text: "Share of voice and brand mentions" },
    {
      type: "p",
      text: "Share of voice turns sampled results into a competitive measure: across your prompt set, what percentage of brand mentions are yours versus each competitor's? Calculated consistently, it shows whether you are gaining or losing ground in the answers buyers see. It pairs naturally with Bing's citation share, which applies a similar idea to first-party data.",
    },
    {
      type: "p",
      text: "Outside AI interfaces, monitor the sources AI systems are likely to draw on: reviews, forums, trade press and comparison articles. A rise in branded search impressions in Search Console, or in self-reported “heard about you from ChatGPT” answers on enquiry forms, is often the clearest downstream sign that AI mentions are working.",
    },

    { type: "h2", text: "Building an honest AI visibility scorecard" },
    {
      type: "compare",
      title: "Reliability of each data source",
      left: {
        label: "Higher confidence",
        items: [
          "Search Console generative AI impressions and clicks",
          "Bing AI Performance citations",
          "GA4 AI Assistant sessions and conversions",
          "Branded search impression trend",
        ],
      },
      right: {
        label: "Directional only",
        items: [
          "Sampled mention rate and share of voice",
          "Third-party tracker visibility scores",
          "Referral traffic hidden in Direct",
          "Single screenshots of AI answers",
        ],
      },
    },
    {
      type: "p",
      text: "Present the scorecard monthly with both columns, clearly labelled. Tie it back to pipeline wherever possible: AI Assistant conversions in GA4, enquiries with a self-reported AI source, and revenue per channel using our [ROI and ROAS calculator](/tools/roi-roas-calculator). For a wider view of how this fits into SEO reporting, see our guide to [SEO performance measurement](/blog/seo-reporting-and-measurement). If the numbers show gaps, our playbook on [improving visibility in AI search](/blog/ai-search-visibility) covers what to change.",
    },
  ],
  faqs: [
    {
      question: "Does Google Analytics show traffic from AI Overviews?",
      answer:
        "Not separately. GA4's AI Assistant channel explicitly excludes AI Overviews and AI Mode, which are counted as Organic Search. Use Search Console's generative AI performance report to see clicks and impressions from those features.",
    },
    {
      question: "Can I see which prompts mention my brand in ChatGPT?",
      answer:
        "Not from OpenAI directly. There is no first-party report of the prompts behind mentions. You can estimate presence by sampling your own prompt set repeatedly or by using a third-party tracker, and treat the results as directional.",
    },
    {
      question: "How often should I sample AI prompts?",
      answer:
        "Monthly is enough for most businesses, with several runs per prompt each time. Answers vary so much between runs that weekly checks of single responses mostly measure noise.",
    },
    {
      question: "Why do I have AI impressions in Search Console but almost no clicks?",
      answer:
        "Being shown as a supporting link does not mean people click; many questions are satisfied by the answer itself. Review which pages appear, whether they lead naturally to a next step, and whether branded search or direct enquiries rise in step with impressions.",
    },
  ],
  conclusion: [
    "Measuring AI search visibility is now possible, but only as a composite. Anchor your reporting in the first-party data Google and Microsoft provide, use GA4 to follow the visits that do click through, and use disciplined sampling to see the mentions that do not — then be explicit about which numbers are solid and which are estimates.",
    "If you want this scorecard built and maintained for you, our [SEO team](/services/seo) sets up AI visibility reporting alongside classic search reporting, and our [AI automation team](/services/ai-automation) can automate the sampling and data collection.",
  ],
  sources: [
    { title: "Default channel group", publisher: "Google Analytics Help", url: "https://support.google.com/analytics/answer/9756891" },
    { title: "Introducing Search Generative AI performance reports in Search Console", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports", date: "2026-06-03" },
    { title: "Generative AI performance report (Search)", publisher: "Search Console Help", url: "https://support.google.com/webmasters/answer/16984139" },
    { title: "Optimizing for generative AI features on Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/ai-features" },
    { title: "Introducing AI Performance in Bing Webmaster Tools Public Preview", publisher: "Microsoft Bing Blogs", url: "https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview", date: "2026-02-10" },
    { title: "New AI Visibility Insights in Bing Webmaster Tools: Intents, Topics, Citation Share, Compare", publisher: "Microsoft Bing Blogs", url: "https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare", date: "2026-06-16" },
    { title: "AI Recommendations Change With Nearly Every Query: SparkToro", publisher: "Search Engine Journal", url: "https://www.searchenginejournal.com/ai-recommendations-change-with-nearly-every-query-sparktoro/566242/", date: "2026-01-30" },
    { title: "Top ways to ensure your content performs well in Google's AI experiences on Search", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search", date: "2025-05-21" },
  ],
  related: ["ai-search-visibility", "seo-reporting-and-measurement", "google-ai-overviews-content-discovery", "digital-marketing-metrics"],
  services: ["seo", "ai-automation"],
  tools: ["utm-builder", "roi-roas-calculator"],
};
