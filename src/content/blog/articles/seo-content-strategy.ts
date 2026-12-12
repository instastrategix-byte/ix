import type { Article } from "../types";

export const article: Article = {
  slug: "seo-content-strategy",
  title: "SEO Content Strategy That Attracts Qualified Traffic",
  metaTitle: "SEO Content Strategy: Attract Buyers, Not Just Visitors",
  metaDescription:
    "How to plan SEO content that brings qualified buyers: choose topics by business value, match formats to funnel stages, write briefs, and refresh or prune.",
  excerpt:
    "A planning method for content that earns visits from people who might actually buy: scoring topics by business value, choosing formats per buying stage, briefing writers and maintaining what you publish.",
  category: "SEO",
  primaryKeyword: "seo content strategy",
  relatedKeywords: [
    "how to plan seo content that converts",
    "content strategy for b2b seo",
    "what content should i write for seo",
    "how to write a content brief for seo",
    "when to update or delete old blog posts",
    "helpful content guidelines",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Choose topics by how closely they connect to what you sell, not by how many people search for them.",
    "Different buying stages need different formats: explainers, comparisons and decision pages each do one job well.",
    "A good brief defines the reader, the question, the evidence and the next step before anyone writes a word.",
    "Google rewards people-first content regardless of how it is produced, and treats mass-produced pages made to manipulate rankings as spam.",
    "Content needs maintenance: refresh what still matters, merge overlapping pages and retire what serves no one.",
  ],
  intro: [
    "Plenty of company blogs have healthy traffic graphs and empty sales pipelines. The posts rank for broad, curious searches — definitions, trivia, loosely related how-tos — and the people who arrive read one page and leave. Nobody did anything technically wrong; the plan simply optimised for the wrong outcome.",
    "An SEO content strategy worth the investment starts from the opposite end. It asks which questions your future customers type while they are working out whether, and from whom, to buy — then builds the most useful answers on the web for those questions. This guide covers how to pick those topics, which formats suit each stage of a purchase, how to brief the work, and how to keep a library healthy once it exists.",
    "It assumes you already have a list of candidate queries. If you do not, start with our guide to [keyword research and search intent](/blog/keyword-research-search-intent), which covers the mechanics of finding and classifying them.",
  ],
  body: [
    { type: "h2", text: "Why traffic alone is the wrong target" },
    {
      type: "p",
      text: "Sessions are easy to count and easy to celebrate, which is why they so often become the goal. But a visitor who will never need your product costs you the same writing time as one who will. A strategy aimed at qualified traffic measures success by what readers do next: enquiries, trials, demo requests, product page visits, newsletter sign-ups from the right job titles.",
    },
    {
      type: "answer",
      question: "What is an SEO content strategy?",
      text: "An SEO content strategy is a plan for which topics a business will publish about, in what formats and in what order, so that its pages are found in search by people likely to become customers. It covers topic selection, content briefs, quality standards and ongoing maintenance, and it is judged by commercial outcomes rather than page views.",
    },
    {
      type: "p",
      text: "That definition deliberately leaves out volume targets and posting frequency. Publishing twice a week is a production schedule, not a strategy, and it frequently produces the off-topic posts that dilute what a site is known for.",
    },

    { type: "h2", text: "Selecting topics by business value" },
    {
      type: "p",
      text: "Before ranking difficulty or search demand, score each candidate topic on how directly it connects to revenue. A simple four-point scale works well and keeps debates short.",
    },
    {
      type: "table",
      caption: "A business-value scale for content topics",
      head: ["Score", "Relationship to your offer", "Example for a payroll software company"],
      rows: [
        ["3", "The reader is comparing solutions you sell, or your product is the natural answer", "“Payroll software for companies with remote contractors”"],
        ["2", "The reader has the problem your product solves but has not framed it as a purchase", "“How to run payroll for staff in two countries”"],
        ["1", "Adjacent topic your buyers care about; your product is not part of the answer", "“How to write an employee handbook”"],
        ["0", "Popular in your industry but read mostly by people who will never buy", "“Average salary by job title”"],
      ],
    },
    {
      type: "p",
      text: "Work through the 3s and 2s first. Ones are useful later for building breadth around a subject, and zeros usually belong on someone else's site. The example above is hypothetical, but the pattern holds for most B2B companies: the highest-value topics have modest audiences and very specific wording, which is precisely why they convert.",
    },
    { type: "h3", text: "Where to find high-value topics" },
    {
      type: "ul",
      items: [
        "**Sales call notes and recorded demos** — the objections and comparison questions prospects raise are search queries in waiting.",
        "**Support tickets** — recurring “how do I…” questions show what customers struggle with after buying, which is often what prospects worry about before.",
        "**Lost-deal reasons** — if deals are lost to a competitor or to “doing nothing”, content can address both.",
        "**Search Console queries** where you already earn impressions but have no page built to answer them.",
      ],
    },
    {
      type: "p",
      text: "Once you have a scored list, group related queries so one page covers one intent. Our [keyword cluster builder](/tools/keyword-cluster-builder) can speed up that grouping, and our article on [entity SEO and topical authority](/blog/entity-seo-topical-authority) explains why coherent coverage of a subject matters more than scattered posts.",
    },

    { type: "h2", text: "Matching content types to buying stages" },
    {
      type: "p",
      text: "A comparison page and a beginner's explainer cannot be the same page. Each stage of a purchase has a characteristic question, and the format should be built around answering it fully.",
    },
    {
      type: "table",
      caption: "Content formats by stage",
      head: ["Stage", "Reader's question", "Formats that fit", "Sensible next step"],
      rows: [
        ["Problem aware", "Why is this happening and does it matter?", "Explainers, diagnostic checklists, guides", "Related guide or a free tool"],
        ["Solution aware", "What are my options?", "Approach comparisons, frameworks, templates", "Email sign-up or downloadable resource"],
        ["Vendor comparison", "Which provider suits my situation?", "Alternatives pages, use-case pages, pricing explainers", "Product or service page"],
        ["Decision", "Can I trust this company to deliver?", "Methodology pages, implementation guides, FAQs on contracts and onboarding", "Contact, trial or demo"],
      ],
    },
    {
      type: "p",
      text: "Most sites over-invest in the first row and under-invest in the last two, because early-stage topics have larger audiences. Reverse that bias when resources are limited. Our piece on [marketing funnels and customer journeys](/blog/marketing-funnels-customer-journeys) explores stage mapping in more depth.",
    },

    { type: "h2", text: "Briefs that produce genuinely useful pages" },
    {
      type: "p",
      text: "Weak content usually starts with a weak brief — a keyword and a word count. A strong brief makes the writer's job a matter of execution rather than guesswork.",
    },
    {
      type: "steps",
      title: "Six parts of a working content brief",
      items: [
        { title: "Reader and situation", text: "Who is searching, what they already know and what prompted the search." },
        { title: "The core question", text: "One sentence the page must answer better than anything else ranking for it." },
        { title: "Evidence and expertise", text: "Which internal expert, data, examples or screenshots will make the page original." },
        { title: "Outline", text: "Proposed H2s, the direct answer near the top, and any table or diagram that would help." },
        { title: "Internal links", text: "Pages this one should link to, and existing pages that should link back to it." },
        { title: "Next step", text: "The single action a satisfied reader should be offered, matched to their stage." },
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Leave the word count out",
      text: "Google's own guidance says it has no preferred word count. Specify the questions to answer instead; length follows from doing that properly. You can check the finished draft's clarity with our [content readability checker](/tools/content-readability-checker).",
    },

    { type: "h2", text: "Applying Google's people-first content principles" },
    {
      type: "p",
      text: "Google's guidance on [creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) is effectively a quality checklist for any strategy. It contrasts content made to help visitors with content made mainly to attract search traffic, and lists warning signs of the latter: covering many unrelated topics, summarising others' work without adding value, and chasing trends you would not otherwise write about.",
    },
    {
      type: "p",
      text: "The same document suggests evaluating content through “Who, How and Why”: make it clear who created it, explain how it was produced where readers would reasonably wonder, and make sure the reason for creating it is to help people rather than to capture visits. It also describes E-E-A-T — experience, expertise, authoritativeness and trustworthiness — and states that trust is the most important of the four, while noting that E-E-A-T is not itself a specific ranking factor.",
    },
    { type: "h3", text: "Where AI fits" },
    {
      type: "p",
      text: "Google has said that appropriate use of AI or automation is not against its guidelines, and that it focuses on the quality of content rather than how it is produced. The boundary is purpose and scale. Since March 2024 its spam policies define scaled content abuse as generating many pages primarily to manipulate rankings rather than help users — whether the pages are produced by automation, people or both. AI can help with research synthesis and first drafts; it cannot supply the first-hand experience that makes a page worth ranking. For practical workflows with human review points, see [AI workflows for marketing teams](/blog/ai-workflows-for-marketing-teams).",
    },

    { type: "h2", text: "Refreshing, consolidating and pruning" },
    {
      type: "p",
      text: "A content library is closer to a garden than an archive. Review it at least twice a year, and sort every page into one of four outcomes.",
    },
    {
      type: "table",
      caption: "Content maintenance decisions",
      head: ["Situation", "Action"],
      rows: [
        ["Still relevant, facts or screenshots have aged", "Refresh: update the substance, then the modified date"],
        ["Two or more pages answer the same question", "Consolidate into the stronger URL and 301-redirect the others"],
        ["Valuable topic, poor execution", "Rewrite against a new brief"],
        ["Off-topic, obsolete, no traffic or links", "Retire: remove it, or redirect if a close equivalent exists"],
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Freshness is not a date stamp",
      text: "Google's helpful content guidance specifically cautions against changing page dates to look fresh when the content has not substantially changed, and against adding or removing large amounts of content purely to seem current. Update the date when you have updated the page.",
    },
    {
      type: "p",
      text: "Pruning is not a ranking trick. Removing pages that nobody needs simply makes your site easier to navigate, keeps internal links pointed at work you stand behind, and stops weak pages competing with strong ones for the same searches.",
    },

    { type: "h2", text: "Knowing whether the strategy is working" },
    {
      type: "p",
      text: "Judge content by cohort and stage. Decision-stage pages should be measured on assisted and direct conversions; early-stage pages on whether readers move to a second relevant page or sign up for something. Track impressions in Search Console for new pieces over their first few months, as Google's SEO Starter Guide notes that some changes take effect in hours while others take several months. Our guide to [SEO performance measurement and reporting](/blog/seo-reporting-and-measurement) covers how to build that report, and [building content AI search systems can understand](/blog/content-for-ai-search-systems) explains how to structure pages so they are easy to cite in AI answers too.",
    },
  ],
  faqs: [
    {
      question: "How many blog posts should I publish per month for SEO?",
      answer:
        "There is no number that works for everyone, and frequency is not a ranking factor. Publish as often as you can produce pages that are genuinely better than what already ranks. For many small teams that means two or three well-researched pieces a month rather than weekly filler.",
    },
    {
      question: "Should I target high-volume keywords or long-tail queries?",
      answer:
        "Start with specific, lower-volume queries that closely match what you sell. They are usually easier to rank for and convert far better. Broader topics become worthwhile once you have a body of focused content that establishes your site's relevance on the subject.",
    },
    {
      question: "Is it bad to delete old blog posts?",
      answer:
        "Not if they serve no reader. Retiring obsolete or off-topic pages is normal maintenance. Check first for traffic and backlinks; if a page has either and a close equivalent exists, redirect it rather than letting it return a 404.",
    },
    {
      question: "Can I use AI to write SEO content?",
      answer:
        "Google says appropriate use of AI is not against its guidelines, but mass-producing pages mainly to manipulate rankings breaches its spam policies. Use AI to assist research and drafting, and make sure a knowledgeable person adds original insight, checks facts and stands behind the result.",
    },
  ],
  conclusion: [
    "Qualified traffic is a by-product of choosing the right questions and answering them better than anyone else. Score topics by business value, give each buying stage the format it needs, brief writers properly and keep the library tidy — and your content becomes a sales asset rather than a traffic statistic.",
    "If you would like help building a content plan around your commercial priorities, our [SEO services](/services/seo) include strategy, briefs and production, or you can [get in touch](/contact) to talk through your situation.",
  ],
  sources: [
    { title: "Creating helpful, reliable, people-first content", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
    { title: "Google Search's guidance about AI-generated content", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content", date: "2023-02-08" },
    { title: "What web creators should know about our March 2024 core update and new spam policies", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2024/03/core-update-spam-policies", date: "2024-03-05" },
    { title: "Spam policies for Google web search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
    { title: "SEO Starter Guide", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
  ],
  related: ["keyword-research-search-intent", "marketing-funnels-customer-journeys", "content-for-ai-search-systems", "seo-reporting-and-measurement"],
  services: ["seo"],
  tools: ["keyword-cluster-builder", "content-readability-checker"],
};
