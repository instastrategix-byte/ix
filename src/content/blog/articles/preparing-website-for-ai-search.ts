import type { Article } from "../types";

export const article: Article = {
  slug: "preparing-website-for-ai-search",
  title: "Preparing Your Business Website for AI-Powered Search",
  metaTitle: "AI Search Readiness: A Technical Website Checklist",
  metaDescription:
    "A technical project plan for AI search: robots.txt rules for GPTBot, OAI-SearchBot, ClaudeBot and PerplexityBot, server rendering, llms.txt and analytics.",
  excerpt:
    "A practical, technical readiness plan: decide which AI crawlers to allow, make sure they can read your content, set up entity pages and measurement, and treat llms.txt for what it is.",
  category: "AI Search",
  primaryKeyword: "prepare website for ai search",
  relatedKeywords: [
    "should i block gptbot",
    "robots.txt for ai crawlers",
    "oai-searchbot vs gptbot",
    "does google use llms.txt",
    "do ai crawlers render javascript",
    "ai search readiness checklist",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Most AI companies run separate crawlers for model training and for search or user requests, so you can opt out of training without disappearing from AI answers.",
    "Google-Extended and Search Console's generative AI setting control different things; neither is needed to appear in AI Overviews, and blocking Google-Extended does not affect Search.",
    "Several major AI crawlers do not execute JavaScript, so content and links should be present in the server-rendered HTML.",
    "llms.txt is a community proposal, not a standard: Google Search ignores it, and log data suggests most files are never requested.",
  ],
  intro: [
    "Most advice about AI search focuses on content and brand reputation. Both matter, but neither helps if the systems behind AI answers cannot reach your pages, are blocked by a robots.txt rule nobody remembers writing, or receive an empty HTML shell because the content only appears after JavaScript runs.",
    "This article is the technical half of the job, written as a project plan a marketing lead and a developer can work through together. It covers the decisions to make about AI crawlers, the rendering and performance checks that determine what those crawlers see, the pages that define your business clearly, and the analytics needed to know whether any of it is working.",
  ],
  body: [
    { type: "h2", text: "Know which AI crawlers visit and why" },
    {
      type: "p",
      text: "The single most useful fact about AI crawlers is that most providers now run several, each for a different purpose. Blocking one does not block the others, and the distinction between training and search access is what lets you make a sensible decision.",
    },
    {
      type: "table",
      caption: "Main AI user agents and what each one does (per provider documentation)",
      head: ["User agent", "Provider", "Purpose", "Effect of disallowing"],
      rows: [
        ["GPTBot", "OpenAI", "Collects content that may be used to train foundation models", "Signals your content should not be used for training"],
        ["OAI-SearchBot", "OpenAI", "Surfaces sites in ChatGPT search", "Your site will not be shown in ChatGPT search answers, except as navigational links"],
        ["ChatGPT-User", "OpenAI", "Fetches pages when a user asks; not automatic crawling", "robots.txt rules may not apply"],
        ["ClaudeBot", "Anthropic", "Collects content that may be used for training", "Future content excluded from training"],
        ["Claude-SearchBot", "Anthropic", "Indexes content to improve search results", "May reduce visibility in Claude's search answers"],
        ["Claude-User", "Anthropic", "Fetches pages for individual user questions", "May reduce visibility in user-directed searches"],
        ["PerplexityBot", "Perplexity", "Surfaces and links websites in Perplexity results; not used for model training", "Perplexity recommends allowing it if you want to appear in its results"],
        ["Perplexity-User", "Perplexity", "Fetches pages for user actions", "Generally ignores robots.txt"],
        ["Google-Extended", "Google", "A control token, not a separate crawler, for Gemini training and grounding", "No effect on Google Search, including AI Overviews"],
      ],
    },
    {
      type: "p",
      text: "Sources for the table are each provider's own documentation: [OpenAI](https://developers.openai.com/api/docs/bots), [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [Perplexity](https://docs.perplexity.ai/guides/bots) and [Google](https://developers.google.com/search/docs/fundamentals/gen-ai-controls). Check them before changing rules, because user agents are added and renamed regularly.",
    },

    { type: "h2", text: "Make deliberate robots.txt decisions" },
    {
      type: "answer",
      question: "Should I block GPTBot and other AI crawlers?",
      text: "Decide separately for training and for search. If you want to appear in AI answers, allow the search crawlers such as OAI-SearchBot, Claude-SearchBot and PerplexityBot. Whether to allow training crawlers such as GPTBot and ClaudeBot is a business decision about your content's value; OpenAI explicitly supports allowing search while disallowing training.",
    },
    {
      type: "p",
      text: "For a typical service business that wants maximum discoverability, allowing everything is reasonable. A publisher or a company whose content is its product may prefer to block training while keeping search access. A configuration that does that for OpenAI is two groups: `User-agent: GPTBot` with `Disallow: /`, and `User-agent: OAI-SearchBot` with `Allow: /`. OpenAI notes that search systems can take around 24 hours to reflect a robots.txt change. Test any new file with our [robots.txt validator](/tools/robots-txt-validator) before deploying it.",
    },
    { type: "h3", text: "Google's separate controls" },
    {
      type: "p",
      text: "Google is a special case. Its [generative AI controls](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) page says Google-Extended limits how content is used to train and ground certain generative AI products such as the Gemini app, is not a Search ranking signal and does not affect inclusion in Search. Separately, Search Console has a [Search generative AI setting](https://support.google.com/webmasters/answer/16908024), rolled out to all sites by 31 August 2026, that can exclude your links and content from AI Overviews, AI Mode and Discover's AI features. The default is to include them; excluding means no traffic from those features. For how Google selects content for AI Overviews, see our guide to [how AI Overviews discover website content](/blog/google-ai-overviews-content-discovery).",
    },
    {
      type: "callout",
      tone: "note",
      title: "A shared training signal is coming",
      text: "In October 2026 Google [announced](https://developers.google.com/search/blog/2026/10/ai-training-control) it aims to support a shared robots.txt policy token for AI training preferences, based on IETF AIPREF work, in 2027. Its crawler documentation names the token `__usage_ai-training` and targets early 2027. Anthropic says it already honours a machine-readable no-training signal. Review your rules once providers confirm support.",
    },

    { type: "h2", text: "Make sure crawlers can read your content" },
    {
      type: "p",
      text: "Allowing a crawler is pointless if it receives nothing useful. Vercel's analysis [The rise of the AI crawler](https://vercel.com/blog/the-rise-of-the-ai-crawler) tested crawlers from OpenAI, Anthropic, Perplexity and others and found that none of the major AI crawlers it examined rendered JavaScript; Gemini, using Google's infrastructure, was the exception. Content that only appears after client-side rendering may simply not exist for those systems.",
    },
    {
      type: "ol",
      items: [
        "Fetch key pages with JavaScript disabled, or with `curl`, and confirm the main copy, headings, prices and internal links are in the raw HTML.",
        "Move critical content to server-side rendering or static generation; leave only non-essential widgets client-side.",
        "Check your CDN or firewall is not returning challenges or 403 errors to legitimate AI user agents you intend to allow.",
        "Fix 404s and redirect chains — the same Vercel analysis found that roughly a third of requests from ChatGPT's and Claude's crawlers hit 404 pages.",
        "Keep your XML sitemap accurate; validate it with the [sitemap validator](/tools/sitemap-validator).",
      ],
    },
    {
      type: "p",
      text: "Frameworks with server rendering built in make this straightforward; our comparison of [Next.js and traditional website development](/blog/nextjs-website-development) explains the options. Page speed matters for the same reason it always has: Google's guidance lists a good page experience with low latency among its recommendations for generative AI features.",
    },

    { type: "h2", text: "Treat llms.txt as optional" },
    {
      type: "p",
      text: "The [llms.txt proposal](https://llmstxt.org/), published by Jeremy Howard in September 2024, suggests a Markdown file at `/llms.txt` with a title, a short summary and lists of links to the most useful pages, plus Markdown versions of pages. It describes itself as a proposal open for community input, not a standard.",
    },
    {
      type: "p",
      text: "Evidence of use is thin. Google's [AI features documentation](https://developers.google.com/search/docs/appearance/ai-features) says you do not need AI text files to appear in Search and that LLMS.txt files neither help nor harm, because Search ignores them. An [Ahrefs study](https://ahrefs.com/blog/llmstxt-study/) of 137,210 domains found that 97% of published llms.txt files received no requests in May 2026, and that only about a fifth of fetches came from AI bots. If your CMS generates one at no cost, there is little harm; if it would take developer time from rendering or crawl fixes, those fixes come first.",
    },

    { type: "h2", text: "Publish clear entity and about pages" },
    {
      type: "p",
      text: "AI answers often describe businesses, not just pages. Give systems an unambiguous source: an About page stating who you are, what you offer, where you operate and who runs the company, with Organization markup and sameAs links to your official profiles. Service pages should each describe one service clearly, with pricing approach, locations served and proof. Our [schema generator](/tools/schema-generator) creates the markup, and our guide to [entity SEO](/blog/entity-seo-topical-authority) explains why consistency across the web matters.",
    },

    { type: "h2", text: "Set up measurement before you change anything" },
    {
      type: "steps",
      title: "Baseline in a week",
      items: [
        { title: "Search Console", text: "Record impressions and clicks in the generative AI performance report and note your generative AI setting." },
        { title: "Bing Webmaster Tools", text: "Verify the site and capture AI Performance citations and grounding queries." },
        { title: "GA4", text: "Check the AI Assistant channel and the Referral channel for AI hostnames; mark key events as conversions." },
        { title: "Server logs", text: "Count requests by AI user agent and status code so you can see whether allowed crawlers actually succeed." },
      ],
    },
    {
      type: "p",
      text: "With that baseline in place, every change in this plan can be checked against data. Our guide to [measuring AI search visibility](/blog/measuring-ai-search-visibility) covers the reporting side in detail.",
    },
  ],
  faqs: [
    {
      question: "Will blocking GPTBot remove my site from ChatGPT answers?",
      answer:
        "Not according to OpenAI. GPTBot relates to training; ChatGPT search uses OAI-SearchBot. OpenAI documents allowing OAI-SearchBot while disallowing GPTBot as a supported configuration.",
    },
    {
      question: "Does blocking Google-Extended remove me from AI Overviews?",
      answer:
        "No. Google states that Google-Extended does not affect inclusion in Search. To opt out of AI Overviews and AI Mode, Google provides the Search generative AI setting in Search Console, or snippet controls such as nosnippet.",
    },
    {
      question: "Do I need an llms.txt file?",
      answer:
        "It is not required. Google Search ignores it, none of the OpenAI, Anthropic or Perplexity crawler pages cited here mention it, and large-scale log data shows most files are never requested. Prioritise crawl access and server-rendered content.",
    },
    {
      question: "How do I know if AI crawlers can access my site?",
      answer:
        "Check server logs for requests from user agents such as OAI-SearchBot, PerplexityBot and Claude-SearchBot and look at the status codes returned. Many 403 or 5xx responses usually point to a firewall, bot-management rule or hosting limit.",
    },
  ],
  conclusion: [
    "AI search readiness is mostly good technical hygiene applied to a new set of visitors: decide which crawlers you want, make sure they receive real content, describe your business unambiguously and measure the result. None of it requires exotic files or guesswork, and all of it also benefits classic search.",
    "If you want this work scoped and implemented, our [web development team](/services/website-development) handles rendering, robots and performance, and our [SEO team](/services/seo) sets the crawler policy and measurement around your commercial goals.",
  ],
  sources: [
    { title: "Overview of OpenAI Crawlers", publisher: "OpenAI", url: "https://developers.openai.com/api/docs/bots" },
    { title: "Does Anthropic crawl data from the web, and how can site owners block the crawler?", publisher: "Anthropic", url: "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler" },
    { title: "Perplexity Crawlers", publisher: "Perplexity", url: "https://docs.perplexity.ai/guides/bots" },
    { title: "Control how your content is used for generative AI at Google", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/gen-ai-controls" },
    { title: "List of Google's common crawlers and user agents", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers" },
    { title: "Search generative AI control", publisher: "Search Console Help", url: "https://support.google.com/webmasters/answer/16908024" },
    { title: "Supporting a shared AI training control for websites", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2026/10/ai-training-control", date: "2026-10-30" },
    { title: "The rise of the AI crawler", publisher: "Vercel", url: "https://vercel.com/blog/the-rise-of-the-ai-crawler", date: "2024-12-17" },
    { title: "The /llms.txt file", publisher: "llmstxt.org", url: "https://llmstxt.org/", date: "2024-09-03" },
    { title: "We Analyzed 137K Sites: 97% of llms.txt Files Never Get Read", publisher: "Ahrefs", url: "https://ahrefs.com/blog/llmstxt-study/", date: "2026-06-15" },
    { title: "Optimizing for generative AI features on Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/ai-features" },
  ],
  related: ["google-ai-overviews-content-discovery", "ai-search-visibility", "measuring-ai-search-visibility", "technical-seo-audit-framework"],
  services: ["website-development", "seo"],
  tools: ["robots-txt-validator", "sitemap-validator", "schema-generator"],
};
