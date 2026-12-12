import type { Article } from "../types";

export const article: Article = {
  slug: "website-redesign-guide",
  title: "Website Redesign: Planning and Implementation",
  metaTitle: "Website Redesign Plan: From Benchmark to Launch",
  metaDescription:
    "A website redesign project plan: benchmark first, inventory content, map URLs with 301 redirects, run staging QA and launch with a checklist that protects SEO.",
  excerpt:
    "A redesign can lift results or quietly erase years of search visibility. This plan covers benchmarking, content inventory, redirect mapping, QA and post-launch monitoring.",
  category: "Web Development",
  primaryKeyword: "website redesign plan",
  relatedKeywords: [
    "how to redesign a website without losing seo",
    "website redesign checklist",
    "301 redirect mapping for a redesign",
    "content inventory before redesign",
    "website relaunch post-launch monitoring",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Write down why you are redesigning and capture a performance baseline before any design work, or you will never know whether it worked.",
    "A full content inventory and audit decides what to keep, rewrite, merge or remove — and becomes the source for your redirect map.",
    "Every old URL that changes needs a server-side permanent redirect to its closest equivalent, kept in place for at least a year.",
    "Block the staging site from indexing, then remember to remove that block at launch; forgetting either is a common and costly error.",
  ],
  intro: [
    "Redesigns tend to start with a feeling — the site looks dated, a competitor has relaunched, the new marketing director wants a fresh start. Those are understandable triggers, but they make poor project briefs. Without a clear goal and a baseline, a redesign becomes a matter of taste, and the risks it carries go unmanaged.",
    "And the risks are real. Changing URLs, templates and content all at once is one of the most common causes of sudden organic traffic loss. Done carefully, a redesign is also one of the best opportunities to fix structural problems a site has carried for years. This guide sets out a project plan that captures the upside while protecting what already works.",
  ],
  body: [
    { type: "h2", text: "Decide why you are redesigning" },
    {
      type: "p",
      text: "Begin with a short problem statement agreed by the people who will judge the result. Good reasons are specific: enquiries from mobile visitors are low, the CMS makes simple updates require a developer, the brand has been repositioned, the site is too slow, or the information architecture no longer reflects what you sell. \"It looks old\" is valid only when you can link it to a measurable cost, such as trust or conversion.",
    },
    {
      type: "compare",
      title: "Redesign or iterate?",
      left: {
        label: "A full redesign makes sense when",
        items: [
          "The platform or CMS is blocking the team",
          "The brand or offer has fundamentally changed",
          "Site structure no longer matches how customers buy",
          "Accessibility or performance problems are baked into templates",
        ],
      },
      right: {
        label: "Iterative improvement is better when",
        items: [
          "The site broadly works but specific pages underperform",
          "Organic traffic is strong and concentrated on stable URLs",
          "The main issue is copy, offers or calls to action",
          "Budget or time would force a rushed relaunch",
        ],
      },
    },
    {
      type: "p",
      text: "If the evidence points to iteration, a research-led programme of [UX and conversion rate optimisation](/blog/ux-conversion-rate-optimisation) may deliver more for less risk than a relaunch.",
    },

    { type: "h2", text: "Benchmark the current site before touching it" },
    {
      type: "p",
      text: "You cannot measure a redesign's success without a before picture, and you cannot capture it once the old site has gone. Record at least three months of data, ideally a full year if seasonality is strong.",
    },
    {
      type: "ul",
      items: [
        "**Traffic and conversions** by channel, device and landing page, including conversion rates for each key goal.",
        "**Search performance** from Google Search Console: clicks, impressions and queries for your top pages.",
        "**Indexed pages and backlinks**, so you know which URLs carry external authority.",
        "**Speed and stability** from field data, plus a crawl of the full site with status codes, titles and internal links.",
        "**Qualitative input** — sales and support teams' list of the questions prospects ask that the site fails to answer.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Save a crawl you can reopen later",
      text: "Export the full crawl of the old site and keep it. After launch it becomes the list of URLs you test redirects against, and the reference for titles and descriptions you may want to carry over.",
    },

    { type: "h2", text: "Content inventory and audit" },
    {
      type: "p",
      text: "Nielsen Norman Group distinguishes the two steps neatly: an inventory catalogues every page and asset, while an audit evaluates the quality of what the inventory lists. For a redesign you need both. The inventory should capture each URL, its title, owner, topic, format, last-updated date and key metadata; the audit adds a quality rating and a decision.",
    },
    {
      type: "table",
      caption: "Audit decisions and what they mean for the new site",
      head: ["Decision", "When to use it", "Effect on URLs"],
      rows: [
        ["Keep", "Accurate, performing content that fits the new structure", "Keep the URL unchanged if at all possible"],
        ["Revise", "Valuable topic, but outdated or weak content", "Keep the URL; rewrite the page"],
        ["Merge", "Several thin pages covering one topic", "Redirect each to the consolidated page"],
        ["Remove", "Obsolete, with no traffic, links or purpose", "Return 404 or 410, or redirect if a close equivalent exists"],
      ],
    },
    {
      type: "p",
      text: "Resist the urge to change URLs for cosmetic reasons. Every unchanged URL is one less redirect to maintain and one less signal for search engines to reprocess. Where the structure genuinely needs to change, plan it deliberately using the principles in our guide to [website architecture and internal linking](/blog/website-architecture-internal-linking).",
    },

    { type: "h2", text: "URL mapping and 301 redirects" },
    {
      type: "p",
      text: "Google's site-move documentation is explicit that mapping old URLs to new ones is a core step. Build the list of old URLs from your sitemaps, crawl, analytics, server logs and the Links report in Search Console, then pair each one with its closest equivalent on the new site.",
    },
    {
      type: "answer",
      question: "How do I redesign a website without losing SEO?",
      text: "Keep URLs where you can. For every URL that changes, add a server-side permanent redirect (301 or 308) straight to the most relevant new page, not the homepage. Carry over titles, content and internal links for pages that rank, block the staging site from indexing, remove that block at launch, submit the new sitemap and monitor Search Console closely.",
    },
    {
      type: "p",
      text: "Google's guidance includes several details worth building into the plan:",
    },
    {
      type: "ul",
      items: [
        "Use server-side permanent redirects where technically possible; Google treats the target of a permanent redirect as canonical.",
        "Redirect directly to the final destination rather than through chains.",
        "Avoid sending many old URLs to one unrelated page such as the homepage.",
        "Keep redirects in place for as long as possible — generally at least one year.",
        "Update internal links, canonical tags and hreflang to point at the new URLs rather than relying on the redirects.",
      ],
    },
    {
      type: "p",
      text: "Google also notes that permanent redirects do not cause a loss in PageRank, so a correctly redirected page should not be penalised for moving. What does cause losses is redirects that are missing, temporary, chained, or pointed at irrelevant pages.",
    },

    { type: "h2", text: "Stakeholders, staging and QA" },
    {
      type: "p",
      text: "Redesigns stall when decisions arrive late or from people who were not involved earlier. Name a single decision-maker for each area — brand, content, technical, legal — and agree review points in advance: sitemap and wireframes, key templates, then full content on staging. Feedback after content sign-off should be logged for a post-launch iteration rather than added to the launch scope.",
    },
    {
      type: "p",
      text: "The staging site needs protecting from search engines. Google recommends adding a `noindex` rule in the HTML or HTTP headers of any temporary test hostname, and warns that blocks such as a robots.txt disallow or `noindex` used while building must be removed before the move. Password protection is a sensible extra layer.",
    },
    {
      type: "steps",
      title: "Staging QA in four passes",
      items: [
        { title: "Content", text: "Every page from the audit exists, copy is final, and no stray test text remains." },
        { title: "Function", text: "Forms submit and arrive, integrations fire, search and filters work, and error pages behave." },
        { title: "Quality", text: "Check accessibility, mobile layouts and speed on key templates — our [accessibility guide](/blog/web-accessibility-guide) lists practical checks." },
        { title: "Search", text: "Titles, descriptions, canonicals, structured data and the redirect map are tested against the saved crawl." },
      ],
    },

    { type: "h2", text: "Launch checklist and post-launch monitoring" },
    {
      type: "ol",
      items: [
        "Schedule launch early in the week, outside peak season, with developers available for several days afterwards.",
        "Deploy redirects at the same moment as the new site, then test the full list of old URLs and confirm each returns a single 301 to the right page.",
        "Remove staging `noindex` tags, robots.txt blocks and password protection; check the live robots.txt with our [robots.txt validator](/tools/robots-txt-validator).",
        "Submit the new XML sitemap in Search Console and validate it with the [sitemap validator](/tools/sitemap-validator).",
        "Confirm analytics, consent tools and conversion tracking record correctly before advertising traffic resumes.",
      ],
    },
    {
      type: "p",
      text: "Then monitor. Google warns site owners to expect temporary ranking fluctuation during a move, and says it may take a few weeks or more for a medium-sized site's new URLs to replace the old ones in results. Check Search Console's indexing and crawl reports daily for the first fortnight, watch for 404s on URLs you missed, and compare traffic and conversions against your benchmark at four and twelve weeks. A drop confined to specific pages usually points to a redirect or content gap you can fix.",
    },
  ],
  faqs: [
    {
      question: "How long does a website redesign take?",
      answer:
        "For a typical business site, plan on a few months from discovery to launch; larger sites with complex content or integrations take longer. Content production and stakeholder approvals, not design or development, are the most common causes of delay.",
    },
    {
      question: "Will a redesign hurt my Google rankings?",
      answer:
        "It can cause temporary fluctuation, and it can cause lasting losses if URLs change without proper redirects or valuable content is removed. With unchanged URLs where possible, a complete 301 redirect map and careful monitoring, most sites recover quickly and often improve.",
    },
    {
      question: "Should I change my URL structure during a redesign?",
      answer:
        "Only if the current structure causes real problems, such as confusing hierarchy or unreadable parameters. Every changed URL adds redirect work and a period of reprocessing. If you do change it, map every URL individually rather than using broad redirect rules alone.",
    },
    {
      question: "How long should I keep 301 redirects after a redesign?",
      answer:
        "Google advises keeping redirects for as long as possible and generally for at least one year. In practice, keep them indefinitely for URLs that have external backlinks, since other sites rarely update their links.",
    },
  ],
  conclusion: [
    "A good website redesign is a managed change, not a fresh start. Benchmark what you have, decide deliberately what to keep, protect every URL that carries value, and treat launch as the start of a monitoring period rather than the finish line.",
    "If you are planning a redesign and want it handled end to end, our [website development team](/services/website-development) manages the build, migration and redirects, working with our [SEO specialists](/services/seo) so visibility is protected throughout.",
  ],
  sources: [
    { title: "Site moves with URL changes", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" },
    { title: "Redirects and Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/301-redirects" },
    { title: "Moving a site without URL changes", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-no-url-changes" },
    { title: "Content Inventory and Auditing 101", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/content-audits/", date: "2020-09-27" },
  ],
  related: ["technical-seo-audit-framework", "website-architecture-internal-linking", "high-converting-business-website", "web-accessibility-guide"],
  services: ["website-development", "seo"],
  tools: ["robots-txt-validator", "sitemap-validator", "seo-meta-preview"],
};
