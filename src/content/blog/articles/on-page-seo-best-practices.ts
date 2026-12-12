import type { Article } from "../types";

export const article: Article = {
  slug: "on-page-seo-best-practices",
  title: "On-Page SEO Best Practices for Modern Websites",
  metaTitle: "On-Page SEO Best Practices: A Page-by-Page Guide",
  metaDescription:
    "Practical on-page SEO: titles, meta descriptions, headings, URLs, body copy, image alt text, in-page links and E-E-A-T signals, based on Google's guidance.",
  excerpt:
    "What Google actually documents about titles, descriptions, headings, URLs, copy, images and links — and how to apply it to a single page without falling for old myths.",
  category: "SEO",
  primaryKeyword: "on-page seo best practices",
  relatedKeywords: [
    "how to optimise a page for seo",
    "how long should a title tag be",
    "does heading order matter for seo",
    "how to write alt text for seo",
    "on-page seo checklist for service pages",
    "is e-e-a-t a ranking factor",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Google builds title links from several sources, including the title element, the main visible heading and anchor text, so keep them consistent with each other.",
    "Meta descriptions are not a ranking lever; Google uses them only sometimes, so write them as an accurate pitch for the click.",
    "There is no ideal word count, heading count or keyword density; Google states that length alone does not matter for ranking.",
    "On-page trust comes from showing who wrote the page, how it was produced and why it exists — Google says trust is the most important part of E-E-A-T.",
  ],
  intro: [
    "On-page SEO is the part of search optimisation you control most directly: the words, markup and media on a single URL. It is also the part most cluttered by folklore. Writers still count keyword repetitions, cap headings at a magic number or agonise over whether an H3 may follow an H1.",
    "Google has published fairly specific guidance on each page element, and much of it contradicts those habits. This article goes through the elements one at a time, says what Google's documentation supports, and turns it into checks you can run on any page. Site-wide concerns such as crawling, hierarchy and rendering are covered elsewhere and linked where relevant.",
  ],
  body: [
    { type: "h2", text: "What on-page SEO covers" },
    {
      type: "answer",
      question: "What is on-page SEO?",
      text: "On-page SEO is the practice of making an individual web page clear to both people and search engines: a descriptive title and heading, an accurate meta description, a readable URL, useful body copy written in the searcher's language, described images, helpful links to related pages and visible evidence of who is behind the content and why it can be trusted.",
    },
    {
      type: "p",
      text: "It assumes the page can already be crawled and indexed. If you are not sure, run through the [technical SEO audit framework](/blog/technical-seo-audit-framework) first; perfect copy on a blocked page achieves nothing. It also assumes you have chosen the right query for the page — [keyword research and search intent](/blog/keyword-research-search-intent) covers that decision.",
    },

    { type: "h2", text: "Title elements and title links" },
    {
      type: "p",
      text: "The `<title>` element remains the single most visible piece of on-page text in search results, but it is not the only input. Google documents that it generates title links from the title element, the main visual title, heading elements such as the H1, `og:title`, prominently styled text, anchor text on the page, text in links pointing to the page and `WebSite` structured data. When those disagree, Google may pick something other than what you wrote.",
    },
    {
      type: "ul",
      items: [
        "**Make it unique.** Google warns against boilerplate titles and long titles that vary by only one detail across pages.",
        "**Describe, then brand.** On inner pages, Google suggests putting just the site name at the start or end, separated by a delimiter.",
        "**Front-load meaning.** Google sets no length limit but truncates title links to fit the device width, so put the distinguishing words first.",
        "**Repeat nothing.** Google notes there is no reason for the same words to appear multiple times in a title.",
      ],
    },
    {
      type: "p",
      text: "Paste draft titles into our [title tag checker](/tools/title-tag-checker) to see how they are likely to truncate before you publish. Remember that changes appear only after Google recrawls the page, which Google says may take a few days to a few weeks.",
    },

    { type: "h2", text: "Meta descriptions" },
    {
      type: "p",
      text: "Google's snippet documentation says snippets are primarily created from the page content itself, and that the meta description is used sometimes, when it gives a more accurate summary. There is no length limit, though long snippets are truncated. Treat the description as advertising copy for the click rather than a ranking signal.",
    },
    {
      type: "p",
      text: "Write a distinct description for each important page that states what the reader will get and why your page is the right choice. Avoid lists of keywords; Google says those are less likely to be shown. Large catalogue sites may generate descriptions programmatically, which Google explicitly encourages provided the result is human-readable and varied. Our [SEO meta preview tool](/tools/seo-meta-preview) shows the title and description together as a searcher would see them.",
    },

    { type: "h2", text: "Headings and page structure" },
    {
      type: "p",
      text: "Use one clear main heading that matches the page's purpose and mirrors the title. Google's title link guidance suggests making the main title distinctive and the most prominent text on the page, for example the first visible `<h1>`.",
    },
    {
      type: "p",
      text: "Below that, headings exist to make the page scannable. Google's SEO Starter Guide states that heading order does not matter for Search and that there is no ideal number of headings. Semantic order still matters for screen-reader users, so keep a logical hierarchy for accessibility rather than for rankings. A good test: read only the headings and check that they tell the story of the page.",
    },

    { type: "h2", text: "URLs" },
    {
      type: "p",
      text: "Google prefers URLs that contain words useful to people, such as `/services/boiler-repair`, over strings of identifiers. Its Starter Guide also says keywords in domain names or URL paths have hardly any effect beyond appearing in breadcrumbs. Choose short, readable slugs, keep them lowercase and hyphenated, and do not rename existing URLs just to insert a keyword — the redirect risk outweighs any benefit. Directory structure is a site-architecture question, covered in [website architecture and internal linking](/blog/website-architecture-internal-linking).",
    },

    { type: "h2", text: "Body copy that matches the query" },
    {
      type: "p",
      text: "Search Essentials asks you to use the words people would use to look for your content and to place them in prominent locations such as the title, main heading, alt text and link text. That is the whole of the “keyword placement” rule. Beyond it, Google's Starter Guide says there is no magical word count target and that length alone does not matter for ranking.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Density is a diagnostic, not a target",
      text: "Google's spam policies list repeating the same words or phrases so often that it sounds unnatural as keyword stuffing. Use a [keyword density analyser](/tools/keyword-density-analyzer) only to spot accidental over-repetition, never to hit a percentage.",
    },
    {
      type: "p",
      text: "Practical checks for copy: answer the core question in the first screen, cover the follow-up questions a buyer would ask next, use specifics (prices, timescales, process steps) instead of adjectives, and keep sentences readable. Our [content readability checker](/tools/content-readability-checker) flags long sentences and dense passages. Writing passages that AI systems can extract cleanly is a related skill, covered in [building content that AI search systems can understand](/blog/content-for-ai-search-systems).",
    },

    { type: "h2", text: "Images, alt text and filenames" },
    {
      type: "p",
      text: "Google calls alt text the most important attribute for giving it information about an image. It also recommends descriptive filenames and placing images near relevant text so their subject can be understood from context.",
    },
    {
      type: "table",
      caption: "Alt text and filename examples, after Google's image guidance",
      head: ["Element", "Weak", "Better"],
      rows: [
        ["Alt text", "Missing, or “boiler boiler repair boiler service London”", "“Engineer replacing a pressure valve on a combi boiler”"],
        ["Filename", "`IMG00023.jpg`", "`combi-boiler-pressure-valve.jpg`"],
        ["Placement", "Stock image in a sidebar, unrelated to nearby text", "Photo beside the paragraph describing that repair"],
      ],
    },
    {
      type: "p",
      text: "Purely decorative images can carry empty alt attributes so screen readers skip them. Serve responsive images with `srcset` or `<picture>`, and Google advises always including a fallback `src`. Image weight affects loading speed, which is covered in our [Core Web Vitals guide](/blog/core-web-vitals-guide).",
    },

    { type: "h2", text: "Links on the page" },
    {
      type: "p",
      text: "Google describes good anchor text as descriptive, reasonably concise and relevant to both pages. Its test is useful: read the anchor text out of context and check that it still makes sense. “Click here” and “read more” fail; so does an anchor crammed with every related keyword, which Google also advises against.",
    },
    {
      type: "p",
      text: "On a given page, link out to the deeper resources a reader will want next, and link to the commercial page the topic supports. For links you do not vouch for, such as user comments or sponsored placements, Google's Starter Guide recommends `nofollow` or a similar annotation.",
    },

    { type: "h2", text: "Showing E-E-A-T on the page" },
    {
      type: "p",
      text: "Experience, expertise, authoritativeness and trust are not a score you can add to a page. Google's Starter Guide answers the question of whether E-E-A-T is a ranking factor with a plain “No, it's not”, while its helpful-content guidance explains that its systems use a mix of factors to identify content showing these qualities — and that trust is the most important of them.",
    },
    {
      type: "steps",
      title: "Who, How, Why: Google's on-page trust questions",
      items: [
        { title: "Who created it?", text: "Show a byline where readers would expect one, linked to an author or team page describing relevant background." },
        { title: "How was it produced?", text: "Explain your method where it matters: how products were tested, where data came from, whether automation or AI was used." },
        { title: "Why does it exist?", text: "Google calls this perhaps the most important question. The page should exist to help a reader, not mainly to attract search visits." },
      ],
    },
    {
      type: "p",
      text: "For a service business this often means adding real photos of the team, named qualifications or memberships that can be verified, clear contact details and transparent pricing guidance. These help visitors decide as much as they help search systems.",
    },

    { type: "h2", text: "Putting it together: one page, before and after" },
    {
      type: "p",
      text: "Consider a commercial cleaning company whose main service page is titled “Home | Services” with an H1 reading “Welcome”. The page has 150 words of generic copy and a stock photo with no alt text.",
    },
    {
      type: "compare",
      title: "Example service page revision",
      left: {
        label: "Before",
        items: [
          "Title: Home | Services",
          "H1: Welcome",
          "URL: /page?id=12",
          "Copy: generic claims, no process or pricing",
          "No author, no accreditations, no next step",
        ],
      },
      right: {
        label: "After",
        items: [
          "Title: Office Cleaning Contracts in Leeds | BrandName",
          "H1: Office cleaning contracts for Leeds businesses",
          "URL: /services/office-cleaning",
          "Copy: what is included, frequency options, how quotes work",
          "Team photo with alt text, verifiable accreditations, quote form",
        ],
      },
    },
    {
      type: "p",
      text: "Nothing in the revised version is a trick. Each change makes the page clearer to a buyer, and that clarity is what search systems are built to reward.",
    },
  ],
  faqs: [
    {
      question: "How long should a title tag be?",
      answer:
        "Google sets no maximum length for the title element but truncates title links to fit the device width. Keep the distinguishing words at the start and aim for a title that reads completely on a phone; checking a preview before publishing is the simplest safeguard.",
    },
    {
      question: "Does heading order affect rankings?",
      answer:
        "No. Google's SEO Starter Guide says it does not matter for Search if headings are out of order, and there is no ideal number of headings. Keep a logical order anyway, because screen-reader users rely on it to navigate.",
    },
    {
      question: "Should every page have a meta description?",
      answer:
        "Important pages should have a unique, accurate one, because Google sometimes uses it as the snippet. Google builds snippets mostly from page content, so a missing description is not a ranking problem, but a good one can improve how the result reads.",
    },
    {
      question: "Is keyword density still important?",
      answer:
        "No. Google does not set a density target, and repeating words unnaturally is listed as keyword stuffing in its spam policies. Use the searcher's language naturally in the title, main heading and copy, then focus on answering the query well.",
    },
  ],
  conclusion: [
    "On-page SEO rewards clarity and consistency more than technique. When the title, main heading, URL, copy, images and links all describe the same thing in the language your buyers use — and the page shows who stands behind it — you have done most of what Google documents as helpful.",
    "If you would like your key pages reviewed and rewritten to this standard, our [SEO services](/services/seo) cover on-page optimisation as part of every engagement, and our [web development team](/services/website-development) can fix template-level issues across the site.",
  ],
  sources: [
    { title: "SEO Starter Guide", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
    { title: "Influencing your title links in search results", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/title-link" },
    { title: "Control your snippets in search results", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/snippet" },
    { title: "Google image SEO best practices", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/google-images" },
    { title: "Link best practices for Google", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable" },
    { title: "Creating Helpful, Reliable, People-First Content", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
    { title: "Google Search Essentials", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/essentials" },
    { title: "Spam policies for Google web search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
  ],
  related: ["technical-seo-audit-framework", "keyword-research-search-intent", "website-architecture-internal-linking", "content-for-ai-search-systems", "seo-content-strategy"],
  services: ["seo", "website-development"],
  tools: ["title-tag-checker", "seo-meta-preview", "keyword-density-analyzer", "content-readability-checker"],
};
