import type { Article } from "../types";

export const article: Article = {
  slug: "ai-search-visibility",
  title: "How to Improve Website Visibility in AI Search",
  metaTitle: "How to Improve Your Visibility in AI Search",
  metaDescription:
    "A practical playbook for getting cited in ChatGPT, Perplexity, Copilot and Google AI Overviews: crawler access, citable pages, brand mentions and freshness.",
  excerpt:
    "A tactical playbook for getting your business cited and named by ChatGPT, Perplexity, Copilot, Gemini and Google's AI Overviews — from crawler access to third-party presence.",
  category: "AI Search",
  primaryKeyword: "ai search visibility",
  relatedKeywords: [
    "how to get my website cited by chatgpt",
    "how to appear in perplexity answers",
    "how to show up in ai overviews",
    "get your brand mentioned by ai assistants",
    "improve visibility in copilot answers",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Visibility in AI search has two forms — citations (linked sources) and mentions (your name in the answer) — and they respond to different work.",
    "Each AI search platform has its own crawler and controls; blocking the wrong one quietly removes you from that platform's answers.",
    "Third-party presence — reviews, press coverage, directories, community discussion and video — correlates strongly with AI visibility, but manufactured mentions do not help.",
    "Fresh, consistent facts about your business across every channel reduce the chance of being omitted or misdescribed.",
  ],
  intro: [
    "When a prospect asks an AI assistant “which agencies are good at X?” or “what is the best tool for Y?”, the answer names a few businesses and links to a few pages. Everyone else is invisible for that moment, however well their website ranks.",
    "This playbook covers what a business can actually do to improve its odds across ChatGPT search, Perplexity, Microsoft Copilot, Gemini and Google's AI Overviews and AI Mode. It focuses on access, presence and strategy; for line-by-line writing technique see our companion guide on [content AI search systems can understand](/blog/content-for-ai-search-systems).",
  ],
  body: [
    { type: "h2", text: "How AI assistants decide which businesses to name" },
    {
      type: "p",
      text: "AI search tools combine two kinds of knowledge. The first is what the model absorbed in training, which shapes which brands it already associates with a category. The second is what it retrieves live: most assistants now run web searches, read a handful of pages and cite them. Microsoft calls the searches its systems run for this purpose “grounding queries”, and Google uses the same word, grounding, for looking up fresh information from its index.",
    },
    {
      type: "p",
      text: "That gives you two levers. Retrieval decides whether your pages are among the sources an answer is built from — that produces **citations**. The wider web's description of you, repeated across many independent sites, shapes whether the model names you at all — that produces **mentions**. A strong programme works on both.",
    },
    {
      type: "answer",
      question: "How do I get my business mentioned by ChatGPT?",
      text: "Make sure ChatGPT's search crawler, OAI-SearchBot, can reach your site, then publish clear, specific pages that answer the questions buyers ask about your category. Alongside that, earn genuine coverage on sites the model is likely to read — reviews, industry publications, directories and community discussions. There is no way to buy or guarantee a mention.",
    },

    { type: "h2", text: "Open the door to each platform's crawler" },
    {
      type: "p",
      text: "AI platforms separate crawling for search from crawling for model training, and they document the difference. Getting this wrong is the most common self-inflicted reason for AI invisibility, often caused by a blanket “block AI bots” rule added by a security plugin or CDN.",
    },
    {
      type: "table",
      caption: "Search-related crawlers and controls by platform (per each company's documentation)",
      head: ["Platform", "What enables appearing in answers", "Separate training control", "Note"],
      rows: [
        ["ChatGPT search", "Allow `OAI-SearchBot`", "`GPTBot`", "OpenAI says the two settings are independent"],
        ["Perplexity", "Allow `PerplexityBot`", "None listed; Perplexity says PerplexityBot is not used for foundation model training", "`Perplexity-User` fetches pages on a user's request"],
        ["Google AI Overviews and AI Mode", "Indexed by Googlebot, snippet-eligible, and included via the Search Console control", "`Google-Extended`", "Google-Extended does not affect Search inclusion"],
        ["Copilot and Bing AI summaries", "Crawlable and indexed by Bing", "Robots.txt preferences", "Microsoft says Bing respects robots.txt"],
      ],
    },
    {
      type: "p",
      text: "Two details catch teams out. OpenAI's [ChatGPT search help page](https://help.openai.com/en/articles/9237897-chatgpt-search) asks site owners to confirm their host or CDN allows traffic from OpenAI's published crawler IP addresses — a robots.txt allow rule does nothing if a firewall drops the request. And OpenAI's [crawler documentation](https://developers.openai.com/api/docs/bots) notes that robots.txt changes can take about 24 hours to take effect. Test your file with our [robots.txt validator](/tools/robots-txt-validator), and see our [AI search readiness checklist](/blog/preparing-website-for-ai-search) for the full set of user agents.",
    },

    { type: "h2", text: "Give AI systems pages worth citing" },
    {
      type: "p",
      text: "Once you can be retrieved, the question is whether your page is the most useful source for a given sub-question. Google's [guide to its generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) asks for “non-commodity” content — expert or experienced takes that go beyond common knowledge — and warns that generic listicles add little.",
    },
    {
      type: "ul",
      items: [
        "**Publish the facts buyers compare**: pricing ranges, service areas, delivery times, integrations, minimum contract terms. Assistants cannot cite what you never state.",
        "**Write honest comparison and “best for” pages** that explain who you are *not* right for. Balanced pages are more quotable than sales copy.",
        "**Add evidence**: the [GEO research paper](https://arxiv.org/abs/2311.09735) found that adding statistics, quotations and cited sources increased how much of an AI answer drew on a page in its experiments.",
        "**Cover the sub-questions**: AI Mode splits a question into subtopics and searches each, so a page that answers the follow-up questions has more ways in.",
      ],
    },

    { type: "h2", text: "Build presence beyond your own website" },
    {
      type: "p",
      text: "This is where AI visibility differs most from classic SEO work. Models form their view of a category from many sources, and the evidence points to breadth of genuine coverage. [Ahrefs' study of 75,000 brands](https://ahrefs.com/blog/ai-overview-brand-correlation/) found branded web mentions were the factor most strongly correlated with appearing in AI Overviews, ahead of backlink-based authority — while cautioning that correlation does not prove cause.",
    },
    {
      type: "p",
      text: "It also helps to know where answers draw from. [Pew Research Center's analysis](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) of Google searches in March 2025 found Wikipedia, YouTube and Reddit were the most frequently linked sites in AI summaries. That does not mean every business needs a Reddit strategy, but it does show that community and video platforms feed these answers.",
    },
    {
      type: "steps",
      title: "Where to earn genuine third-party presence",
      items: [
        { title: "Review platforms", text: "Steady, authentic reviews on the platforms your industry uses, with responses that restate what you do." },
        { title: "Industry publications", text: "Expert commentary, original data and guest pieces in the outlets your buyers read." },
        { title: "Directories and profiles", text: "Accurate, consistent listings on Google Business Profile, Bing Places, Merchant Center and sector directories." },
        { title: "Video", text: "Explainers and demos on YouTube that name your brand and the problems you solve." },
        { title: "Communities", text: "Helpful, disclosed participation where your buyers already ask for recommendations." },
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Manufactured mentions backfire",
      text: "Google lists seeking inauthentic mentions among the things you do not need to do, noting that its spam systems are designed to block spam. Paid placements disguised as editorial, fake reviews and self-promotional forum posts risk your reputation with buyers and the platforms alike.",
    },

    { type: "h2", text: "Keep facts fresh and consistent everywhere" },
    {
      type: "p",
      text: "AI answers are only as current as the sources they retrieve. Google's guidance asks site owners to keep important information accurate and up to date, and Microsoft's [AI Performance announcement](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) recommends IndexNow to keep content fresh across search and AI experiences, along with describing the same entities consistently across text, images and video.",
    },
    {
      type: "p",
      text: "In practice, audit the core facts — name, services, locations, prices, founding date, leadership — across your site, social profiles and listings at least quarterly. Contradictions give a model reasons to hedge or pick a competitor's clearer story. Our guide to [entity SEO and topical authority](/blog/entity-seo-topical-authority) explains how consistent brand facts connect to how search systems understand you.",
    },

    { type: "h2", text: "A 90-day plan for AI search visibility" },
    {
      type: "table",
      caption: "An example sequence for a small or mid-sized business",
      head: ["Weeks", "Focus", "Output"],
      rows: [
        ["1–2", "Access and baseline", "Robots.txt and CDN rules checked for AI search crawlers; 30 test prompts recorded with current answers"],
        ["3–6", "Pages worth citing", "Pricing, comparison and FAQ-style pages rewritten with specific facts and sources"],
        ["5–10", "Third-party presence", "Listings corrected; review requests running; two or three pieces of expert commentary pitched"],
        ["8–12", "Freshness and consistency", "Core facts aligned everywhere; update routine agreed; IndexNow or sitemap pings in place"],
        ["12", "Review", "Test prompts re-run; Search Console and Bing AI reports compared with baseline"],
      ],
    },
    {
      type: "p",
      text: "Judge progress across many prompts over weeks, not by one screenshot. Answers vary between sessions and users, so our guide to [measuring AI search visibility](/blog/measuring-ai-search-visibility) explains how to sample prompts and read the platform reports without over-reacting to noise.",
    },
  ],
  faqs: [
    {
      question: "How long does it take to appear in AI search answers?",
      answer:
        "Technical fixes can register quickly — OpenAI says robots.txt changes take about 24 hours to apply. Building the third-party presence that shapes mentions usually takes months, because it depends on reviews, coverage and discussion accumulating across the web.",
    },
    {
      question: "Should I block GPTBot to protect my content?",
      answer:
        "That is a business decision about model training, and it is separate from search visibility. OpenAI documents GPTBot and OAI-SearchBot as independent, so you can disallow GPTBot while still allowing OAI-SearchBot to keep appearing in ChatGPT search answers.",
    },
    {
      question: "Do backlinks still matter for AI visibility?",
      answer:
        "They still matter for ranking in the search indexes AI tools retrieve from. Correlation research suggests brand mentions across the web relate more strongly to AI Overview visibility than link-based authority scores, so treat links and mentions as complementary rather than competing goals.",
    },
  ],
  conclusion: [
    "Improving AI search visibility is less about tricks and more about removing reasons to leave you out: blocked crawlers, vague pages, thin third-party presence and contradictory facts. Fix those systematically and you give every platform more chances to cite and name you.",
    "Our [SEO team](/services/seo) runs this playbook alongside classic search work, and our [AI automation team](/services/ai-automation) can set up prompt tracking and reporting so you see progress without manual checking. [Contact us](/contact) to start with a baseline of how AI assistants describe your business today.",
  ],
  sources: [
    { title: "Overview of OpenAI Crawlers", publisher: "OpenAI", url: "https://developers.openai.com/api/docs/bots" },
    { title: "ChatGPT search", publisher: "OpenAI Help Center", url: "https://help.openai.com/en/articles/9237897-chatgpt-search" },
    { title: "Perplexity Crawlers", publisher: "Perplexity", url: "https://docs.perplexity.ai/guides/bots" },
    { title: "Google's Guide to Optimizing for Generative AI Features on Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
    { title: "Control how your content is used for generative AI at Google", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/gen-ai-controls" },
    { title: "AI in Search: Going beyond information to intelligence", publisher: "Google (The Keyword)", url: "https://blog.google/products/search/google-search-ai-mode-update/", date: "2025-05-20" },
    { title: "Introducing AI Performance in Bing Webmaster Tools Public Preview", publisher: "Microsoft Bing Webmaster Blog", url: "https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview", date: "2026-02-10" },
    { title: "An Analysis of AI Overview Brand Visibility Factors (75K Brands Studied)", publisher: "Ahrefs", url: "https://ahrefs.com/blog/ai-overview-brand-correlation/", date: "2025-05-26" },
    { title: "Google users are less likely to click on links when an AI summary appears in the results", publisher: "Pew Research Center", url: "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/", date: "2025-07-22" },
    { title: "GEO: Generative Engine Optimization", publisher: "arXiv (Aggarwal et al.), KDD 2024", url: "https://arxiv.org/abs/2311.09735", date: "2024-06-28" },
  ],
  related: ["preparing-website-for-ai-search", "content-for-ai-search-systems", "measuring-ai-search-visibility", "entity-seo-topical-authority"],
  services: ["seo", "ai-automation"],
  tools: ["robots-txt-validator"],
};
