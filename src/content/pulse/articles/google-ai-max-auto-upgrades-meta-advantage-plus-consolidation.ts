import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "google-ai-max-auto-upgrades-meta-advantage-plus-consolidation",
  headline: "Google moves Dynamic Search Ads into AI Max in February 2027 as Meta folds legacy campaigns into Advantage+",
  subtitle:
    "Google is auto-upgrading DSA, broad match and auto-created asset campaigns to AI Max, while Meta is retiring its old Advantage+ Shopping and App campaign types. What changes, the dates, and what to check first.",
  metaTitle: "AI Max Auto-Upgrades and Meta Advantage+ Changes",
  metaDescription:
    "Google auto-upgrades Dynamic Search Ads to AI Max in February 2027; Meta is retiring legacy Advantage+ campaign types. Dates, defaults and what to check.",
  category: "marketing-advertising",
  tags: ["paid-search", "paid-social", "measurement"],
  format: "briefing",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "Google has already moved the DSA date once, from September 2026 to February 2027. Dates here are as of Google's August 2026 developer update and could change again.",
  },
  takeaways: [
    "Google began auto-upgrading Search campaigns using campaign-level broad match or standalone automatically created assets to AI Max on 1 September 2026.",
    "Dynamic Search Ads campaigns that have not been upgraded will be migrated automatically between 1 and 28 February 2027, after a reminder on 15 January.",
    "Upgraded DSA campaigns get search term matching, text customisation and final URL expansion switched on, with legacy URL controls preserved.",
    "Meta stopped API creation of Advantage+ Shopping and App campaigns in 2026 and said remaining ones would be paused in Marketing API v26.0.",
    "Neither platform has described an opt-out, so the practical choice is to migrate on your own terms before the deadline and set baselines now.",
  ],
  intro: [
    "The two largest ad platforms are retiring the campaign types that gave advertisers partial automation with manual guard rails. Google is folding Dynamic Search Ads (DSA) and two older Search settings into AI Max for Search. Meta is moving its standalone Advantage+ Shopping and App campaigns into a single, automation-first Advantage+ setup.",
    "Some of these changes have already happened. The largest remaining deadline is February 2027, when Google migrates any DSA campaign still running in its old form.",
  ],
  body: [
    { type: "h2", text: "What Google announced and the revised dates" },
    {
      type: "p",
      text: "Google first announced the change on 15 April 2026 in a post by Brandon Ervin, director of product management for Google Ads, saying it was [upgrading Dynamic Search Ads to AI Max](https://blog.google/products/ads-commerce/dsa-upgrade-to-ai-max-2026/). The original plan was to upgrade all eligible campaigns by the end of September 2026. An update to the same post on 11 June 2026 pushed the DSA part back to February 2027, while keeping September for the other legacy settings.",
    },
    {
      type: "p",
      text: "Google's [developer blog set out the final schedule](https://developers.google.com/ads/blog/posts/2026/08/migrate-campaign-level-broad-match-and) on 12 August 2026:",
    },
    {
      type: "table",
      caption: "Google's migration schedule, as of August 2026",
      head: ["Date", "What happens"],
      rows: [
        ["3 August 2026", "New campaign-level broad match settings and legacy automatically created assets can no longer be created in the interface, Editor or any API version"],
        ["1–30 September 2026", "Campaigns using campaign-level broad match or standalone automatically created assets migrate to AI Max progressively"],
        ["September 2026 onwards", "In-account banners appear and DSA advertisers can upgrade voluntarily in campaign settings"],
        ["15 January 2027", "Reminder notification sent to accounts still running DSA"],
        ["1–28 February 2027", "Automatic DSA migration; new dynamic ad groups can no longer be created"],
        ["Around September 2027", "Older Google Ads API versions that still support the legacy entities reach sunset"],
      ],
    },
    { type: "h2", text: "What switches on after an upgrade" },
    {
      type: "p",
      text: "The migration is in place, so campaigns keep their history, but the default settings depend on what you were using before. According to the developer post, dynamic ad groups become standard ad groups with AI Max enabled.",
    },
    {
      type: "table",
      caption: "Default AI Max features after automatic migration",
      head: ["Legacy setting", "Search term matching", "Text customisation", "Final URL expansion"],
      rows: [
        ["Dynamic Search Ads", "On", "On", "On (legacy URL controls kept)"],
        ["Standalone automatically created assets", "On", "On", "Off"],
        ["Campaign-level broad match", "On", "Off", "Off (brand lists carry over)"],
      ],
    },
    {
      type: "p",
      text: "Google's [help centre explains the control set](https://support.google.com/google-ads/answer/15910187?hl=en) that comes with AI Max: brand inclusions and exclusions, ad group locations of interest, URL exclusions and text guidelines that restrict generated copy, plus extra detail in search terms, landing page and asset reports. Google also warns that AI Max will not be effective if a campaign is limited by budget.",
    },
    {
      type: "callout",
      tone: "note",
      title: "Treat the uplift figure as Google's claim",
      text: "Google says AI Max for Search campaigns using the full feature suite see an average of 7% more conversions or conversion value at a similar CPA or ROAS, compared with search term matching alone. The figure is based on Google internal data for non-retail advertisers and has not been independently verified.",
    },
    { type: "h2", text: "Meta is consolidating in the same direction" },
    {
      type: "p",
      text: "Meta has taken a parallel step. In a 13 February 2026 developer post on [deprecating Advantage+ Shopping and App campaigns](https://developers.facebook.com/blog/post/2026/02/13/asc-and-aac-deprecation-mapi-v25/), it said these campaign types could no longer be created or updated through Marketing API v25.0, that the restriction would extend to all API versions by 19 May 2026, and that remaining campaigns would be paused in v26.0. Their replacement is what Meta calls automation unification: Sales, App and Leads campaigns that default to an automation-first Advantage+ configuration.",
    },
    {
      type: "p",
      text: "Marketing API v26.0 launched on 29 July 2026. Meta's [v26 release notes](https://developers.facebook.com/blog/post/2026/07/29/introducing-graph-api-v26-and-marketing-api-v26/) also require new or copied ad sets in the housing, employment and financial services categories that use constrained targeting to set Advantage+ audience explicitly on or off, and remove Instagram Explore as a selectable placement from v26.0.",
    },
    {
      type: "compare",
      title: "What advertisers gain and give up",
      left: {
        label: "Gained",
        items: ["Newer controls such as brand lists, locations of interest and text guidelines", "Reporting on AI-matched search terms and landing pages", "One campaign structure per platform to maintain"],
      },
      right: {
        label: "Given up",
        items: ["The option to stay on older, narrower campaign types", "Default-off settings: several features start switched on", "Some predictability while the system re-learns"],
      },
    },
    { type: "h2", text: "Who is affected and what to do before February" },
    {
      type: "p",
      text: "Any Google Ads account running DSA, and any agency or in-house team with scripts or tools that create legacy broad match or automatically created asset settings, is affected. On Meta, advertisers and partners who managed Advantage+ Shopping or App campaigns through the Marketing API were told to move them to the unified Advantage+ setup before v26.0.",
    },
    {
      type: "steps",
      title: "Preparation checklist",
      items: [
        { title: "Set a baseline now", text: "Record cost per acquisition, conversion value and lead quality for each DSA campaign. Our [CPC and CPA calculator](/tools/cpc-cpa-calculator) helps standardise the numbers." },
        { title: "Upgrade one campaign as a test", text: "Google offers one-click experiments; run the upgraded version against the original before February rather than accepting the automatic defaults." },
        { title: "Decide on final URL expansion", text: "DSA campaigns migrate with it switched on. Add URL exclusions for pages that should never receive paid traffic." },
        { title: "Write text guidelines", text: "Set term exclusions and messaging restrictions so generated copy stays on-brand and compliant." },
        { title: "Review search terms weekly", text: "Check new matches and landing pages for the first month after any upgrade and add negatives promptly." },
      ],
    },
    {
      type: "p",
      text: "Comparing the two platforms' automation on equal terms is easier with a shared framework; our guide on [Google Ads versus Meta Ads](/blog/google-ads-vs-meta-ads) covers how to split budget, and our [Google Ads management service](/services/google-ads) can run the migration test for you.",
    },
  ],
  faqs: [
    {
      question: "Can I opt out of the AI Max migration?",
      answer: "Google has not described an opt-out in its announcements. The options it gives are to upgrade voluntarily beforehand, test with experiments, or be migrated automatically in February 2027.",
    },
    {
      question: "Will my DSA performance history be lost?",
      answer: "Google describes the migration as in place, with dynamic ad groups converted to standard ad groups, and says voluntary upgraders can carry historical settings and data across. Keep your own baseline export as a precaution.",
    },
  ],
  sources: [
    {
      title: "We're upgrading Dynamic Search Ads to AI Max",
      publisher: "Google",
      url: "https://blog.google/products/ads-commerce/dsa-upgrade-to-ai-max-2026/",
      date: "2026-06-11",
      kind: "primary",
    },
    {
      title: "Migrate Campaign-level Broad Match and Automatically Created Assets to AI Max",
      publisher: "Google Ads Developer Blog",
      url: "https://developers.google.com/ads/blog/posts/2026/08/migrate-campaign-level-broad-match-and",
      date: "2026-08-12",
      kind: "primary",
    },
    {
      title: "How AI Max for Search campaigns works",
      publisher: "Google Ads Help",
      url: "https://support.google.com/google-ads/answer/15910187?hl=en",
      kind: "primary",
    },
    {
      title: "ASC and AAC deprecation in Marketing API v25",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/blog/post/2026/02/13/asc-and-aac-deprecation-mapi-v25/",
      date: "2026-02-13",
      kind: "primary",
    },
    {
      title: "Introducing Graph API v26 and Marketing API v26",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/blog/post/2026/07/29/introducing-graph-api-v26-and-marketing-api-v26/",
      date: "2026-07-29",
      kind: "primary",
    },
    {
      title: "Google Is Replacing Dynamic Search Ads With AI Max",
      publisher: "Search Engine Journal",
      url: "https://www.searchenginejournal.com/google-is-replacing-dynamic-search-ads-with-ai-max/571949/",
      date: "2026-04-15",
      kind: "secondary",
    },
  ],
  relatedPulse: ["chrome-cookies-stay-privacy-sandbox-retired", "tiktok-us-joint-venture-advertisers-what-changed"],
  relatedBlog: ["google-ads-vs-meta-ads", "performance-marketing-roi"],
  services: ["google-ads"],
  tools: ["cpc-cpa-calculator", "roi-roas-calculator"],
};
