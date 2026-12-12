import type { Article } from "../types";

export const article: Article = {
  slug: "google-ai-overviews-content-discovery",
  title: "How Google AI Overviews Discover Website Content",
  metaTitle: "How Google AI Overviews Find and Cite Content",
  metaDescription:
    "What Google officially says about AI Overviews and AI Mode: eligibility, query fan-out, preview controls, Google-Extended and the new Search Console reports.",
  excerpt:
    "How Google's AI Overviews and AI Mode find the pages they link to, what makes a page eligible, which controls actually affect them, and how to see the results in Search Console.",
  category: "AI Search",
  primaryKeyword: "google ai overviews",
  relatedKeywords: [
    "how does google choose sources for ai overviews",
    "how to get featured in ai overviews",
    "does google-extended affect ai overviews",
    "opt out of ai overviews search console",
    "ai mode query fan-out",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "AI Overviews and AI Mode ground their answers in pages retrieved from Google's Search index by its core ranking systems.",
    "To be shown, a page must be indexed and eligible for a snippet, and the site must be included in the Search generative AI control in Search Console — included is the default.",
    "Google-Extended governs certain other AI products and training; it does not remove you from AI Overviews or affect Search ranking.",
    "Search Console's Generative AI performance report now shows clicks, impressions and CTR for links to your site in AI Overviews and AI Mode.",
  ],
  intro: [
    "Google's AI Overviews sit above many results pages, and AI Mode offers a full conversational search experience. Google said in June 2026 that AI Overviews had over 2.5 billion monthly active users and AI Mode over one billion monthly users. For most websites, these are now among the most visible places their content can appear — or fail to.",
    "Much of the advice about them is guesswork. This article sticks to what Google has documented: how these features find pages, what eligibility actually requires, which controls do what, and how to measure the outcome. Where we add our own recommendations, we say so.",
  ],
  body: [
    { type: "h2", text: "How AI Overviews and AI Mode find pages" },
    {
      type: "p",
      text: "Google's [guide to optimising for its generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) explains that both features use retrieval-augmented generation, which Google also calls grounding. Rather than answering only from what the model learned in training, the system uses Google's core Search ranking systems to retrieve relevant, up-to-date pages from the Search index, then generates a response with prominent links to pages that support it.",
    },
    {
      type: "flow",
      title: "From query to linked answer",
      items: ["Searcher's question", "Fan-out into related queries", "Core ranking systems retrieve pages", "Model drafts the response", "Supporting links displayed"],
    },
    {
      type: "answer",
      question: "How does Google choose which websites appear in AI Overviews?",
      text: "Google retrieves pages from its Search index using the same core ranking systems as ordinary results, often across several related queries at once, and links to pages that support the generated answer. A page must be indexed and eligible for a snippet, and its site must not be excluded in Search Console. Google says meeting these requirements does not guarantee being shown.",
    },
    {
      type: "p",
      text: "The practical consequence is that discovery for AI Overviews is not a separate pipeline. There is no AI-specific sitemap, submission form or markup. If Googlebot cannot crawl a page, or Google chooses not to index it, the page cannot ground an AI response.",
    },

    { type: "h2", text: "Eligibility: what Google actually requires" },
    {
      type: "p",
      text: "Google's current documentation lists three conditions. The page must be indexed; it must be eligible to be shown in Search with a snippet, meeting Google's technical requirements; and the site must be included in Search generative AI features in Search Console. Google adds that meeting these conditions does not guarantee crawling, indexing or serving.",
    },
    {
      type: "p",
      text: "The third condition is new. In June 2026 Google [announced a Search Console toggle](https://blog.google/products-and-platforms/products/search/new-opportunities-control-and-insights-for-website-owners/) letting site owners decide whether their content appears in and grounds AI Overviews, AI Mode and AI Overviews in Discover, and an update to the post says the control reached all websites worldwide as of 31 August 2026. According to the [Search Console help page](https://support.google.com/webmasters/answer/16908024), inclusion is the default for every property — so a site that has never touched the setting is eligible.",
    },
    {
      type: "callout",
      tone: "note",
      title: "What Google says you do not need",
      text: "Google's guide states that you do not need new machine-readable files, AI text files such as llms.txt, special markup or Markdown versions of pages to appear in Google Search, that there is no requirement to break content into tiny pieces, and that structured data is not required for its generative AI features.",
    },

    { type: "h2", text: "Query fan-out and what it means for your content" },
    {
      type: "p",
      text: "When Google introduced AI Mode, it described its [query fan-out technique](https://blog.google/products/search/google-search-ai-mode-update/) as breaking a question into subtopics and issuing a multitude of queries simultaneously. Google's documentation gives the example of a search for how to fix a lawn full of weeds generating a related query about the best herbicides for lawns.",
    },
    { type: "h3", text: "A worked example" },
    {
      type: "p",
      text: "Consider a hypothetical search: “is a heat pump worth it for an old house in the UK?” Fan-out might produce related queries about heat pump efficiency in poorly insulated homes, installation costs, available grants and radiator upgrades. An installer's page that clearly covers insulation requirements could be retrieved for that sub-question and linked in the overview, even if it would never rank for the original phrasing.",
    },
    {
      type: "p",
      text: "Our recommendation is to make sure your key pages answer the natural follow-up questions a buyer would ask, within the same page where that reads well. Google is equally clear about the limit: creating content for every possible query variation to manipulate rankings may breach its scaled content abuse spam policy. Cover sub-questions for readers, not as a page-generation exercise. Our guide to [keyword research and search intent](/blog/keyword-research-search-intent) explains how to find those questions.",
    },

    { type: "h2", text: "Controls: which lever does what" },
    {
      type: "p",
      text: "Google offers several controls, and they are frequently confused. Its page on [controlling how content is used for generative AI](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) sets out their scope; the table below summarises it.",
    },
    {
      type: "table",
      caption: "Google's controls and their effect on AI Overviews and AI Mode",
      head: ["Control", "Effect on AI Overviews / AI Mode", "Effect on ordinary Search"],
      rows: [
        ["Search generative AI control (Search Console)", "Excluding removes your links and content from these features", "Not used as a ranking or inclusion signal elsewhere"],
        ["`nosnippet` / `max-snippet` robots rules", "Limits or prevents use as a direct input and in previews", "Limits or removes the text snippet"],
        ["`data-nosnippet` attribute", "Excludes the marked passage from snippets and grounding", "Excludes that passage from snippets"],
        ["`noindex`", "Page cannot appear", "Page removed from results"],
        ["`Google-Extended` in robots.txt", "None — it does not control these features", "None — not a ranking signal, no effect on inclusion"],
      ],
    },
    {
      type: "p",
      text: "Per Google's [robots meta tag specification](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag), `data-nosnippet` can be applied to `span`, `div` and `section` elements, which makes it the most precise tool: you can keep a page fully eligible while withholding a specific passage, such as a member-only figure. Validate any robots.txt edits with our [robots.txt validator](/tools/robots-txt-validator) before deploying them.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Opting out has a cost",
      text: "Google states that sites which opt out through the Search Console control will not receive traffic or impressions from its generative AI features. The control also does not affect model training; for that, Google points to Google-Extended. Decide which outcome you actually want before changing either.",
    },

    { type: "h2", text: "Reporting in Search Console and analytics" },
    {
      type: "p",
      text: "Measurement has improved markedly. The [Generative AI performance report](https://support.google.com/webmasters/answer/16984139) in Search Console shows clicks, impressions and click-through rate for links to your site in AI Overviews and AI Mode, broken down by page, country, date and device, with filters separating typed searches from multimodal ones such as Google Lens. Google counts an impression each time a link to your site is shown to a user in a generative AI feature. The report excludes the Gemini app and Search Labs experiments, and it may not appear for properties with too few AI impressions.",
    },
    {
      type: "p",
      text: "In analytics, Google's documentation on [identifying Search traffic](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic) says that when users in the United Kingdom click an organic link in these features, Google appends `googsrc=ai-uk` to the landing URL. A segment on that parameter isolates part of this traffic; Google notes it represents only a portion, and outside the UK the visits arrive with ordinary Google referrers. Our guide to [SEO reporting and measurement](/blog/seo-reporting-and-measurement) covers fitting these figures into a wider report.",
    },

    { type: "h2", text: "A discovery checklist for AI Overviews" },
    {
      type: "ol",
      items: [
        "Confirm priority pages are indexed using URL Inspection, and that the Google-selected canonical matches yours.",
        "Check no `nosnippet`, restrictive `max-snippet` or stray `data-nosnippet` is suppressing content you want used.",
        "Open the Search generative AI control in Search Console and confirm the property — and any parent property it inherits from — is set to include.",
        "Make sure the main content and links are present in the rendered HTML, following Google's JavaScript SEO guidance.",
        "Review each priority page for the follow-up questions a buyer would ask, and answer them where it helps the reader.",
        "Set up the Generative AI performance report and, for UK audiences, a `googsrc=ai-uk` analytics segment.",
      ],
    },
    {
      type: "p",
      text: "If several of these fail, the underlying issue is usually technical rather than editorial; our [technical SEO audit framework](/blog/technical-seo-audit-framework) walks through finding the cause.",
    },
  ],
  faqs: [
    {
      question: "Do I need special schema markup for AI Overviews?",
      answer:
        "No. Google states that structured data is not required for its generative AI features and that there is no special schema.org markup to add. Structured data remains useful for rich result eligibility, and it should always match content visible on the page.",
    },
    {
      question: "Does blocking Google-Extended remove my site from AI Overviews?",
      answer:
        "No. Google documents that Google-Extended affects training and grounding for certain other Google generative AI products, is not a ranking signal, and does not affect inclusion in Search. To leave AI Overviews and AI Mode, Google provides the Search generative AI control in Search Console.",
    },
    {
      question: "How quickly does the Search Console AI control take effect?",
      answer:
        "Google's help page says changes generally take a few days, with content typically excluded within one to two days after the control goes live, although caching and propagation can make some content take longer.",
    },
    {
      question: "Can I see AI Overview traffic in Google Analytics?",
      answer:
        "Partly. The Generative AI performance report in Search Console is the main source. In analytics, Google adds a googsrc=ai-uk parameter to organic AI feature clicks from UK users, which you can segment; elsewhere, those visits look like normal Google organic traffic.",
    },
  ],
  conclusion: [
    "AI Overviews and AI Mode do not discover content through a hidden side door. They retrieve from the same index, through the same ranking systems, with a small set of documented controls on top. Get pages indexed and snippet-eligible, keep the Search Console control set the way you intend, and use the new report to see what is working.",
    "If your important pages are not being indexed or cited, our [SEO team](/services/seo) can diagnose why, and our [web development team](/services/website-development) can fix rendering and template issues at source.",
  ],
  sources: [
    { title: "Google's Guide to Optimizing for Generative AI Features on Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
    { title: "Control how your content is used for generative AI at Google", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/gen-ai-controls" },
    { title: "Search generative AI control", publisher: "Google Search Console Help", url: "https://support.google.com/webmasters/answer/16908024" },
    { title: "Generative AI performance report (Search)", publisher: "Google Search Console Help", url: "https://support.google.com/webmasters/answer/16984139" },
    { title: "New opportunities, control and insights for website owners", publisher: "Google (The Keyword)", url: "https://blog.google/products-and-platforms/products/search/new-opportunities-control-and-insights-for-website-owners/", date: "2026-06-03" },
    { title: "AI in Search: Going beyond information to intelligence", publisher: "Google (The Keyword)", url: "https://blog.google/products/search/google-search-ai-mode-update/", date: "2025-05-20" },
    { title: "Robots Meta Tags Specifications", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag" },
    { title: "Identify Google Search Traffic in Analytics and Logs", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic" },
    { title: "Google's common crawlers", publisher: "Google Crawling Infrastructure", url: "https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers" },
  ],
  related: ["generative-engine-optimisation-guide", "technical-seo-audit-framework", "seo-reporting-and-measurement", "structured-data-guide"],
  services: ["seo", "website-development"],
  tools: ["robots-txt-validator", "seo-meta-preview"],
};
