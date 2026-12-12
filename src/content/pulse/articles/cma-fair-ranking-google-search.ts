import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "cma-fair-ranking-google-search",
  headline: "The CMA's Fair Ranking Rules for Google Search: Advance Notice, Objective Criteria and a Route to Complain",
  subtitle:
    "The UK competition regulator's fair ranking conduct requirement, imposed on 17 June 2026, obliges Google to give notice of material ranking changes. It is due to take effect in mid-December 2026.",
  metaTitle: "CMA Fair Ranking Rules for Google Search Explained",
  metaDescription:
    "What the CMA's fair ranking conduct requirement makes Google do: 15 to 30 business days' notice of ranking changes, objective criteria and publisher complaints.",
  category: "search-seo",
  tags: ["competition-law", "google-search-updates", "content-licensing"],
  format: "explainer",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "The CMA notice says the requirement comes into force six months after 17 June 2026. How Google implements it, and how the CMA monitors compliance, will become clearer once it is in force.",
  },
  takeaways: [
    "The CMA imposed a fair ranking conduct requirement on Google's general search services on 17 June 2026, under the UK's digital markets regime.",
    "Google must give at least 30 business days' public notice of changes publishers can act on, and at least 15 business days' notice of other significant, explainable ranking changes affecting UK users.",
    "Ranking must use objective, non-discriminatory criteria that ignore whether a publisher advertises with Google or opts out of its AI features.",
    "Google must provide feedback and reconsideration processes, and pass feedback to the CMA if at least 50 publishers raise the same material change within 30 business days.",
    "Google's December 2026 core update preannouncement and its new ranking documentation already reflect the requirement, which applies to paid results not at all.",
  ],
  intro: [
    "For years, Google Search ranking changes arrived without warning, and site owners pieced together what had happened after the fact. In the UK, that is now a legal question. On 17 June 2026 the Competition and Markets Authority imposed a [fair ranking conduct requirement](https://www.gov.uk/find-digital-markets-measures/google-search-fair-ranking-conduct-requirement) on Google, setting minimum notice periods for ranking changes and new duties on how results are ranked and how complaints are handled.",
    "The requirement does not take effect immediately. This explainer covers what it says, when it applies, how Google has already responded and what it means for businesses that depend on organic search.",
  ],
  body: [
    { type: "h2", text: "Where the requirement comes from" },
    {
      type: "p",
      text: "The Digital Markets, Competition and Consumers Act 2024 lets the CMA designate firms with strategic market status (SMS) and then impose conduct requirements on them. The CMA designated Google with SMS for general search services on 10 October 2025. According to the CMA's notice, that designation runs until 10 October 2030 unless extended or revoked.",
    },
    {
      type: "p",
      text: "In its [17 June 2026 announcement](https://www.gov.uk/government/news/further-cma-action-to-secure-a-fairer-deal-for-businesses-and-improve-google-search-services-in-uk), the CMA said businesses had complained that Google's ranking practices were unfair and unclear, and that changes were made without sufficient notice or effective ways to raise concerns. The same announcement introduced a separate data portability requirement, which is outside the scope of this story.",
    },
    {
      type: "flow",
      title: "How the requirement came about",
      items: ["SMS designation, 10 Oct 2025", "Consultation on conduct requirements", "Fair ranking requirement imposed, 17 Jun 2026", "In force six months later"],
    },

    { type: "h2", text: "What Google must do" },
    {
      type: "p",
      text: "The [CMA's formal notice](https://assets.publishing.service.gov.uk/media/6a312d7acd3a3f24b55a5bff/_Fair_ranking_CR_notice_.pdf) applies to the ranking and presentation of organic results shown to people in the UK, including web results, images and videos, results within generative AI features such as AI Overviews and AI Mode, and how organic results rank relative to other search features. It explicitly excludes paid results.",
    },
    {
      type: "table",
      caption: "The four main obligations in the fair ranking conduct requirement",
      head: ["Obligation", "What the notice requires"],
      rows: [
        ["Objective, non-discriminatory ranking", "Ranking must not take into account whether a publisher advertises with Google, has other commercial deals with it, has opted out of its AI features or has exercised legal rights against it. Google's own products must be judged by the same criteria as third parties'."],
        ["Advance notice", "At least 30 business days before an actionable change takes effect in the UK, and at least 15 business days before other significant and explainable changes."],
        ["Feedback and reconsideration", "Clear processes for publishers to report adverse effects of material changes, and to get substantive responses to reconsideration requests about manual actions."],
        ["Escalation and disputes", "If 50 or more publishers give feedback on the same material change within 30 business days, Google must pass details to the CMA within 15 business days. Publishers manually excluded from the index get an alternative dispute mechanism."],
      ],
    },
    { type: "h3", text: "Two kinds of change" },
    {
      type: "p",
      text: "The notice draws a useful distinction. An actionable change is one that publishers can respond to, such as a new policy they need to comply with. A significant and explainable change is one that may cause big ranking shifts and that Google can explain, but that publishers cannot necessarily act on in advance; a broad core update is the obvious example. That is why policy changes get the longer notice period.",
    },
    {
      type: "callout",
      tone: "note",
      title: "A limited testing exemption",
      text: "When introducing and testing new search features, Google may depart from the equal-treatment rule for its own products for the minimum period strictly necessary, and in any case for no longer than six months after the feature's UK introduction.",
    },

    { type: "h2", text: "When it applies" },
    {
      type: "p",
      text: "The notice says the requirement comes into force six months after the date of the notice. With the notice dated 17 June 2026, that points to mid-December 2026. The CMA will monitor compliance through regular reporting and engagement with businesses, and said it may add measures if needed.",
    },
    {
      type: "answer",
      question: "Does the fair ranking requirement apply outside the UK?",
      text: "Legally, its obligations cover organic results shown to people located in the UK. In practice, Google has published its notices globally, for example on the Search Status Dashboard, so site owners elsewhere may benefit from the same advance warning.",
    },

    { type: "h2", text: "Google is already changing how it communicates" },
    {
      type: "p",
      text: "Google's documentation changelog records that on 24 November 2026 it added a ranking section to Search Central, including pages on its ranking principles, on submitting feedback about ranking changes and on [how to stay informed about ranking updates](https://developers.google.com/search/docs/ranking/stay-informed). That last page says Google provides advance notice in accordance with the CMA's fair ranking conduct requirement for changes where UK users may see significant ranking shifts.",
    },
    {
      type: "p",
      text: "The same day, Google preannounced a December 2026 core update on the Search Status Dashboard without a release date. [Search Engine Roundtable](https://www.seroundtable.com/google-december-2026-core-update-42615.html) connected that notice to the CMA requirement. Our [2026 Google Search update briefing](/digital-pulse/google-search-industry-update) tracks its status.",
    },

    { type: "h2", text: "What it means for UK businesses" },
    {
      type: "ul",
      items: [
        "**Plan around notices.** Subscribe to the Search Status Dashboard, Search Central blog and changelog feeds, and treat a policy notice as a deadline: 30 business days is roughly six weeks to adapt.",
        "**Use the feedback route.** If a material change damages your business in a way that does not match Google's stated purpose, the new feedback process exists for that, and coordinated reports from 50 or more publishers reach the regulator.",
        "**Keep evidence.** Reconsideration and dispute processes work better with dated Search Console exports and a clear record of what changed on your site.",
        "**Do not expect immunity.** The requirement governs process and fairness; it does not guarantee any site's rankings.",
      ],
    },
    {
      type: "p",
      text: "Notice periods help most when someone is watching for them. If you would rather have that monitoring and response handled for you, our [SEO services](/services/seo) team can help, and our guide to [building an SEO strategy](/blog/seo-strategy-for-businesses) explains how to plan for volatility. Further coverage sits in our [SEO & Google Search category](/digital-pulse/category/search-seo), including our [analysis of 2026 documentation changes](/digital-pulse/seo-industry-insights).",
    },
  ],
  faqs: [
    {
      question: "Does the requirement cover Google Ads?",
      answer: "No. The CMA's notice states that nothing in the requirement applies to Google's ranking or presentation of paid-for search results, features or content.",
    },
    {
      question: "Will Google tell me exactly how a core update works?",
      answer: "Not in detail. The requirement asks for sufficient information about how ranking works and about material changes in advance, but Google's notices so far describe an update's focus rather than its mechanics.",
    },
  ],
  sources: [
    { title: "Google search: fair ranking conduct requirement", publisher: "Competition and Markets Authority (GOV.UK)", url: "https://www.gov.uk/find-digital-markets-measures/google-search-fair-ranking-conduct-requirement", date: "2026-06-17", kind: "primary" },
    { title: "Further CMA action to secure a fairer deal for businesses and improve Google search services in UK", publisher: "Competition and Markets Authority (GOV.UK)", url: "https://www.gov.uk/government/news/further-cma-action-to-secure-a-fairer-deal-for-businesses-and-improve-google-search-services-in-uk", date: "2026-06-17", kind: "primary" },
    { title: "Fair ranking conduct requirement: notice under section 19(1) of the DMCC Act 2024", publisher: "Competition and Markets Authority", url: "https://assets.publishing.service.gov.uk/media/6a312d7acd3a3f24b55a5bff/_Fair_ranking_CR_notice_.pdf", date: "2026-06-17", kind: "primary" },
    { title: "How to stay informed on Google Search ranking updates", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/ranking/stay-informed", kind: "primary" },
    { title: "Google Preannounces December 2026 Core Update", publisher: "Search Engine Roundtable", url: "https://www.seroundtable.com/google-december-2026-core-update-42615.html", date: "2026-11-24", kind: "secondary" },
  ],
  relatedPulse: ["google-search-industry-update", "seo-industry-insights"],
  relatedBlog: ["seo-strategy-for-businesses", "seo-reporting-and-measurement"],
  services: ["seo"],
  tools: [],
};
