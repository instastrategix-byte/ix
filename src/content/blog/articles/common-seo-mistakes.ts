import type { Article } from "../types";

export const article: Article = {
  slug: "common-seo-mistakes",
  title: "Common SEO Mistakes That Prevent Organic Growth",
  metaTitle: "Common SEO Mistakes: Symptoms, Causes and Fixes",
  metaDescription:
    "A diagnostic guide to SEO mistakes that stall growth — wrong intent, cannibalisation, unredirected migrations, thin pages at scale — with symptom, cause and fix.",
  excerpt:
    "The strategic and execution errors that most often hold back organic growth, each laid out as a symptom you can spot, the cause behind it and the fix that resolves it.",
  category: "SEO",
  primaryKeyword: "common seo mistakes",
  relatedKeywords: [
    "why is my website not getting organic traffic",
    "keyword cannibalisation fix",
    "lost traffic after website migration",
    "programmatic seo thin content risk",
    "seo traffic but no conversions",
    "seo mistakes to avoid",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Diagnose from symptoms: the same traffic drop can have very different causes, and the fix depends on which one applies.",
    "Matching the dominant intent of a query matters more than any on-page tweak.",
    "Site migrations without a complete URL redirect map are one of the fastest ways to lose established organic traffic.",
    "Mass-produced near-duplicate pages risk breaching Google's scaled content and doorway policies rather than expanding reach.",
    "Traffic that never converts is a strategy mistake, not a success with a sales problem.",
  ],
  intro: [
    "When organic growth stalls, teams usually reach for more of the same: more content, more links, more keywords in titles. But most plateaus have a specific cause, and adding volume on top of it rarely helps. A page targeting the wrong intent will not rank better by getting longer; a migration that broke thousands of URLs will not recover because the blog is busier.",
    "This article is built as a diagnostic reference. Each mistake is described the way you will first encounter it — as a symptom in Search Console or analytics — followed by its usual cause and the fix. Start with the symptom that matches what you are seeing.",
  ],
  body: [
    { type: "h2", text: "How to diagnose before you fix" },
    {
      type: "flow",
      title: "A diagnostic loop",
      items: ["Observe the symptom", "Isolate affected pages", "Identify the cause", "Apply one fix", "Verify in data"],
    },
    {
      type: "p",
      text: "The isolation step is the one most often skipped. Is the drop site-wide or confined to one template? Brand or non-brand? One country or device? A loss concentrated in a single page group almost always has a specific cause; a gradual, even decline across everything points to competition, demand changes or quality. Our guide to [SEO reporting and measurement](/blog/seo-reporting-and-measurement) explains how to segment data so this step takes minutes rather than days.",
    },
    {
      type: "answer",
      question: "Why is my website not getting any organic traffic?",
      text: "The usual causes, in order of how often to check them: important pages are not indexed because of a noindex tag, robots.txt rule or canonical conflict; pages target queries whose intent they do not match; content is too similar to what already ranks to be worth showing; or the site has too few relevant links and mentions to compete. Search Console's Page indexing report is the place to start.",
    },

    { type: "h2", text: "Mistake 1: Targeting the wrong search intent" },
    {
      type: "table",
      head: ["Symptom", "Cause", "Fix"],
      rows: [
        ["A carefully optimised page sits on page two or three for its main query and never moves", "The page format does not match what searchers want — for example a service page targeting a query where every result is a how-to guide", "Search the query, note the dominant page type in the top results, and either rebuild the page to match or target a different query with this page"],
      ],
    },
    {
      type: "p",
      text: "Intent mismatch is the most expensive mistake because it is invisible on the page itself. Title, headings and copy can all be impeccable. The results page is the only reliable evidence: if it shows comparison lists, a single vendor's product page is unlikely to break in. Our guide to [keyword research and search intent](/blog/keyword-research-search-intent) covers how to classify intent before writing.",
    },

    { type: "h2", text: "Mistake 2: Keyword cannibalisation" },
    {
      type: "table",
      head: ["Symptom", "Cause", "Fix"],
      rows: [
        ["Search Console shows two or more of your URLs alternating for the same query, and neither ranks well", "Several pages answer the same question, so signals such as links and relevance are split between them", "Choose the strongest page, merge useful content into it, 301-redirect the others and update internal links to point at the survivor"],
      ],
    },
    {
      type: "p",
      text: "Cannibalisation is not simply two pages mentioning the same phrase — a service page and a guide can legitimately share vocabulary while serving different intents. It becomes a problem when the pages would satisfy the same searcher. To confirm, filter Search Console's Performance report by the query and switch to the Pages tab. Prevention lives in planning: a cluster map that assigns one intent to one URL, as described in [website architecture and internal linking](/blog/website-architecture-internal-linking), stops duplicates being commissioned in the first place.",
    },

    { type: "h2", text: "Mistake 3: Migrating without a redirect map" },
    {
      type: "table",
      head: ["Symptom", "Cause", "Fix"],
      rows: [
        ["Organic traffic falls sharply within weeks of a redesign, re-platform or domain change; Search Console shows a spike in 404s", "Old URLs were removed or changed without permanent redirects to their equivalents, or many were redirected to the homepage", "Rebuild the old-to-new URL map from crawls, analytics, sitemaps and backlink data, and add one-hop 301s to the most relevant new pages"],
      ],
    },
    {
      type: "p",
      text: "Google's [site move documentation](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) sets out the safeguards: map every old URL to its new counterpart, use server-side permanent redirects, avoid chains, and do not send many old URLs to an unrelated destination such as the new homepage. It advises keeping redirects in place for at least a year and warns that some ranking fluctuation is normal during a move — medium-sized sites can take a few weeks or more to settle. What is not normal is a sustained loss concentrated on URLs that no longer resolve.",
    },
    {
      type: "callout",
      tone: "tip",
      title: "Keep the old crawl",
      text: "Crawl the old site and export its sitemap before launch day. If something goes wrong, that list is the only reliable record of what needs redirecting. Our [website redesign guide](/blog/website-redesign-guide) covers the full pre-launch checklist.",
    },

    { type: "h2", text: "Mistake 4: Publishing thin pages at scale" },
    {
      type: "table",
      head: ["Symptom", "Cause", "Fix"],
      rows: [
        ["Thousands of templated pages are live, but most sit in “Crawled – currently not indexed” or receive no clicks", "Location, product or keyword-variation pages that differ only by a swapped term and add nothing unique", "Keep only pages backed by genuinely distinct data or service; consolidate or remove the rest, and noindex any kept purely for users"],
      ],
    },
    {
      type: "p",
      text: "Programmatic pages are not inherently a problem — a catalogue with real stock data for each item is programmatic. The risk is volume without substance. Google's spam policies define scaled content abuse as generating many pages primarily to manipulate rankings, whether by automation, people or both, and describe doorway abuse as creating sites or pages to rank for specific, similar queries that lead users to less useful intermediate pages.",
    },
    {
      type: "p",
      text: "Google has been explicit about its intent here. After its March 2024 core update and the accompanying spam policy changes completed, it reported that searchers were seeing 45% less low-quality, unoriginal content in results — more than the 40% reduction it had originally projected. A useful test before publishing any template: would each page still be worth visiting if search engines did not exist?",
    },

    { type: "h2", text: "Mistake 5: Ignoring what happens after the click" },
    {
      type: "table",
      head: ["Symptom", "Cause", "Fix"],
      rows: [
        ["Organic sessions grow steadily but leads, sales or sign-ups from organic stay flat", "Content attracts readers with no buying need, or pages offer no relevant next step", "Re-score topics by business value, add stage-appropriate calls to action and link informational pages to the relevant commercial ones"],
      ],
    },
    {
      type: "p",
      text: "This is a strategic mistake disguised as a success. Teams celebrate traffic, leadership sees no revenue, and SEO budgets are cut. Check which landing pages actually start converting journeys, then compare their topics with what you are commissioning. Our [SEO content strategy](/blog/seo-content-strategy) guide explains how to choose topics by business value, and the [conversion rate calculator](/tools/conversion-rate-calculator) helps compare organic landing pages on equal terms.",
    },

    { type: "h2", text: "Quick checks for smaller execution errors" },
    {
      type: "p",
      text: "Some mistakes are less strategic but just as damaging, and most can be found in an afternoon.",
    },
    {
      type: "table",
      caption: "Execution mistakes and their fixes",
      head: ["Mistake", "How to spot it", "Fix"],
      rows: [
        ["A `noindex` tag left on after launch", "URL Inspection shows “Excluded by ‘noindex’ tag” on key pages", "Remove it from the template or HTTP header and request indexing"],
        ["Staging robots.txt rules copied to production", "Priority URLs blocked when tested against robots.txt", "Correct the file; test with our [robots.txt validator](/tools/robots-txt-validator)"],
        ["Writing to a target word count", "Padded introductions and repeated points", "Google says it has no preferred word count; cut to what answers the question"],
        ["Changing dates without changing content", "Modified dates update but pages are unchanged", "Google's guidance warns against this; update dates only after substantive edits"],
        ["Keyword-stuffed titles and anchors", "Titles that repeat a phrase or read unnaturally", "Write for people; check titles with our [title tag checker](/tools/title-tag-checker)"],
      ],
    },
    {
      type: "p",
      text: "For a systematic sweep of crawl and indexing problems, follow our [technical SEO audit framework](/blog/technical-seo-audit-framework).",
    },
  ],
  faqs: [
    {
      question: "How long does it take to recover from an SEO mistake?",
      answer:
        "It depends on the mistake. Removing an accidental noindex can show results within days of Google recrawling the pages. Recovering from a broken migration or from widespread low-quality pages usually takes months, because Google has to recrawl and reassess large parts of the site.",
    },
    {
      question: "Is duplicate content a penalty?",
      answer:
        "No. Google's SEO Starter Guide says duplicate content on your own site is not a spam policy violation, though it can be a poor experience for users. It does split signals and lets Google choose which version to show, so consolidating duplicates is still worthwhile.",
    },
    {
      question: "How do I know if my pages are cannibalising each other?",
      answer:
        "In Search Console's Performance report, filter by the query and open the Pages tab. If two or more of your URLs regularly appear and swap positions for the same query, and they answer the same question, they are competing. Merge them into one stronger page.",
    },
    {
      question: "Can too many pages hurt SEO?",
      answer:
        "Page count itself is not the issue. Large numbers of thin, near-duplicate or unhelpful pages can waste crawling, dilute internal links and, if produced mainly to manipulate rankings, breach Google's scaled content policy. A smaller set of genuinely useful pages is usually stronger.",
    },
  ],
  conclusion: [
    "Most organic plateaus trace back to a handful of causes: pages built for the wrong intent, pages competing with each other, URLs lost in a migration, templates producing pages nobody needs, or traffic that was never likely to buy. Diagnose from the symptom, isolate the affected pages and fix one cause at a time, and you will learn more than any volume-led plan can teach.",
    "If you suspect one of these mistakes is holding your site back, our [SEO team](/services/seo) can diagnose the cause and plan the fix, or you can [contact us](/contact) for an initial review.",
  ],
  sources: [
    { title: "Site moves with URL changes", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" },
    { title: "Redirects and Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/301-redirects" },
    { title: "Spam policies for Google web search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
    { title: "What web creators should know about our March 2024 core update and new spam policies", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2024/03/core-update-spam-policies", date: "2024-03-05" },
    { title: "New ways we're tackling spammy, low-quality content on Search", publisher: "Google (The Keyword)", url: "https://blog.google/products/search/google-search-update-march-2024/", date: "2024-03-05" },
    { title: "Creating helpful, reliable, people-first content", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
    { title: "SEO Starter Guide", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
  ],
  related: ["technical-seo-audit-framework", "keyword-research-search-intent", "website-redesign-guide", "seo-content-strategy"],
  services: ["seo"],
  tools: ["robots-txt-validator", "title-tag-checker", "conversion-rate-calculator"],
};
