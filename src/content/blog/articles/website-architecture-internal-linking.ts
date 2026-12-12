import type { Article } from "../types";

export const article: Article = {
  slug: "website-architecture-internal-linking",
  title: "Website Architecture and Internal Linking",
  metaTitle: "Website Architecture and Internal Linking for SEO",
  metaDescription:
    "Plan a site hierarchy search engines and visitors can follow: topic clusters, URL structure, navigation, breadcrumbs, anchor text, click depth and orphan pages.",
  excerpt:
    "How to organise a website so its most valuable pages are easy to reach, clearly related to one another and well understood by search engines — from hierarchy and URLs to anchor text and orphan pages.",
  category: "SEO",
  primaryKeyword: "website architecture seo",
  relatedKeywords: [
    "internal linking strategy",
    "how to structure a website for seo",
    "topic clusters and pillar pages",
    "what is click depth in seo",
    "how to find orphan pages",
    "seo friendly url structure",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Google works out a site's structure mainly from its links, not from the folders in its URLs.",
    "Every page you care about needs at least one crawlable link from another page on your site.",
    "Hub-and-spoke clusters make topical relationships explicit for readers and search engines alike.",
    "Descriptive, concise anchor text in context beats generic “read more” links and keyword-stuffed ones.",
    "Audit click depth and orphan pages regularly; both drift as sites grow.",
  ],
  intro: [
    "Site architecture is the part of SEO that nobody sees when it works. Visitors find what they need in two or three clicks, search engines discover new pages quickly, and the pages that matter most to the business receive the most internal links. When it fails, the symptoms are vague — new pages take weeks to appear, important services rank below old blog posts, and analytics shows people bouncing between menus.",
    "This guide treats architecture as two linked decisions: how pages are grouped into a hierarchy, and how links connect them. It covers hierarchy design, topic clusters, URLs, navigation, breadcrumbs, anchor text, click depth and orphan pages, with practical checks for each.",
  ],
  body: [
    { type: "h2", text: "How search engines read your structure" },
    {
      type: "p",
      text: "A common assumption is that Google understands a site from its URL folders. Its ecommerce documentation says otherwise: Google generally does not look at the structure of URLs to work out the structure of a site. It analyses the links between pages, and pages with more internal links pointing to them are generally treated as more important. Your link graph, in other words, is your architecture as far as search engines are concerned.",
    },
    {
      type: "p",
      text: "That has a practical consequence. Two sites with identical URLs can have very different architectures if one links its key pages from the navigation and related content while the other buries them in an archive. Google's [link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) put the baseline plainly: every page you care about should have a link from at least one other page on your site.",
    },
    {
      type: "answer",
      question: "How many clicks from the homepage should a page be?",
      text: "Google publishes no fixed limit, but a practical rule is that priority pages — key services, top categories, best-selling products — should be reachable within three clicks of the homepage through ordinary links. Pages buried deeper, or reachable only through pagination or site search, tend to be discovered and recrawled less reliably and receive fewer internal signals.",
    },

    { type: "h2", text: "Designing the hierarchy" },
    {
      type: "p",
      text: "Start with the pages that earn money and work outwards. Sketch the homepage, then the handful of sections that represent what you sell, then the detail pages within each. The goal is a shape that is broad rather than deep, without becoming a flat list of hundreds of unrelated links.",
    },
    {
      type: "compare",
      title: "Shallow versus deep structures",
      left: {
        label: "Too deep",
        items: [
          "Important pages sit five or more levels down",
          "Each level adds a click and dilutes internal links",
          "New pages are slow to be found",
          "Users rely on site search to navigate",
        ],
      },
      right: {
        label: "Balanced",
        items: [
          "Main sections linked from global navigation",
          "Detail pages two or three clicks from home",
          "Related pages linked across sections",
          "Groupings reflect how customers think, not internal org charts",
        ],
      },
    },
    {
      type: "p",
      text: "Grouping matters beyond navigation. Google's SEO Starter Guide notes that putting similar pages in the same directory can help it understand how often the URLs in each section change — something that becomes more relevant on sites with more than a few thousand URLs.",
    },

    { type: "h2", text: "Hub-and-spoke topic clusters" },
    {
      type: "p",
      text: "For content-led sites, the most useful pattern is the topic cluster. A hub page gives a complete overview of a subject; spoke pages each cover one sub-question in depth; and links run in both directions. The structure tells readers where to go next and makes the relationship between pages explicit.",
    },
    {
      type: "steps",
      title: "Building a cluster",
      items: [
        { title: "Choose the hub topic", text: "A subject closely tied to a service or product line, broad enough to need several supporting pages." },
        { title: "List the spokes", text: "One page per distinct question or intent. If two spokes would answer the same query, merge them." },
        { title: "Link hub to every spoke", text: "In the body, with a sentence of context for each, not just a list at the bottom." },
        { title: "Link spokes back and sideways", text: "Each spoke links to the hub and to sibling spokes where a reader would genuinely benefit." },
        { title: "Connect to the money page", text: "The hub and relevant spokes link to the related service or category page." },
      ],
    },
    {
      type: "p",
      text: "This article is itself a spoke: the hub for this cluster is our [SEO strategy for businesses](/blog/seo-strategy-for-businesses) overview. Our [keyword cluster builder](/tools/keyword-cluster-builder) can help group queries into candidate spokes, and [entity SEO and topical authority](/blog/entity-seo-topical-authority) covers why coherent coverage of a subject matters.",
    },

    { type: "h2", text: "URL structure that stays clean" },
    {
      type: "p",
      text: "URLs do not determine architecture, but they shape how people perceive a link and how many duplicate addresses your site generates. Google's [URL structure guidance](https://developers.google.com/search/docs/crawling-indexing/url-structure) recommends readable words rather than long ID numbers, hyphens rather than underscores between words, and removing parameters that do not change the content. It also notes that URLs are case-sensitive to Google, so `/Services` and `/services` are different addresses.",
    },
    {
      type: "table",
      caption: "URL patterns to prefer and avoid",
      head: ["Prefer", "Avoid", "Why"],
      rows: [
        ["/services/local-seo", "/page.php?id=4172", "Readable words help people judge the link before clicking"],
        ["/guides/email-deliverability", "/guides/email_deliverability", "Hyphens mark word boundaries clearly"],
        ["One lowercase convention", "Mixed-case variants of one page", "Each case variant is a separate URL"],
        ["Session state in cookies", "?sessionid= appended to links", "Irrelevant parameters multiply duplicate URLs"],
        ["Distinct URLs per page of content", "#fragments that swap content", "Google generally does not support fragments for changing content"],
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Do not restructure URLs for cosmetic reasons",
      text: "Changing working URLs forces redirects and a period of re-evaluation. Only change them as part of a planned migration with a full redirect map — our [website redesign guide](/blog/website-redesign-guide) covers that process.",
    },

    { type: "h2", text: "Navigation and breadcrumbs" },
    {
      type: "p",
      text: "Global navigation is the strongest internal linking signal most sites have, because it appears on every page. Reserve it for the sections that matter, and make sure it is built from real `<a href>` elements; Google's documentation states that it generally crawls only links that use an `<a>` element with an `href` attribute, and warns against using JavaScript events on other elements for navigation.",
    },
    {
      type: "p",
      text: "Breadcrumbs add a second, hierarchical path back up the tree. Google's breadcrumb documentation advises building trails around a typical user path rather than mirroring the URL, and supports `BreadcrumbList` structured data with at least two items. It currently lists the breadcrumb feature as available on desktop. You can generate the markup with our [schema generator](/tools/schema-generator).",
    },

    { type: "h2", text: "Contextual links and anchor text" },
    {
      type: "p",
      text: "Links inside body copy carry context that menus cannot: the surrounding sentence explains why the destination is relevant. Google's guidance asks for anchor text that is descriptive, reasonably concise and relevant to both pages, and advises avoiding generic phrases like “click here”. It also warns that stuffing keywords into anchors breaches its spam policies, and that there is no ideal number of links per page.",
    },
    {
      type: "table",
      caption: "Anchor text examples",
      head: ["Weak", "Better"],
      rows: [
        ["Click here for more", "our guide to choosing payroll software"],
        ["Best cheap SEO services London SEO agency", "local SEO services for London businesses"],
        ["Read more", "how faceted navigation affects crawling"],
      ],
    },
    {
      type: "p",
      text: "A useful test from Google's own guidance: read the anchor out of context. If it still tells you what is on the other side, it works.",
    },

    { type: "h2", text: "Finding orphan pages and excess click depth" },
    {
      type: "p",
      text: "Architecture decays as sites grow. Campaign pages are launched and forgotten, blog posts slide into deep archive pages, and new sections are added without links from older ones. A quarterly check catches most of it.",
    },
    {
      type: "ol",
      items: [
        "Crawl the site from the homepage with a desktop or smartphone crawler and export every URL with its click depth.",
        "Export URLs from your XML sitemap and your analytics landing-page report.",
        "Any URL in the sitemap or analytics but absent from the crawl is an orphan: link it from a relevant page or retire it.",
        "Sort priority pages by depth; anything beyond three clicks needs a link from a hub, category or navigation element.",
        "Count inbound internal links per priority page and compare with low-value pages; important pages should not trail far behind.",
      ],
    },
    {
      type: "p",
      text: "Check the sitemap itself with our [XML sitemap validator](/tools/sitemap-validator) before comparing. Orphans and depth problems also surface in a broader [technical SEO audit](/blog/technical-seo-audit-framework).",
    },

    { type: "h2", text: "Faceted navigation and parameter URLs" },
    {
      type: "p",
      text: "Filters for colour, size, price and sort order can generate an almost unlimited number of URL combinations. Google's documentation on faceted navigation explains the cost: crawlers cannot tell whether those URLs are useful without crawling them, so time spent on filter permutations is time not spent discovering new pages. If filtered URLs do not need to be indexed, Google suggests disallowing them in robots.txt or using URL fragments; if they do, it recommends standard `&` parameter separators, a consistent filter order and a 404 for empty combinations. Our [ecommerce SEO guide](/blog/ecommerce-seo-guide) covers which filter pages deserve indexing.",
    },
  ],
  faqs: [
    {
      question: "Do URL folders matter for SEO?",
      answer:
        "Less than most people think. Google says it generally works out site structure from links rather than URL patterns. Clean, readable folders still help users and make analytics easier, but they will not fix a structure where important pages lack internal links.",
    },
    {
      question: "How many internal links should a page have?",
      answer:
        "Google says there is no ideal number. Link wherever a reader would benefit from going next, with descriptive anchors. If a page's links start to feel like a directory rather than helpful references, there are probably too many.",
    },
    {
      question: "Are footer and sidebar links useful for SEO?",
      answer:
        "They help discovery because they appear site-wide, but they carry little context. Use them for genuinely global destinations such as contact and key sections, and rely on in-body links to express how individual pages relate to each other.",
    },
    {
      question: "What is an orphan page?",
      answer:
        "An orphan page is a URL that exists on your site but has no internal links pointing to it. Search engines may only find it through a sitemap or external links, and visitors cannot reach it by browsing. Either link it from a relevant page or remove it.",
    },
  ],
  conclusion: [
    "Good architecture makes your priorities legible: the pages that matter most sit close to the homepage, belong to clear topical groups and receive descriptive links from related content. Because Google reads structure from links, you can improve it without touching a single URL — usually by fixing navigation, building hubs and linking orphans.",
    "If your site needs restructuring, our [SEO team](/services/seo) can plan the hierarchy and linking model, and our [web development team](/services/website-development) can build navigation and templates that keep it intact as the site grows.",
  ],
  sources: [
    { title: "Link best practices for Google", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable" },
    { title: "URL structure best practices for Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/url-structure" },
    { title: "Help Google understand your ecommerce site structure", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure" },
    { title: "Breadcrumb (BreadcrumbList) structured data", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/breadcrumb" },
    { title: "Managing crawling of faceted navigation URLs", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/crawling-managing-faceted-navigation" },
    { title: "SEO Starter Guide", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
  ],
  related: ["technical-seo-audit-framework", "seo-strategy-for-businesses", "ecommerce-seo-guide", "entity-seo-topical-authority"],
  services: ["seo", "website-development"],
  tools: ["keyword-cluster-builder", "schema-generator", "sitemap-validator"],
};
