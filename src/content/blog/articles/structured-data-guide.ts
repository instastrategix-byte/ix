import type { Article } from "../types";

export const article: Article = {
  slug: "structured-data-guide",
  title: "Structured Data and Its Role in Search",
  metaTitle: "Structured Data Guide: Schema, Rich Results and AI",
  metaDescription:
    "What structured data is, why JSON-LD is preferred, which schema types still earn Google rich results, how to validate it, and what it cannot do for AI search.",
  excerpt:
    "Structured data helps search engines read your pages as facts rather than prose. Here is which markup still earns rich results, how to validate it, and where its influence on AI search stops.",
  category: "AI Search",
  primaryKeyword: "structured data for seo",
  relatedKeywords: [
    "what is schema markup",
    "json-ld vs microdata",
    "which schema types give rich results",
    "does structured data help ai overviews",
    "faq rich results removed",
    "how to test structured data",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Structured data is a standardised description of what a page is about; Google recommends JSON-LD because it is the easiest format to implement and maintain.",
    "Valid markup makes a page eligible for rich results but never guarantees them, and Google has steadily narrowed the list of supported features since 2023.",
    "Markup must describe content that visitors can actually see; mismatched or misleading markup can lose rich result eligibility through a manual action.",
    "Google states that structured data is not required to appear in AI Overviews or AI Mode, so treat it as a clarity layer rather than an AI ranking lever.",
  ],
  intro: [
    "Search engines are good at reading prose, but prose is ambiguous. A page that says “£49, in stock, 4.6 stars from 212 reviews” is obvious to a person and only probable to a machine. Structured data removes the guesswork by stating those facts in a fixed vocabulary that software can parse without interpretation.",
    "That is useful, but it is also widely oversold. Structured data does not boost rankings on its own, several of the rich results it once unlocked have been withdrawn, and the claim that schema is the secret to appearing in AI answers is not supported by what the platforms themselves publish. This guide sets out what structured data is, which types still matter, how to implement and test it, and where its influence genuinely ends.",
  ],
  body: [
    { type: "h2", text: "What structured data actually is" },
    {
      type: "p",
      text: "Google's [introduction to structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) defines it as a standardised format for providing information about a page and classifying its content. In practice that means describing the page's main thing — an organisation, a product, an article, an event — using types and properties from the shared [schema.org](https://schema.org/) vocabulary.",
    },
    {
      type: "answer",
      question: "What is structured data in SEO?",
      text: "Structured data is code added to a web page that describes its content in a standard vocabulary, usually schema.org, so search engines can identify exactly what the page represents — a product with a price, an article with an author, a business with an address. It helps machines understand pages and can make them eligible for enhanced search results, but it does not directly raise rankings.",
    },
    {
      type: "p",
      text: "Google has published examples of the visible effect when rich results do appear. Its documentation cites Rotten Tomatoes measuring a 25% higher click-through rate on pages enhanced with structured data, and Nestlé reporting an 82% higher click-through rate for pages shown as rich results. These are vendor-reported case studies, so treat them as evidence that rich results can matter rather than as a benchmark you should expect.",
    },

    { type: "h2", text: "JSON-LD, Microdata and RDFa" },
    {
      type: "p",
      text: "Google supports three formats. All of them are acceptable if the markup is valid, but they differ sharply in how easy they are to maintain.",
    },
    {
      type: "table",
      caption: "The three structured data formats Google supports",
      head: ["Format", "Where it lives", "Practical verdict"],
      rows: [
        ["JSON-LD", "A separate `<script type=\"application/ld+json\">` block, usually in the head", "Recommended by Google; easiest to generate from a CMS or framework and to change without touching the layout."],
        ["Microdata", "Attributes such as `itemprop` woven into the visible HTML", "Works, but couples markup to templates, so design changes can silently break it."],
        ["RDFa", "HTML attributes, common in some publishing and linked-data systems", "Valid, but rarely the right choice for a new business site."],
      ],
    },
    {
      type: "p",
      text: "A minimal JSON-LD example for a blog post looks like `{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"…\",\"datePublished\":\"2026-12-09\",\"author\":{\"@type\":\"Organization\",\"name\":\"…\"}}`. Because it is data rather than markup, it can be produced from the same fields that render the page, which keeps the two in step. Our [schema generator](/tools/schema-generator) builds valid JSON-LD for the common types from your own details.",
    },

    { type: "h2", text: "Which schema types still earn rich results" },
    {
      type: "p",
      text: "Schema.org defines hundreds of types; Google turns only a small subset into visual features. Its [search gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) is the authoritative list, and it currently includes Article, Breadcrumb, Event, Job posting, Local business, Organization, Product, Profile page, Q&A, Recipe, Review snippet, Software app and Video, among others. If a type is not in the gallery, it will not produce a Google rich result, however correctly it is written.",
    },
    { type: "h3", text: "The 2023 FAQ and HowTo changes" },
    {
      type: "p",
      text: "In August 2023 Google [announced](https://developers.google.com/search/blog/2023/08/howto-faq-changes) that FAQ rich results would only be shown for well-known, authoritative government and health websites, and that HowTo results would be limited to desktop. A September 2023 update went further: HowTo rich results were deprecated entirely. Google added that structured data which is not being used does not cause problems for Search, so existing markup can be left in place or removed at your convenience.",
    },
    { type: "h3", text: "The 2025 simplification" },
    {
      type: "p",
      text: "In June 2025 Google [phased out](https://developers.google.com/search/blog/2025/06/simplifying-search-results) seven more features — Book Actions, Course Info, Claim Review, Estimated Salary, Learning Video, Special Announcement and Vehicle Listing — saying they were not widely used and that the change would not affect rankings. The lesson is to choose markup for the features that exist today and to recheck the gallery once a year.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Stop selling FAQ schema as a quick win",
      text: "For most commercial sites, adding FAQPage markup will not produce an expandable FAQ result in Google. Keep genuinely useful FAQs on the page for readers, but do not expect the markup to change how the result looks.",
    },

    { type: "h2", text: "A practical markup plan for a business site" },
    {
      type: "p",
      text: "Most business websites need far less markup than plugins suggest. Map your page templates to the types that describe them and stop there.",
    },
    {
      type: "steps",
      title: "Template-by-template markup",
      items: [
        { title: "Homepage", text: "`Organization` (or a more specific subtype) with name, logo, url and sameAs links, plus `WebSite` to state your preferred site name." },
        { title: "Location pages", text: "A `LocalBusiness` subtype with address, opening hours and telephone that match your Business Profile exactly." },
        { title: "Products", text: "`Product` with offers, price, availability and, where genuine, review data shown on the page." },
        { title: "Articles", text: "`Article` or `BlogPosting` with headline, dates, author and image." },
        { title: "Every deeper page", text: "`BreadcrumbList` reflecting the visible breadcrumb trail and your site hierarchy." },
      ],
    },
    {
      type: "p",
      text: "Organisation and sameAs markup carries more weight for brand identity than for rich results; we cover that role in depth in our guide to [entity SEO and topical authority](/blog/entity-seo-topical-authority).",
    },

    { type: "h2", text: "Validating markup and fixing common errors" },
    {
      type: "p",
      text: "Google's [general structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) separate technical validity from quality. Markup can parse perfectly and still break the rules. Test both.",
    },
    {
      type: "ol",
      items: [
        "Run key templates through Google's Rich Results Test to confirm the markup parses and the page is eligible for the features you expect.",
        "Use the Schema Markup Validator (validator.schema.org) for types Google does not use, which the Rich Results Test will not report on.",
        "After launch, monitor the rich result reports in Search Console; templating or serving changes can break markup across hundreds of pages at once.",
        "Spot-check with URL Inspection that the markup is present in the rendered HTML, especially if it is injected by JavaScript.",
      ],
    },
    {
      type: "table",
      caption: "Frequent structured data mistakes",
      head: ["Mistake", "Why it matters", "Fix"],
      rows: [
        ["Marking up content users cannot see", "Breaches Google's quality guidelines", "Only describe what is visible on the page."],
        ["Review stars in Organization or LocalBusiness markup for reviews you control about yourself", "Google treats these as self-serving and ineligible for star snippets", "Show reviews where they describe a specific product or item."],
        ["Missing required properties", "Items without them are ineligible for rich results", "Fill required fields first, then recommended ones."],
        ["Prices or availability that differ from the page", "Misleading markup can trigger a manual action", "Generate JSON-LD from the same data source as the page."],
        ["Plugins outputting duplicate or conflicting blocks", "Contradictory facts about the same entity", "Audit the rendered HTML and keep one source of truth."],
      ],
    },
    {
      type: "p",
      text: "A structured data manual action removes rich result eligibility but, according to Google, does not affect how the page ranks in web search. It is still worth avoiding, because it can take weeks to resolve and review.",
    },

    { type: "h2", text: "What structured data does — and does not do — for AI search" },
    {
      type: "p",
      text: "This is where expectations most often run ahead of the evidence. Google's documentation on [generative AI features in Search](https://developers.google.com/search/docs/appearance/ai-features) states plainly that structured data is not required for generative AI search and that there is no special schema.org markup to add. To be eligible as a supporting link in AI Overviews or AI Mode, a page needs to be indexed and eligible to show with a snippet — the same baseline as classic results.",
    },
    {
      type: "compare",
      title: "Realistic expectations",
      left: {
        label: "What structured data does",
        items: [
          "Makes pages eligible for the rich results listed in Google's search gallery",
          "States facts — prices, dates, addresses, authorship — without ambiguity",
          "Helps disambiguate your organisation and connect it to its official profiles",
          "Lets merchants supply details such as return policies for their merchant knowledge panel",
        ],
      },
      right: {
        label: "What it does not do",
        items: [
          "Guarantee any rich result, even when perfectly valid",
          "Act as a direct ranking factor in web search",
          "Unlock citations in AI Overviews or AI Mode on its own",
          "Compensate for thin content, weak pages or blocked crawling",
        ],
      },
    },
    {
      type: "p",
      text: "The sensible position is that consistent, accurate markup reduces ambiguity for any system that reads your pages, and that this is a reasonable hypothesis for AI systems too — but it is a supporting signal, not a strategy. Page-level clarity matters more; our guide to [building content AI search systems can understand](/blog/content-for-ai-search-systems) covers that side.",
    },
  ],
  faqs: [
    {
      question: "Is structured data a Google ranking factor?",
      answer:
        "Not directly. Google uses structured data to understand pages and to decide eligibility for rich results. Rich results can improve click-through rate, which is valuable, but valid markup will not lift a page above more relevant competitors on its own.",
    },
    {
      question: "Should I remove FAQ schema now that FAQ rich results are restricted?",
      answer:
        "There is no need. Google has said unused structured data does not cause problems for Search. Remove it if it adds maintenance burden or was generated for content that is not visible; otherwise it can stay.",
    },
    {
      question: "Do I need schema markup to appear in AI Overviews?",
      answer:
        "No. Google's documentation says structured data is not required for its generative AI features. Pages need to be indexed and snippet-eligible. Markup remains useful for rich results and for stating facts clearly.",
    },
    {
      question: "Can I add structured data with Google Tag Manager?",
      answer:
        "You can, but markup injected client-side only exists once JavaScript has run, and Vercel's 2024 crawler analysis found that the major AI crawlers it tested do not execute JavaScript. Server-rendering the JSON-LD alongside the page content is the more robust choice; confirm the result with URL Inspection.",
    },
  ],
  conclusion: [
    "Structured data earns its place when it is accurate, limited to the types that describe your templates, and generated from the same data as the visible page. Treat the search gallery as your shopping list, validate after every release, and be sceptical of anyone promising that schema alone will win AI citations.",
    "If you want markup designed into your templates rather than bolted on with plugins, our [web development team](/services/website-development) builds it in at source, and our [SEO specialists](/services/seo) can audit what you already have.",
  ],
  sources: [
    { title: "Introduction to structured data markup in Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" },
    { title: "Structured data markup that Google Search supports (search gallery)", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/search-gallery" },
    { title: "General structured data guidelines", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies" },
    { title: "Changes to HowTo and FAQ rich results", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2023/08/howto-faq-changes", date: "2023-08-08" },
    { title: "Simplifying the search results page", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2025/06/simplifying-search-results", date: "2025-06-12" },
    { title: "Optimizing for generative AI features on Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/ai-features" },
    { title: "Organization structured data", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/organization" },
    { title: "Review snippet structured data", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/review-snippet" },
    { title: "Schema Markup Validator", publisher: "Schema.org", url: "https://validator.schema.org/" },
    { title: "The rise of the AI crawler", publisher: "Vercel", url: "https://vercel.com/blog/the-rise-of-the-ai-crawler", date: "2024-12-17" },
  ],
  related: ["entity-seo-topical-authority", "technical-seo-audit-framework", "content-for-ai-search-systems", "google-ai-overviews-content-discovery"],
  services: ["seo", "website-development"],
  tools: ["schema-generator", "seo-meta-preview"],
};
