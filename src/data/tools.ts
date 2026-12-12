import {
  Search,
  Heading,
  Network,
  Percent,
  Braces,
  Bot,
  FileCode2,
  Link2,
  TrendingUp,
  MousePointerClick,
  Target,
  BookOpenText,
  type LucideIcon,
} from "lucide-react";
import type { FAQItem } from "@/types";

export type ToolCategory = "SEO" | "Content" | "Technical SEO" | "Analytics & Ads";

export const toolCategories: ToolCategory[] = ["SEO", "Content", "Technical SEO", "Analytics & Ads"];

export type ToolLink = { label: string; href: string };

export type Tool = {
  slug: string;
  name: string;
  /** One line for directory cards. */
  summary: string;
  /** Hero description on the tool page. */
  description: string;
  metaTitle: string;
  metaDescription: string;
  category: ToolCategory;
  icon: LucideIcon;
  keywords: string[];
  /** Bento size in the directory. */
  size: "lg" | "md" | "sm";
  /** Short, factual notes on how the tool reaches its results. */
  method: string[];
  faqs: FAQItem[];
  related: string[];
  services: ToolLink[];
  articles: ToolLink[];
};

const ARTICLES = {
  technicalSeo: { label: "Technical SEO: A Practical Website Audit Framework", href: "/blog/technical-seo-audit-framework" },
  googleAds: { label: "Performance Marketing and ROI", href: "/blog/performance-marketing-roi" },
  cro: { label: "Website UX and Conversion Rate Optimisation", href: "/blog/ux-conversion-rate-optimisation" },
  onPage: { label: "On-Page SEO Best Practices for Modern Websites", href: "/blog/on-page-seo-best-practices" },
  keywords: { label: "Keyword Research and Search Intent", href: "/blog/keyword-research-search-intent" },
  structuredData: { label: "Structured Data and Its Role in Search", href: "/blog/structured-data-guide" },
  metrics: { label: "Digital Marketing Metrics That Matter", href: "/blog/digital-marketing-metrics" },
  content: { label: "SEO Content Strategy That Attracts Qualified Traffic", href: "/blog/seo-content-strategy" },
};
const SERVICES = {
  seo: { label: "SEO services", href: "/services/seo" },
  localSeo: { label: "Local SEO", href: "/services/local-seo" },
  web: { label: "Website development", href: "/services/website-development" },
  ads: { label: "Google Ads management", href: "/services/google-ads" },
  email: { label: "Email marketing", href: "/services/email-marketing" },
  ecommerce: { label: "E-commerce growth", href: "/services/ecommerce" },
};

export const tools: Tool[] = [
  {
    slug: "seo-meta-preview",
    name: "SEO Meta Preview",
    summary: "See your title, description and URL as a Google-style result and a social share card.",
    description:
      "Write your page title, meta description and URL, then see how they are likely to appear in a Google-style result and on social platforms — with length guidance and ready-to-paste meta tags.",
    metaTitle: "SEO Meta Preview Tool – Google Snippet & Social Card Preview",
    metaDescription:
      "Free SEO meta preview: see your title tag and meta description as a Google-style snippet and social card, with pixel-width and character guidance.",
    category: "SEO",
    icon: Search,
    keywords: ["serp preview", "meta description", "open graph", "snippet"],
    size: "lg",
    method: [
      "Widths are calculated from Arial glyph metrics: titles at 20px against a ~600px limit, descriptions at 14px against ~920px.",
      "Truncation happens at the last whole word that fits, followed by an ellipsis, mirroring how Google shortens snippets.",
      "Google may rewrite titles and descriptions, so treat the preview as a close estimate, not a guarantee.",
    ],
    faqs: [
      { question: "Is this exactly how Google will show my page?", answer: "No tool can guarantee that. Google rewrites a share of titles and often builds descriptions from page content. The preview uses real Arial font metrics to estimate width and truncation, which is how the visible snippet is constrained." },
      { question: "How long should a meta description be?", answer: "There is no fixed limit, but descriptions over roughly 920 pixels (around 155–160 characters) are commonly cut on desktop. Put the most important information first." },
      { question: "Why does the social card look different on some platforms?", answer: "Each platform crops images and text differently and caches previews. The card here shows the Open Graph fields you would publish; after changing tags, use each platform's own debugger to refresh its cache." },
    ],
    related: ["title-tag-checker", "schema-generator", "content-readability-checker"],
    services: [SERVICES.seo, SERVICES.web],
    articles: [ARTICLES.onPage, ARTICLES.technicalSeo],
  },
  {
    slug: "title-tag-checker",
    name: "Title Tag Checker",
    summary: "Measure title length in pixels, spot truncation and get rewrites built from your own words.",
    description:
      "Check a title tag's character count and estimated pixel width, see where it is likely to be cut off, and get improvement suggestions built only from the words you entered.",
    metaTitle: "Title Tag Checker – Pixel Width, Length & Truncation Test",
    metaDescription:
      "Check your title tag length in characters and estimated pixels, see likely truncation, and get keyword, brand and repetition suggestions.",
    category: "SEO",
    icon: Heading,
    keywords: ["title length", "pixel width", "truncation", "title tag"],
    size: "md",
    method: [
      "Pixel width is the sum of each character's Arial advance width at 20px (kerning ignored).",
      "The ~600px desktop limit and 30–60 character range are widely used guidance, not official Google rules.",
      "Suggestions only rearrange, trim or de-duplicate your own words. Review them before use.",
    ],
    faqs: [
      { question: "Why measure pixels rather than characters?", answer: "Google cuts titles by display width, not character count. “WWW” is about four times wider than “iii”, so two 60-character titles can truncate at very different points." },
      { question: "Should my brand be in every title?", answer: "It is optional. Google often adds the site name itself. If you include it, putting it at the end usually leaves the descriptive part visible." },
      { question: "Will a longer title hurt rankings?", answer: "Length is not a ranking factor on its own. The risk of a long title is that the cut-off part — possibly your key message — is never seen." },
    ],
    related: ["seo-meta-preview", "keyword-density-analyzer", "keyword-cluster-builder"],
    services: [SERVICES.seo],
    articles: [ARTICLES.onPage, ARTICLES.keywords],
  },
  {
    slug: "keyword-cluster-builder",
    name: "Keyword Cluster Builder",
    summary: "Group a keyword list into topic clusters with a transparent similarity method, then edit and export.",
    description:
      "Paste a keyword list and group it into clusters using a transparent word-overlap method. Adjust the threshold, rename clusters, move keywords and export the result as CSV.",
    metaTitle: "Keyword Cluster Builder – Free Keyword Grouping Tool (CSV)",
    metaDescription:
      "Group keywords into topic clusters in your browser using a transparent similarity method. Rename, move, and export clusters as CSV.",
    category: "Content",
    icon: Network,
    keywords: ["keyword grouping", "topic clusters", "csv", "content planning"],
    size: "lg",
    method: [
      "Each keyword is lower-cased, stop words are removed and words are lightly stemmed (e.g. “shoes” → “shoe”, “running” → “run”).",
      "Similarity is the Jaccard index: shared stems ÷ all distinct stems across the two keywords.",
      "Keywords are processed shortest first; each joins the cluster it is most similar to on average, if that meets your threshold.",
      "This groups by shared words only. It does not use search-result overlap or search volumes.",
    ],
    faqs: [
      { question: "How is this different from SERP-based clustering?", answer: "SERP clustering groups keywords whose Google results overlap, which needs live search data. This tool groups by shared words, entirely in your browser. It is fast and free, but it will not group synonyms that share no words." },
      { question: "What threshold should I use?", answer: "Around 0.4 is a balanced start. Raise it for tighter, more specific clusters; lower it to merge more loosely related terms." },
      { question: "Is my keyword list uploaded anywhere?", answer: "No. Clustering runs locally in your browser and nothing is sent to a server." },
    ],
    related: ["keyword-density-analyzer", "title-tag-checker", "content-readability-checker"],
    services: [SERVICES.seo],
    articles: [ARTICLES.keywords, ARTICLES.content],
  },
  {
    slug: "keyword-density-analyzer",
    name: "Keyword Density Analyzer",
    summary: "Count words, keyword frequency and repeated phrases in any text.",
    description:
      "Paste your copy to count words, see how often each term and phrase appears, and check target keyword frequency — useful for spotting over-repetition and gaps.",
    metaTitle: "Keyword Density Analyzer – Word Frequency & Phrase Counter",
    metaDescription:
      "Analyse keyword frequency, density and repeated two- to four-word phrases in your content. Runs in your browser; no sign-up.",
    category: "Content",
    icon: Percent,
    keywords: ["word frequency", "n-grams", "phrase counter", "keyword count"],
    size: "md",
    method: [
      "Density = occurrences × words in the term ÷ total words × 100.",
      "Phrases (2–4 words) are counted when they appear at least twice and do not start or end with a stop word.",
      "Target keyword matching is whole-word and case-insensitive; overlapping matches are not double-counted.",
    ],
    faqs: [
      { question: "What is the ideal keyword density?", answer: "There isn't one. Google has said keyword density is not something its systems use as a target. Use this tool to spot unnatural repetition or to confirm a topic is actually covered — not to hit a percentage." },
      { question: "Why are words like “the” missing from the list?", answer: "Common function words are hidden by default because they dominate any text. Tick “Include stop words” to show them. They always count towards the total word count." },
      { question: "How are phrases detected?", answer: "The tool counts every run of two, three and four consecutive words, then lists those that appear at least twice." },
    ],
    related: ["content-readability-checker", "keyword-cluster-builder", "title-tag-checker"],
    services: [SERVICES.seo],
    articles: [ARTICLES.content, ARTICLES.onPage],
  },
  {
    slug: "schema-generator",
    name: "Schema Markup Generator",
    summary: "Generate JSON-LD for Organization, LocalBusiness, Article, Product, Service and FAQ pages.",
    description:
      "Build structured data from your own details for seven common schema.org types. Required fields are validated, empty fields are left out, and you can copy or download the JSON-LD — or validate JSON-LD you already have.",
    metaTitle: "Schema Markup Generator – JSON-LD for 7 Schema Types",
    metaDescription:
      "Generate valid JSON-LD for Organization, LocalBusiness, Article, BlogPosting, Service, Product and FAQPage. Copy, download, and validate JSON syntax.",
    category: "SEO",
    icon: Braces,
    keywords: ["json-ld", "structured data", "schema.org", "rich results"],
    size: "lg",
    method: [
      "Only the values you enter are included — nothing is filled in or invented.",
      "Fields are checked for format (absolute URLs, ISO dates, ISO 4217 currencies, GTIN length, opening-hours syntax).",
      "The validator checks JSON syntax and basic JSON-LD shape (@context and @type). For rich-result eligibility, also test with Google's Rich Results Test.",
    ],
    faqs: [
      { question: "Does adding schema guarantee rich results?", answer: "No. Structured data makes a page eligible for some features, but Google decides whether to show them. The markup must also describe content that is visible on the page." },
      { question: "Can I still use FAQPage markup?", answer: "Yes, it is valid schema.org. Since 2023, however, Google only shows FAQ rich results for well-known government and health websites." },
      { question: "Where do I put the generated code?", answer: "Paste the <script type=\"application/ld+json\"> block into the page's HTML, in the <head> or <body>. One page can contain several blocks." },
    ],
    related: ["seo-meta-preview", "sitemap-validator", "robots-txt-validator"],
    services: [SERVICES.seo, SERVICES.localSeo],
    articles: [ARTICLES.structuredData, ARTICLES.technicalSeo],
  },
  {
    slug: "robots-txt-validator",
    name: "Robots.txt Validator",
    summary: "Lint robots.txt rules and test whether URLs are allowed for a given crawler.",
    description:
      "Paste a robots.txt file to find syntax problems, understand each directive and test URLs against the rules for any user-agent — using the same precedence Google documents.",
    metaTitle: "Robots.txt Validator & Tester – Check Rules and Test URLs",
    metaDescription:
      "Validate robots.txt syntax line by line and test whether a URL is allowed or blocked for Googlebot or any user-agent, following RFC 9309.",
    category: "Technical SEO",
    icon: Bot,
    keywords: ["robots.txt tester", "disallow", "user-agent", "crawl rules"],
    size: "md",
    method: [
      "Parsing follows RFC 9309: consecutive user-agent lines form one group; sitemap lines are independent of groups.",
      "A crawler uses the most specific matching user-agent group (merged if repeated), otherwise the * group.",
      "The longest matching path wins; on a tie between allow and disallow, allow wins. * and $ wildcards are supported.",
      "The tool tests the text you paste. It does not fetch robots.txt from a live site.",
    ],
    faqs: [
      { question: "Does Disallow stop a page from being indexed?", answer: "No. Disallow stops compliant crawlers from fetching the page, but a blocked URL can still be indexed if other pages link to it. To keep a page out of the index, allow crawling and use a noindex meta tag or header." },
      { question: "Does Google follow Crawl-delay?", answer: "No. Google ignores Crawl-delay. Some other crawlers, such as Bingbot, respect it." },
      { question: "Which rule wins when several match?", answer: "The rule with the longest matching path. If an Allow and a Disallow rule are the same length, Allow wins." },
    ],
    related: ["sitemap-validator", "schema-generator", "seo-meta-preview"],
    services: [SERVICES.seo, SERVICES.web],
    articles: [ARTICLES.technicalSeo],
  },
  {
    slug: "sitemap-validator",
    name: "XML Sitemap Validator",
    summary: "Check sitemap XML structure, required tags, URL formats and duplicates.",
    description:
      "Paste or upload an XML sitemap or sitemap index to check that it is well-formed, uses the right namespace, and contains valid, unique URLs and dates — with line numbers for every issue.",
    metaTitle: "XML Sitemap Validator – Check Structure, URLs & Duplicates",
    metaDescription:
      "Validate XML sitemaps and sitemap indexes: well-formedness, namespace, <loc> URLs, lastmod dates, duplicates and protocol limits. Runs in your browser.",
    category: "Technical SEO",
    icon: FileCode2,
    keywords: ["sitemap checker", "xml validation", "sitemap index", "lastmod"],
    size: "md",
    method: [
      "The XML is parsed with a strict well-formedness parser that reports the first fatal error's line and column.",
      "Entries are checked against the sitemaps.org 0.9 protocol: required <loc>, absolute http(s) URLs up to 2,048 characters, W3C dates, changefreq and priority values.",
      "Limits checked: 50,000 URLs and 50 MB uncompressed per file.",
      "URLs are not fetched, so status codes, redirects and noindex tags are not checked.",
    ],
    faqs: [
      { question: "Why does a bare “&” break my sitemap?", answer: "In XML, & begins an entity. A URL like ?a=1&b=2 must be written as ?a=1&amp;b=2 inside <loc>." },
      { question: "Do changefreq and priority matter?", answer: "Google ignores both. They are still valid and other search engines may read them. An accurate <lastmod> is more useful." },
      { question: "Can I validate a gzip-compressed sitemap?", answer: "Decompress it first, then paste or upload the .xml file. The tool reads plain XML text." },
    ],
    related: ["robots-txt-validator", "schema-generator", "seo-meta-preview"],
    services: [SERVICES.seo, SERVICES.web],
    articles: [ARTICLES.technicalSeo],
  },
  {
    slug: "utm-builder",
    name: "UTM Builder",
    summary: "Build consistent campaign URLs with UTM parameters, then copy or export them.",
    description:
      "Create tagged campaign URLs with source, medium, campaign, term and content parameters. Existing query strings are preserved, naming is kept consistent, and every link you build can be exported to CSV.",
    metaTitle: "UTM Builder – Campaign URL Generator with CSV Export",
    metaDescription:
      "Build UTM-tagged campaign URLs for GA4 with consistent naming. Preserves existing parameters, warns about non-standard mediums, and exports to CSV.",
    category: "Analytics & Ads",
    icon: Link2,
    keywords: ["campaign url", "utm parameters", "ga4", "tracking links"],
    size: "md",
    method: [
      "Existing non-UTM query parameters and the #fragment are kept; any existing utm_ parameters are replaced.",
      "Values are percent-encoded. Optional lower-casing and space replacement keep naming consistent, since UTM values are case-sensitive.",
      "Mediums outside GA4's common default-channel values are flagged, because they can be reported as “Unassigned”.",
    ],
    faqs: [
      { question: "Which UTM parameters are required?", answer: "utm_source, utm_medium and utm_campaign are the core three. utm_term and utm_content are optional and help distinguish keywords and ad variants." },
      { question: "Should I use UTMs on internal links?", answer: "No. UTM tags on links within your own site start a new session in many analytics setups and overwrite the original traffic source." },
      { question: "Why lowercase everything?", answer: "Analytics tools treat “Email” and “email” as different values. A single lower-case convention keeps reports clean." },
    ],
    related: ["roi-roas-calculator", "cpc-cpa-calculator", "conversion-rate-calculator"],
    services: [SERVICES.ads, SERVICES.email],
    articles: [ARTICLES.metrics, ARTICLES.googleAds],
  },
  {
    slug: "roi-roas-calculator",
    name: "ROI & ROAS Calculator",
    summary: "Work out ROI, ROAS, profit and break-even ROAS from spend, revenue and costs.",
    description:
      "Enter ad spend, attributed revenue and any other costs to calculate profit, ROI, ROAS and the break-even ROAS you need — with every formula shown.",
    metaTitle: "ROI & ROAS Calculator – Profit, ROAS and Break-Even ROAS",
    metaDescription:
      "Calculate return on ad spend, ROI, profit and break-even ROAS from ad spend, revenue and additional costs. Every formula explained.",
    category: "Analytics & Ads",
    icon: TrendingUp,
    keywords: ["return on ad spend", "roi formula", "break-even roas", "profit"],
    size: "lg",
    method: [
      "ROAS = revenue ÷ ad spend.",
      "Total cost = ad spend + additional costs. Profit = revenue − total cost.",
      "ROI = profit ÷ total cost × 100. Break-even ROAS = total cost ÷ ad spend.",
      "Values that would require dividing by zero are shown as “—” rather than a misleading number.",
    ],
    faqs: [
      { question: "What is the difference between ROI and ROAS?", answer: "ROAS compares revenue to ad spend only. ROI compares profit to all the costs you include. A campaign can have a healthy-looking ROAS and still lose money once product, fulfilment and fees are counted." },
      { question: "What should I include in additional costs?", answer: "Costs caused by the campaign's sales: cost of goods, shipping, payment fees, agency or creative fees. Include whatever you want ROI to account for." },
      { question: "What is a good ROAS?", answer: "It depends on your margins. Your break-even ROAS is the minimum; anything above it is profit on the costs included." },
    ],
    related: ["cpc-cpa-calculator", "conversion-rate-calculator", "utm-builder"],
    services: [SERVICES.ads, SERVICES.ecommerce],
    articles: [ARTICLES.googleAds, ARTICLES.metrics],
  },
  {
    slug: "cpc-cpa-calculator",
    name: "CPC & CPA Calculator",
    summary: "Calculate cost per click, cost per acquisition, CTR and CPM, and plan bids from a target CPA.",
    description:
      "Calculate cost per click, cost per acquisition, CTR, CPM and conversion rate from campaign data — then work backwards from a target CPA to the maximum CPC you can afford.",
    metaTitle: "CPC & CPA Calculator – Cost per Click, Acquisition & Max CPC",
    metaDescription:
      "Calculate CPC, CPA, CTR, CPM and conversion rate from your campaign numbers, and find the maximum CPC for a target CPA.",
    category: "Analytics & Ads",
    icon: MousePointerClick,
    keywords: ["cost per click", "cost per acquisition", "cpm", "max cpc"],
    size: "md",
    method: [
      "CPC = cost ÷ clicks. CPA = cost ÷ conversions. CTR = clicks ÷ impressions × 100. CPM = cost ÷ impressions × 1,000.",
      "Max CPC for a target CPA = target CPA × conversion rate.",
      "Budget forecast: clicks = budget ÷ CPC; conversions = clicks × conversion rate.",
    ],
    faqs: [
      { question: "What is the difference between CPA and cost per conversion?", answer: "They are calculated the same way: cost divided by conversions. Ad platforms may use “cost per conversion” when several conversion actions are counted." },
      { question: "How do I find my maximum CPC?", answer: "Multiply your target CPA by your conversion rate. With a $50 target CPA and a 4% conversion rate, you can pay up to $2.00 per click." },
      { question: "Which inputs are required?", answer: "Only cost plus whichever counts you have. Metrics that need a missing input are shown as “—”." },
    ],
    related: ["roi-roas-calculator", "conversion-rate-calculator", "utm-builder"],
    services: [SERVICES.ads],
    articles: [ARTICLES.googleAds, ARTICLES.metrics],
  },
  {
    slug: "conversion-rate-calculator",
    name: "Conversion Rate Calculator",
    summary: "Calculate conversion rate, its confidence range and the traffic needed to hit a goal.",
    description:
      "Calculate your conversion rate with a 95% confidence range, then find how many visitors you need to reach a target number of conversions — at your current rate or an improved one.",
    metaTitle: "Conversion Rate Calculator – Rate, Confidence Range & Traffic Goals",
    metaDescription:
      "Calculate conversion rate, a 95% Wilson confidence interval, and the visitors needed to reach a conversion target at your current or target rate.",
    category: "Analytics & Ads",
    icon: Target,
    keywords: ["conversion rate formula", "cro", "traffic planning", "confidence interval"],
    size: "sm",
    method: [
      "Conversion rate = conversions ÷ visitors × 100.",
      "The 95% range uses the Wilson score interval, which stays accurate for small samples and rates near 0%.",
      "Required visitors = target conversions ÷ conversion rate, rounded up.",
    ],
    faqs: [
      { question: "What counts as a visitor?", answer: "Use whichever unit your analytics reports consistently — sessions or users — and use the same unit for every comparison." },
      { question: "Why show a confidence range?", answer: "A rate from a small sample is uncertain. 3 conversions from 100 visitors could plausibly reflect a true rate anywhere from about 1% to 8.5%. The range tells you how much to trust the number." },
      { question: "What is a good conversion rate?", answer: "It varies widely by industry, offer, traffic source and what counts as a conversion. Your own historical rate is the most useful benchmark." },
    ],
    related: ["cpc-cpa-calculator", "roi-roas-calculator", "content-readability-checker"],
    services: [SERVICES.web, SERVICES.ecommerce],
    articles: [ARTICLES.cro, ARTICLES.metrics],
  },
  {
    slug: "content-readability-checker",
    name: "Content Readability Checker",
    summary: "Score readability, flag long sentences and paragraphs, and get specific edits.",
    description:
      "Paste your content to measure sentence and paragraph length, calculate four established readability formulas, and highlight complex sentences and repeated words — with suggestions tied to what was found.",
    metaTitle: "Content Readability Checker – Flesch Score, Grade Level & Fixes",
    metaDescription:
      "Check content readability with Flesch Reading Ease, Flesch-Kincaid, Gunning Fog and ARI. Flags long sentences, long paragraphs, passive voice and repeated words.",
    category: "Content",
    icon: BookOpenText,
    keywords: ["flesch reading ease", "grade level", "plain english", "sentence length"],
    size: "md",
    method: [
      "Flesch Reading Ease = 206.835 − 1.015 × (words ÷ sentences) − 84.6 × (syllables ÷ words).",
      "Flesch-Kincaid Grade = 0.39 × (words ÷ sentences) + 11.8 × (syllables ÷ words) − 15.59.",
      "Gunning Fog = 0.4 × (words ÷ sentences + 100 × complex words ÷ words). ARI uses characters per word.",
      "Syllables are counted with a standard English heuristic, so scores are estimates. Formulas are calibrated for English.",
    ],
    faqs: [
      { question: "What readability score should I aim for?", answer: "For general web audiences, a Flesch Reading Ease of 60 or higher (roughly ages 13–15) is a common target. Technical audiences can handle lower scores." },
      { question: "Is readability a ranking factor?", answer: "Google does not use a readability score. Clear writing helps readers understand and act on your content, which is the real goal." },
      { question: "How is passive voice detected?", answer: "The tool looks for a form of “to be” followed by a past participle. It is a pattern match, so some flagged phrases may be fine — review them rather than rewriting automatically." },
    ],
    related: ["keyword-density-analyzer", "title-tag-checker", "seo-meta-preview"],
    services: [SERVICES.seo, SERVICES.web],
    articles: [ARTICLES.content, ARTICLES.onPage],
  },
];

export function getTool(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}
