import type { Article } from "../types";

export const article: Article = {
  slug: "technical-seo-audit-framework",
  title: "Technical SEO: A Practical Website Audit Framework",
  metaTitle: "Technical SEO Audit: A Practical 6-Stage Framework",
  metaDescription:
    "A step-by-step technical SEO audit framework: crawling, indexing, rendering, canonicals, site speed and structured data — with how to prioritise what you find.",
  excerpt:
    "A six-stage audit that follows the path Google takes through your site — from discovery to rendering — so you fix the issues that actually block visibility first.",
  category: "SEO",
  primaryKeyword: "technical seo audit",
  relatedKeywords: [
    "how to do a technical seo audit",
    "technical seo checklist",
    "crawlability and indexability",
    "canonical tags",
    "core web vitals audit",
    "javascript seo",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Audit in the same order Google processes a page — crawl, render, index, then rank — so upstream problems are fixed before cosmetic ones.",
    "Most high-impact technical issues fall into a handful of categories: blocked crawling, accidental noindex, conflicting canonicals, broken internal links, and slow or unstable pages.",
    "Google Search Console's Page indexing report and URL Inspection tool are the ground truth; third-party crawlers show you what might be wrong, Search Console shows what is.",
    "Prioritise findings by how many important URLs they affect and how directly they block indexing, not by how many warnings a tool reports.",
  ],
  intro: [
    "Most technical SEO audits fail for the same reason: they produce a 200-row spreadsheet of warnings with no sense of which ones matter. A missing alt attribute sits next to a site-wide `noindex` tag, both flagged in the same shade of red. Teams fix the easy items, the report looks greener, and organic traffic does not move.",
    "A useful audit works differently. It follows the path a search engine takes through your site, asks at each stage whether something is stopping pages from progressing, and ranks findings by their effect on the pages that earn revenue. This article sets out that framework in six stages, with the checks to run, the tools to use and the decisions to make at each one.",
    "It is written for marketing leads, founders and developers who need to run an audit themselves or judge the quality of one they have been given.",
  ],
  body: [
    { type: "h2", text: "Why the order of an audit matters" },
    {
      type: "p",
      text: "Google describes Search as working in three stages: crawling, indexing and serving results — and it is explicit that not every page makes it through each stage. For JavaScript-heavy sites there is an additional rendering phase between crawling and indexing. A page that cannot be crawled will never be indexed, and a page that is not indexed cannot rank, however good its content.",
    },
    {
      type: "flow",
      title: "The path every URL takes",
      items: ["Discovery", "Crawling", "Rendering", "Indexing", "Ranking & serving"],
    },
    {
      type: "p",
      text: "That dependency is the backbone of the framework. You audit upstream first because a problem early in the chain silently invalidates every improvement further down. Optimising title tags on pages that are blocked by robots.txt is wasted effort.",
    },
    {
      type: "answer",
      question: "What is a technical SEO audit?",
      text: "A technical SEO audit is a structured review of whether search engines can discover, crawl, render and index a website's important pages, and whether anything in the site's code, configuration or performance is limiting how those pages are understood and shown in results. It is separate from content and link audits, though it often surfaces issues for both.",
    },

    { type: "h2", text: "Before you start: define scope and gather data" },
    {
      type: "p",
      text: "An audit without a list of priority URLs has nothing to prioritise against. Before running any crawler, write down the page types that matter commercially — service pages, product categories, top articles — and note roughly how many of each should exist. A site that should have 400 indexable pages but shows 4,000 in a crawl, or 40 in Search Console, has already told you where to look.",
    },
    {
      type: "ul",
      items: [
        "**Google Search Console** — Page indexing report, URL Inspection, Sitemaps report and Core Web Vitals report. This is Google's own view of your site.",
        "**A site crawler** (for example Screaming Frog, Sitebulb or a similar tool) to see every URL your internal links expose, with status codes, canonicals, directives and depth.",
        "**Your XML sitemap and robots.txt**, downloaded as they are served in production.",
        "**Analytics landing-page data**, so you can weigh issues by the traffic and conversions of the pages they affect.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Crawl as Googlebot sees it",
      text: "Configure your crawler with a smartphone user agent. Google completed its move to mobile-first indexing in 2023, so the mobile version of your pages is the one primarily crawled and indexed.",
    },

    { type: "h2", text: "Stage 1: Crawlability" },
    {
      type: "p",
      text: "The first question is whether search engines are allowed, and able, to request your pages. Start with robots.txt. Read it line by line, test your most important URLs against it, and check that no rule written for a staging environment or an old site structure is still blocking live sections. You can paste the file into our [robots.txt validator](/tools/robots-txt-validator) to test URLs against each user-agent group.",
    },
    {
      type: "p",
      text: "Two misunderstandings cause most robots.txt damage. First, a disallowed URL can still appear in Google's index if other pages link to it — Google's own documentation states that robots.txt is not a mechanism for keeping a page out of Google, and recommends `noindex` or password protection instead. Second, blocking a URL also stops Google from seeing any `noindex` tag on it, so the two approaches should not be combined on the same page.",
    },
    { type: "h3", text: "Server responses and internal links" },
    {
      type: "p",
      text: "Next, look at what your server returns. In the crawl export, filter for 4xx and 5xx responses linked from internal pages, and for redirect chains longer than one hop. Every internal link pointing to a redirect or an error spends crawl activity on a URL that does not deserve it and weakens the signal you send about your real pages. Fix the links at source rather than relying on redirects.",
    },
    {
      type: "p",
      text: "Finally, check click depth. Pages that sit five or more clicks from the homepage, or that are reachable only through paginated archives, tend to be crawled less often. Orphan pages — those in your sitemap or analytics but not linked from anywhere — are a sign that your internal linking does not reflect your priorities. Our guide to [website architecture and internal linking](/blog/website-architecture-internal-linking) covers how to restructure this.",
    },

    { type: "h2", text: "Stage 2: Indexability" },
    {
      type: "p",
      text: "A page can be perfectly crawlable and still be excluded from the index. Open Search Console's Page indexing report and work through each reason Google gives for not indexing pages. Treat the counts as a map, not a to-do list: “Crawled – currently not indexed” on thousands of thin filter pages may be exactly what you want, while the same status on your core service pages is a serious problem.",
    },
    {
      type: "table",
      caption: "Common indexing statuses and what they usually indicate",
      head: ["Status in Search Console", "Typical cause", "First check"],
      rows: [
        ["Excluded by ‘noindex’ tag", "Intentional, or a template/CMS setting left on", "Is the page meant to rank? Check the template and HTTP headers."],
        ["Alternate page with proper canonical tag", "Duplicate or parameter variant pointing elsewhere", "Confirm the canonical target is the version you want indexed."],
        ["Duplicate, Google chose different canonical than user", "Conflicting signals: links, sitemap and canonical disagree", "Align internal links and sitemap with your declared canonical."],
        ["Crawled – currently not indexed", "Google judged the page not worth indexing yet", "Assess content quality, uniqueness and internal links."],
        ["Discovered – currently not indexed", "Known URL not yet crawled", "Improve internal linking; check for crawl-heavy URL patterns."],
      ],
    },
    { type: "h3", text: "Canonicalisation" },
    {
      type: "p",
      text: "Duplicate URLs are inevitable — tracking parameters, trailing slashes, upper- and lower-case paths, HTTP and HTTPS, filtered listings. Google's documentation describes `rel=\"canonical\"` as a strong signal rather than an instruction: if your internal links, sitemap and redirects point to a different version, Google may choose that one instead. The audit check is consistency. For each important page, the canonical tag, the URL in the sitemap and the URL used in internal links should all be identical.",
    },
    {
      type: "p",
      text: "Use URL Inspection on a sample of key pages to compare the “user-declared canonical” with the “Google-selected canonical”. Where they differ, look for the signal that is pulling Google the other way.",
    },

    { type: "h2", text: "Stage 3: Rendering and JavaScript" },
    {
      type: "p",
      text: "Google processes JavaScript applications in three phases — crawling, rendering and indexing — and content that only appears after client-side rendering depends on that extra step succeeding. If your site uses a framework such as React, check that critical content and links exist in the rendered HTML Google sees.",
    },
    {
      type: "ol",
      items: [
        "Run URL Inspection on a representative page and open “View crawled page” to see the rendered HTML.",
        "Confirm that the main heading, body copy, internal links and structured data are present in that HTML.",
        "Check that links are real `<a href>` elements, not click handlers on other elements — crawlers follow `href` attributes.",
        "Look for content gated behind user interaction (tabs that fetch on click, infinite scroll without paginated URLs).",
      ],
    },
    {
      type: "p",
      text: "Server-side rendering or static generation removes most of this risk because the content is present in the initial HTML. It is one reason we build client sites with frameworks that support it; our comparison of [Next.js and traditional website development](/blog/nextjs-website-development) explains the trade-offs.",
    },

    { type: "h2", text: "Stage 4: Site structure and sitemaps" },
    {
      type: "p",
      text: "Your XML sitemap should be a clean list of the canonical, indexable URLs you want found — nothing else. Compare it against your crawl: every sitemap URL should return 200, be self-canonical and carry no `noindex`. URLs that redirect, error or canonicalise elsewhere dilute the file's usefulness as a signal.",
    },
    {
      type: "p",
      text: "Google limits a single sitemap to 50 MB uncompressed or 50,000 URLs, ignores the `<priority>` and `<changefreq>` fields, and uses `<lastmod>` only when it is consistently accurate. An auto-generated `lastmod` that updates on every deploy is worse than none. Paste your sitemap into the [XML sitemap validator](/tools/sitemap-validator) to catch structural errors, malformed URLs and duplicates before checking it against the crawl.",
    },

    { type: "h2", text: "Stage 5: Page experience and Core Web Vitals" },
    {
      type: "p",
      text: "Google recommends that site owners achieve good Core Web Vitals. The three metrics are Largest Contentful Paint (loading), Interaction to Next Paint (responsiveness) and Cumulative Layout Shift (visual stability). The “good” thresholds are an LCP within 2.5 seconds, an INP under 200 milliseconds and a CLS under 0.1, assessed at the 75th percentile of real page loads.",
    },
    {
      type: "p",
      text: "Audit from field data first. Search Console's Core Web Vitals report groups URLs with similar issues, which tells you whether a problem is template-wide (fix once) or page-specific. Use lab tools such as Lighthouse afterwards to diagnose causes. Treat performance as part of user experience rather than a ranking lever to be maximised: a page that loads in 1.9 seconds will not outrank a more relevant page because it beat one that loads in 2.3. Our [Core Web Vitals guide](/blog/core-web-vitals-guide) goes deeper into diagnosis and fixes.",
    },

    { type: "h2", text: "Stage 6: On-page technical signals and structured data" },
    {
      type: "p",
      text: "The final stage covers signals that help Google understand pages it has already indexed. Export titles, meta descriptions and H1s from your crawl and look for missing, duplicated or templated values across important pages. Duplicate titles on distinct pages are usually a symptom of a template or CMS issue rather than an editorial one. Check how specific titles will display using the [title tag checker](/tools/title-tag-checker).",
    },
    {
      type: "p",
      text: "Then review structured data. Validate existing markup, confirm it describes content visible on the page, and identify page types that could use markup but do not — organisation details on the homepage, articles on the blog, products in the shop. Our [structured data guide](/blog/structured-data-guide) covers which types matter, and the [schema generator](/tools/schema-generator) produces valid JSON-LD from your own details.",
    },

    { type: "h2", text: "Prioritising what you find" },
    {
      type: "p",
      text: "A finished audit should end with a short, ordered list of fixes, not a raw export. Score each issue on three questions and work through the highest scores first.",
    },
    {
      type: "steps",
      title: "Three-question prioritisation",
      items: [
        { title: "Does it block indexing?", text: "Issues that stop important pages being crawled or indexed outrank everything else." },
        { title: "How many priority URLs does it affect?", text: "A template fix that touches 300 product pages beats a one-off fix on a low-traffic page." },
        { title: "What does it cost to fix?", text: "Weigh developer time against impact; group fixes by the team or template that owns them." },
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Don’t chase a perfect tool score",
      text: "Crawler “health scores” weight every warning equally. A site can score 95 with a critical canonical conflict on its main category pages, or 70 because of hundreds of harmless image warnings. Report on the issues you fixed and their effect on indexed priority pages instead.",
    },
    {
      type: "p",
      text: "After fixes ship, validate them in Search Console where possible and re-crawl the affected sections. Indexing changes can take days to weeks to show, so record the date each fix went live. That record is what makes your next audit faster, and what lets you tie changes to results in [SEO reporting](/blog/seo-reporting-and-measurement).",
    },
  ],
  faqs: [
    {
      question: "How often should I run a technical SEO audit?",
      answer:
        "Run a full audit at least once a year and after any major change — a redesign, platform migration, new URL structure or large content import. Between audits, check Search Console's Page indexing and Core Web Vitals reports monthly so problems are caught as they appear.",
    },
    {
      question: "Can I do a technical SEO audit without paid tools?",
      answer:
        "Yes, for small and medium sites. Google Search Console, PageSpeed Insights and a free-tier crawler cover the essential checks. Paid crawlers become worthwhile on larger sites where you need to crawl tens of thousands of URLs or schedule recurring crawls.",
    },
    {
      question: "What is the most common technical SEO problem?",
      answer:
        "In practice, conflicting or accidental indexing signals cause the most damage: a `noindex` left on after launch, canonicals pointing to the wrong version, or robots.txt rules copied from a staging site. They are easy to miss because the pages still load normally for visitors.",
    },
    {
      question: "Does fixing technical SEO guarantee better rankings?",
      answer:
        "No. Technical work removes barriers so your content can be crawled, indexed and understood. Rankings still depend on relevance and quality relative to competing pages. Where technical problems were blocking important pages, though, fixing them can have a large effect.",
    },
  ],
  conclusion: [
    "A technical SEO audit is valuable in proportion to how clearly it separates blocking problems from background noise. Following the order search engines work in — crawl, render, index, understand — gives you that separation naturally, and keeps your team's effort pointed at the pages that matter.",
    "If you would rather have specialists run the audit and implement the fixes, our [SEO team](/services/seo) does exactly that, and our [web development team](/services/website-development) can resolve template and rendering issues at source.",
  ],
  sources: [
    { title: "In-Depth Guide to How Google Search Works", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/how-search-works" },
    { title: "Understand JavaScript SEO Basics", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics" },
    { title: "Robots.txt Introduction and Guide", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro" },
    { title: "How to Specify a Canonical with rel=\"canonical\" and Other Methods", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls" },
    { title: "Build and submit a sitemap", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap" },
    { title: "Understanding Core Web Vitals and Google search results", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/core-web-vitals" },
    { title: "Web Vitals", publisher: "web.dev", url: "https://web.dev/articles/vitals", date: "2024-10-31" },
    { title: "Mobile-first indexing has landed - thanks for all your support", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2023/10/mobile-first-is-here", date: "2023-10-31" },
  ],
  related: ["website-architecture-internal-linking", "core-web-vitals-guide", "structured-data-guide", "common-seo-mistakes"],
  services: ["seo", "website-development"],
  tools: ["robots-txt-validator", "sitemap-validator", "title-tag-checker", "schema-generator"],
};
