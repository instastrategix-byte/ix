import type { ServiceDetail } from "./types";

export const service: ServiceDetail = {
  slug: "seo",
  metaTitle: "SEO Services: Technical, Content & AI Search",
  metaDescription:
    "Technical SEO, content strategy and authority building that win the searches your buyers make, in Google and in AI answers. See what is included and how we work.",
  headline: "SEO that earns the searches your buyers actually make",
  standfirst:
    "Technical foundations, content built around real search intent, and the authority signals that get you cited in classic results and AI answers alike.",
  overview: [
    "Most websites do not have a traffic problem so much as a relevance problem. They rank for searches nobody buys from, while the pages that should win commercial queries are thin, slow, buried three clicks deep or competing with each other.",
    "Our SEO work starts from the revenue end: which searches lead to enquiries and sales, which pages should own them, and what is stopping those pages from ranking today. Then we fix the blockers in order of impact, and keep doing it month after month, because search is never finished.",
    "Search has also changed shape. Google's AI Overviews, ChatGPT search and Perplexity now answer many questions directly, and they pick sources using many of the same signals that classic rankings use, plus a few new ones. We plan for both, so the work you pay for today keeps paying off as search changes.",
  ],
  signals: [
    "Organic traffic is flat or falling even though you keep publishing.",
    "You rank for your brand name, but not for the services or products you sell.",
    "Several pages target the same keyword and none of them wins.",
    "A redesign or platform migration cost you rankings you never recovered.",
    "You have no idea whether AI search tools mention or cite your business.",
    "SEO reports show rankings and traffic but never connect to enquiries or revenue.",
  ],
  audience: [
    {
      title: "Service businesses",
      description:
        "Firms that win work through enquiries and need to rank for the services they sell, in the places they sell them.",
    },
    {
      title: "Ecommerce brands",
      description:
        "Stores with category and product pages that should be capturing commercial searches but are held back by crawl, duplication or thin content.",
    },
    {
      title: "B2B and SaaS teams",
      description:
        "Companies with long buying cycles that need content to reach buyers at research stage and earn trust before the sales call.",
    },
    {
      title: "Teams with in-house marketers",
      description:
        "Marketing teams who want a technical partner and a clear roadmap, and are happy to share execution where it makes sense.",
    },
  ],
  notFor: [
    "Businesses that need leads within weeks. SEO usually takes months to compound; paid search is the faster lever.",
    "Anyone looking for guaranteed rankings. Nobody controls Google's results, and agencies that promise positions are a red flag.",
  ],
  deliverables: [
    {
      title: "Technical SEO",
      description: "Make sure search engines can crawl, render and understand every page that matters.",
      items: [
        "Full crawl and indexation audit with prioritised fixes",
        "Core Web Vitals and page-speed diagnosis",
        "Site architecture and internal linking plan",
        "Structured data (schema) implementation",
        "Migration and redesign protection",
      ],
    },
    {
      title: "Content and on-page",
      description: "Pages that match what searchers want and give AI systems clear, quotable answers.",
      items: [
        "Keyword and search-intent research mapped to your funnel",
        "Topic clusters and a 90-day content roadmap",
        "Rewrites of under-performing commercial pages",
        "New pages and articles written or briefed for your team",
        "Title, meta and heading optimisation",
      ],
    },
    {
      title: "Authority and visibility",
      description: "The off-site signals that tell search engines and AI answers you are worth citing.",
      items: [
        "Digital PR and relevant link acquisition (no paid link schemes)",
        "Entity and brand-mention consistency across the web",
        "AI search visibility checks across Google, ChatGPT and Perplexity",
        "Competitor gap analysis",
      ],
    },
    {
      title: "Measurement",
      description: "Reporting that ties search activity to the outcomes your business cares about.",
      items: [
        "Google Search Console and GA4 set-up review",
        "Conversion tracking for organic traffic",
        "Monthly report with commentary and next actions",
        "Quarterly roadmap review",
      ],
    },
  ],
  process: [
    {
      title: "Audit and discovery",
      timing: "Weeks 1–3",
      description:
        "We crawl the site, review Search Console and analytics, interview your team about customers and margins, and benchmark the competitors who actually outrank you.",
      outputs: ["Technical audit", "Keyword and intent map", "Competitor benchmark"],
    },
    {
      title: "Roadmap",
      timing: "Week 3–4",
      description:
        "Every finding is scored by likely impact and effort, then sequenced into a 90-day plan you can see, question and approve.",
      outputs: ["Prioritised 90-day roadmap", "Measurement plan"],
    },
    {
      title: "Fix the foundations",
      timing: "Months 1–3",
      description:
        "Technical blockers come first: indexation, speed, duplication, internal links and schema. Content work starts in parallel on the pages closest to revenue.",
      outputs: ["Technical fixes shipped or ticketed", "Priority page rewrites"],
    },
    {
      title: "Build content and authority",
      timing: "Month 2 onwards",
      description:
        "We publish against the topic clusters in the roadmap and earn mentions and links from sites your buyers already trust.",
      outputs: ["New content each month", "Authority campaign"],
    },
    {
      title: "Measure and iterate",
      timing: "Every month",
      description:
        "We report on what moved and why, drop what is not working and re-plan each quarter against the data.",
      outputs: ["Monthly report", "Quarterly roadmap refresh"],
    },
  ],
  metrics: [
    { name: "Organic conversions", why: "Enquiries, sign-ups or sales from organic search: the number that pays for SEO." },
    { name: "Non-brand clicks", why: "Clicks from searches that do not include your name show whether you are reaching new buyers." },
    { name: "Visibility for priority terms", why: "Average position and share of impressions for the queries mapped to revenue pages." },
    { name: "Indexed priority pages", why: "Pages that are not indexed cannot rank. We track coverage of the pages that matter." },
    { name: "AI answer citations", why: "Whether AI Overviews, ChatGPT and Perplexity mention or link to you for your core topics." },
    { name: "Core Web Vitals pass rate", why: "Slow or unstable pages lose both rankings and conversions." },
  ],
  engagements: [
    {
      name: "SEO audit and roadmap",
      description:
        "A one-off technical and content audit with a prioritised plan your team or another agency can execute.",
      timeline: "3–4 weeks",
      bestFor: "Teams with in-house capacity, or anyone who wants a clear diagnosis first.",
    },
    {
      name: "Ongoing SEO",
      description:
        "Audit, roadmap and monthly execution across technical, content and authority, with reporting and a named strategist.",
      timeline: "Monthly, with a 6-month initial term",
      bestFor: "Businesses that want SEO run end to end.",
    },
    {
      name: "Migration support",
      description:
        "Redirect mapping, pre-launch checks and post-launch monitoring for a redesign, re-platform or domain change.",
      timeline: "Around the launch date, usually 4–8 weeks",
      bestFor: "Anyone about to change URLs, platforms or domains.",
    },
  ],
  stack: ["Google Search Console", "GA4", "Screaming Frog", "Ahrefs", "Semrush", "PageSpeed Insights", "Bing Webmaster Tools", "Looker Studio"],
  faqs: [
    {
      question: "How long does SEO take to work?",
      answer:
        "Technical fixes can show up within weeks once pages are recrawled. Content and authority work usually takes three to six months to show a clear trend, and longer in competitive markets. We set expectations per keyword group in the roadmap rather than promising a single date.",
    },
    {
      question: "Can you guarantee first-page rankings?",
      answer:
        "No, and you should be wary of anyone who does. Google's results depend on hundreds of factors outside any agency's control. What we commit to is the work, the reasoning behind it and transparent reporting on what it achieves.",
    },
    {
      question: "Do you write the content, or do we?",
      answer:
        "Either. We can write everything, brief your writers, or split it, for example with us handling commercial pages while your team writes thought leadership. Every piece is checked against the brief and search intent before it goes live.",
    },
    {
      question: "How is SEO different now that AI search exists?",
      answer:
        "The foundations are the same: crawlable pages, clear answers, genuine expertise and trusted mentions. What has changed is format and measurement. We structure content so AI systems can quote it accurately and track citations in AI answers alongside classic rankings.",
    },
    {
      question: "Do you build links?",
      answer:
        "We earn them through digital PR, useful assets and relationships with relevant publications. We do not buy links or use private blog networks, because they break Google's spam policies and can get a site penalised.",
    },
    {
      question: "What do you need from us to start?",
      answer:
        "Access to Google Search Console, GA4 and your CMS, a conversation about your customers and margins, and a named contact who can approve changes. Developer access helps for technical fixes but is not essential.",
    },
  ],
  relatedServices: ["local-seo", "website-development", "ecommerce"],
  tools: ["title-tag-checker", "schema-generator", "robots-txt-validator", "sitemap-validator", "keyword-cluster-builder"],
  guides: ["seo-strategy-for-businesses", "technical-seo-audit-framework", "keyword-research-search-intent", "seo-reporting-and-measurement"],
};
