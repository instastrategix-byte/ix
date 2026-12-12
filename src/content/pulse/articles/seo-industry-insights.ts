import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "seo-industry-insights",
  headline: "Fewer Rich Results, Stricter Spam Rules: What Google's 2026 Documentation Changes Mean for SEO",
  subtitle:
    "FAQ rich results are gone, back button hijacking is now a spam violation, and site reputation enforcement differs inside the EEA. We read Google's changelog to see what changed and what to do about it.",
  metaTitle: "Google's 2026 Search Changes: What They Mean for SEO",
  metaDescription:
    "Analysis of Google's 2026 Search documentation changes: FAQ rich results retired, a back button hijacking spam policy and EEA site reputation rules explained.",
  category: "search-seo",
  tags: ["structured-data", "google-search-updates", "search-console"],
  format: "analysis",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "verified",
    checkedOn: "2026-12-10",
  },
  takeaways: [
    "Google stopped showing FAQ rich results from 7 May 2026 and removed the documentation on 15 June, continuing a simplification that retired seven structured data features in 2025.",
    "Back button hijacking became an explicit spam violation, enforced from 15 June 2026, and site owners are responsible even when the code comes from an ad platform or library.",
    "Since 30 August 2026, site reputation abuse manual actions no longer affect results for users in the European Economic Area, where affected sections may instead rank separately.",
    "Google now says spam reports may be used to take manual action, which raises the stakes of competitor-reported violations.",
    "The common thread is that Google is pruning SERP features and tightening user-experience rules, so audits should focus on what still produces visible results and on third-party scripts.",
  ],
  intro: [
    "The biggest SEO changes of 2026 were not all ranking updates. Many arrived quietly through Google's [documentation changelog](https://developers.google.com/search/updates): structured data features retired, new spam policy wording, and enforcement rules that now vary by region.",
    "Read together, those entries show a clear direction. Google is reducing the number of special result types it supports and putting more weight on how pages behave for users once they arrive. This analysis picks out the changes that most affect day-to-day SEO work and sets out what to do about each.",
  ],
  body: [
    { type: "h2", text: "Structured data: the list of rich results keeps shrinking" },
    {
      type: "p",
      text: "The simplification started in 2025. On 12 June 2025 Google announced on its Search Central blog that it was [phasing out seven structured data features](https://developers.google.com/search/blog/2025/06/simplifying-search-results): Book Actions, Course Info, Claim Review, Estimated Salary, Learning Video, Special Announcement and Vehicle Listing. Google said the change would not affect how pages are ranked. A September 2025 update to that post confirmed six of them had been phased out and removed from Search Console rich result reporting and the Rich Results Test.",
    },
    {
      type: "p",
      text: "2026 went further. The changelog records that practice problem documentation was removed on 6 January 2026. On 8 May Google added a deprecation notice saying FAQ rich results would no longer appear in Google Search starting 7 May 2026, and on 15 June it removed the FAQ rich result documentation altogether.",
    },
    {
      type: "table",
      caption: "Structured data retirements recorded by Google, 2025–2026",
      head: ["Feature", "What Google recorded", "Date"],
      rows: [
        ["Seven features incl. Course Info, Claim Review, Vehicle Listing", "Phase-out announced", "12 June 2025"],
        ["Six of those seven", "Removed from Search Console reporting and the Rich Results Test", "September 2025"],
        ["Practice problem", "Documentation removed", "6 January 2026"],
        ["FAQ rich result", "No longer shown from 7 May; documentation removed 15 June", "May–June 2026"],
      ],
    },
    { type: "h3", text: "What this means in practice" },
    {
      type: "p",
      text: "FAQPage markup left on your pages will not trigger a rich result in Google, but Google has not said it causes harm, and the markup is still valid Schema.org vocabulary. Removing it is a housekeeping decision, not an emergency. The more useful step is to review any reporting or forecasts that assumed FAQ snippets would lift click-through rate, and to stop briefing new pages around them. When you do add markup, check it against Google's current list of supported features; our [schema generator](/tools/schema-generator) and [structured data guide](/blog/structured-data-guide) can help you focus on types that still produce visible results.",
    },

    { type: "h2", text: "Back button hijacking is now a spam violation" },
    {
      type: "p",
      text: "On 13 April 2026 Google [introduced a spam policy for back button hijacking](https://developers.google.com/search/blog/2026/04/back-button-hijacking), adding it to the malicious practices section of its spam policies. Google defines it as a site interfering with browser navigation by manipulating the browser history, so users cannot go straight back to the page they came from and may instead see pages they never visited, unsolicited recommendations or ads.",
    },
    {
      type: "p",
      text: "Enforcement began on 15 June 2026, giving site owners two months' notice. Affected pages can receive manual spam actions or automated demotions. Google's post is explicit that the behaviour can come from a site's included libraries or advertising platform, and it expects site owners to find and remove or disable the responsible code either way.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "The November FAQ narrows the scope",
      text: "On 23 November 2026 Google added a back button hijacking FAQ to its spam policies. It says site owners can keep importing ad-platform code, that action is taken only on pages that show the behaviour, that Discover is covered, and that app navigation and open-in-app behaviour fall outside the policy.",
    },
    {
      type: "p",
      text: "The FAQ also confirms the policy applies when a visitor arrived from somewhere other than Search, such as social media, as long as the hijacking happens in a browser. For publishers that rely on ad networks or recommendation widgets, that makes a script audit worthwhile: load key templates, press back, and confirm you return to where you started. If you cannot tell which script is responsible, a [technical SEO audit](/blog/technical-seo-audit-framework) that inventories third-party code is the place to start.",
    },

    { type: "h2", text: "Site reputation abuse: one policy, two enforcement regimes" },
    {
      type: "p",
      text: "Google's site reputation abuse policy targets third-party content published on a host site mainly to benefit from the host's ranking signals. On 28 August 2026 Google said it was [adjusting enforcement in the European Economic Area](https://developers.google.com/search/blog/2026/08/update-site-reputation-policy) following discussions with the European Commission. From 30 August, manual actions under the policy affect only results shown to users outside the EEA.",
    },
    {
      type: "compare",
      title: "How a site reputation abuse finding now plays out",
      left: {
        label: "Users outside the EEA",
        items: ["Manual action applies to the affected section", "Rest of the site unaffected", "Reconsideration request in Search Console"],
      },
      right: {
        label: "Users inside the EEA",
        items: ["Manual action impact does not apply", "Affected section may be separated and rank on its own merits", "Reconsideration, plus mediation for eligible sites"],
      },
    },
    {
      type: "p",
      text: "Google's spam policies page adds that earlier EEA manual actions under this policy have been lifted. For publishers running coupon, review or sponsored sections across several markets, results may now differ between, say, the UK and Germany, so monitor Search Console by country rather than in aggregate.",
    },

    { type: "h2", text: "Spam reports and SEO advice get firmer rules" },
    {
      type: "p",
      text: "Two smaller changelog entries matter for strategy. On 14 April 2026 Google clarified that it may use spam report submissions to take manual action, and it refined that wording on 23 April after feedback. On 5 June it added guidance on evaluating third-party SEO tools, services and advice. On 15 June it also stated that Google Search does not use llms.txt files, and that they neither help nor hurt visibility.",
    },
    {
      type: "ul",
      items: [
        "**Assume violations will be reported.** Competitors can now trigger review of spam they spot, so borderline tactics carry more risk than before.",
        "**Treat SEO claims with care.** Google's own guidance now gives you a basis for challenging advice that promises shortcuts.",
        "**Spend effort where Google says it counts.** Files and markup Google has said it ignores should not take budget from content and technical fixes.",
      ],
    },
    {
      type: "p",
      text: "For the dated list of 2026 core and spam updates, see our [Google Search 2026 update briefing](/digital-pulse/google-search-industry-update). If you want these changes reviewed against your own site, our [SEO services](/services/seo) team can help.",
    },
  ],
  faqs: [
    {
      question: "Should I delete FAQPage markup from my site?",
      answer: "It is optional. Google no longer shows FAQ rich results and has removed the documentation, but it has not said the markup harms rankings. Remove it when convenient, and stop planning content around FAQ snippets.",
    },
    {
      question: "Am I responsible for back button hijacking caused by an ad network?",
      answer: "Yes. Google says the behaviour may originate from included libraries or advertising platforms and expects site owners to remove or disable the code. Action is taken only on pages that show the behaviour.",
    },
  ],
  sources: [
    { title: "Simplifying the search results page", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2025/06/simplifying-search-results", date: "2025-06-12", kind: "primary" },
    { title: "Latest Google Search documentation updates", publisher: "Google Search Central", url: "https://developers.google.com/search/updates", kind: "primary" },
    { title: "Introducing a new spam policy for \"back button hijacking\"", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2026/04/back-button-hijacking", date: "2026-04-13", kind: "primary" },
    { title: "Spam policies for Google web search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/essentials/spam-policies", kind: "primary" },
    { title: "Update to the Site Reputation Policy", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2026/08/update-site-reputation-policy", date: "2026-08-28", kind: "primary" },
  ],
  relatedPulse: ["google-search-industry-update", "cma-fair-ranking-google-search"],
  relatedBlog: ["structured-data-guide", "technical-seo-audit-framework"],
  services: ["seo", "website-development"],
  tools: ["schema-generator"],
};
