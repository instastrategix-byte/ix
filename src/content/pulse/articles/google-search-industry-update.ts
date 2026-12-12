import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "google-search-industry-update",
  headline: "Google Search in 2026: Three Core Updates, Five Spam Updates and a Preannounced December Core Update",
  subtitle:
    "Google's Search Status Dashboard logged a busy year of confirmed ranking changes, ending with the first core update it has announced before release. Here is the confirmed timeline and what it means for site owners.",
  metaTitle: "Google Search Updates in 2026: The Confirmed Timeline",
  metaDescription:
    "Every confirmed 2026 Google core and spam update from the Search Status Dashboard, the preannounced December core update, and what site owners should do now.",
  category: "search-seo",
  tags: ["google-search-updates", "search-console", "competition-law"],
  format: "briefing",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "The December 2026 core update had been preannounced but, as of 10 December 2026, the Search Status Dashboard showed no release date or rollout. We will update this briefing when it starts and finishes.",
  },
  takeaways: [
    "Google's Search Status Dashboard lists three completed core updates in 2026 (March, May and November) and five spam updates (March, June, August, September and December).",
    "On 24 November 2026 Google preannounced a December 2026 core update, focused on longer and more complex questions and on personalised results, without giving a start date.",
    "The December 2026 spam update was released on 8 December and marked complete on 9 December, applying globally and to all languages.",
    "Google's documentation now says smaller core updates happen between the named ones, so rankings can shift without a dashboard entry.",
    "Judge any traffic change only after an update is marked complete, using at least a week of post-rollout data in Search Console.",
  ],
  intro: [
    "Google closed 2026 with an unusual move. On 24 November, the same day the November 2026 core update finished rolling out, its [Search Status Dashboard](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X) posted notice of a December 2026 core update that had not yet started. Google had not previously announced a core update ahead of its release.",
    "That notice caps a year in which Google confirmed three completed core updates, five spam updates and a separate Discover update. This briefing sets out the confirmed timeline, explains what changed in how Google communicates ranking changes, and lists what site owners should do while the December update is pending.",
  ],
  body: [
    { type: "h2", text: "The confirmed 2026 timeline" },
    {
      type: "p",
      text: "The dates below come from the ranking section of Google's [Search Status Dashboard history](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history), which shows a start date and a rollout duration for each incident. Durations are as Google listed them; we have not inferred anything the dashboard does not show.",
    },
    {
      type: "table",
      caption: "Ranking incidents on the Google Search Status Dashboard, 2026 (as of 10 December 2026)",
      head: ["Update", "Started", "Rollout duration listed"],
      rows: [
        ["February 2026 Discover update", "5 February", "21 days, 17 hours"],
        ["March 2026 spam update", "24 March", "19 hours, 30 minutes"],
        ["March 2026 core update", "27 March", "12 days, 4 hours"],
        ["May 2026 core update", "21 May", "11 days, 21 hours"],
        ["June 2026 spam update", "24 June", "2 days, 1 hour"],
        ["August 2026 spam update", "18 August", "2 days, 16 hours"],
        ["September 2026 spam update", "24 September", "13 days, 16 hours"],
        ["November 2026 core update", "10 November", "13 days, 20 hours"],
        ["December 2026 spam update", "8 December", "1 day, 4 hours"],
        ["December 2026 core update", "Preannounced 24 November", "Not yet released"],
      ],
    },
    {
      type: "p",
      text: "For context, 2025 ended with the December 2025 core update, which began on 11 December 2025 and ran for 18 days. The 2026 core updates were each completed in roughly two weeks or less.",
    },
    { type: "h3", text: "The November core update and the December spam update" },
    {
      type: "p",
      text: "Google released the [November 2026 core update](https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc) on 10 November, saying it applied globally and to all languages and could take up to two weeks. The dashboard marked it complete on 24 November. Two weeks later, the [December 2026 spam update](https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z) was released on 8 December with a rollout window of up to a week, and Google recorded it as complete on 9 December.",
    },

    { type: "h2", text: "What Google has said about the December core update" },
    {
      type: "p",
      text: "The preannouncement says the update focuses on improving how Google's systems understand and rank relevant content, including for longer and more complex questions, and on improving personalised results for people who have personalisation turned on. It applies to all locations and languages where Google Search is available, and Google's general core update guidance applies to it.",
    },
    {
      type: "callout",
      tone: "note",
      title: "Status as of 10 December 2026",
      text: "The dashboard entry contains only the 24 November notice that the update is scheduled for release in December 2026. Search Engine Roundtable reported that a Google spokesperson said there was no date yet and that the update was not imminent at the time of the notice.",
    },
    {
      type: "p",
      text: "Why announce in advance now? Google's new page on [staying informed about ranking updates](https://developers.google.com/search/docs/ranking/stay-informed) says it gives advance notice of significant ranking changes in line with the UK Competition and Markets Authority's fair ranking conduct requirement. We explain that requirement in a separate story on the [CMA's fair ranking rules for Google Search](/digital-pulse/cma-fair-ranking-google-search).",
    },

    { type: "h2", text: "Smaller core updates happen between the named ones" },
    {
      type: "p",
      text: "One documentation change from December 2025 matters for how you read the table above. Google's [documentation changelog](https://developers.google.com/search/updates) records that on 9 December 2025 it added a section to its core updates guidance explaining that smaller core updates happen between the major, named ones. The stated aim is to make clear that sites which improve their content can see gains without waiting for the next named update.",
    },
    {
      type: "p",
      text: "The practical consequence is that not every ranking movement has a dashboard entry. A dip in mid-July, for example, falls outside every incident window listed for 2026, so a named update is not the obvious explanation; check technical causes such as indexing, redirects or server errors first.",
    },

    { type: "h2", text: "What site owners should do now" },
    {
      type: "steps",
      title: "A sensible response while the December core update is pending",
      items: [
        { title: "Annotate your reporting", text: "Mark every 2026 update start and completion date in your analytics and Search Console exports, so traffic changes can be lined up against confirmed events." },
        { title: "Wait for completion", text: "Google's guidance is to wait until an update is marked complete on the dashboard and then allow at least a week of data before judging its effect." },
        { title: "Compare like with like", text: "In the Search Console Performance report, compare a period after rollout with an equivalent period before it, and segment by page type and query." },
        { title: "Separate spam from core", text: "If a drop lines up with the December spam update, review Google's spam policies and the Manual actions report before assuming a core ranking reassessment." },
      ],
    },
    {
      type: "p",
      text: "If you need help working out whether a change is algorithmic or technical, our [SEO performance measurement guide](/blog/seo-reporting-and-measurement) covers how to build that comparison, and our [SEO team](/services/seo) can run the analysis for you.",
    },
    {
      type: "answer",
      question: "Does a core update penalise specific sites?",
      text: "No. Google describes core updates as broad changes to how its systems assess content overall. Spam updates are different: they target practices that break Google's spam policies. A site affected by a core update has not necessarily done anything wrong.",
    },

    { type: "h2", text: "What is still uncertain" },
    {
      type: "ul",
      items: [
        "**Timing.** Google has said only that the December core update is scheduled for December 2026. It may start close to the holiday period, which complicates year-on-year comparisons for retailers.",
        "**Personalisation.** Google has not published detail on how the personalisation changes will work. If more results vary by signed-in user, rank-tracking tools that check from a neutral location will show less of what real users see.",
        "**Whether advance notice continues.** Google's ranking pages describe advance notice as a standing practice, but this is the first core update to receive it, so the format may evolve.",
      ],
    },
    {
      type: "p",
      text: "For a wider view of what the year's documentation and policy changes mean for day-to-day SEO, see our analysis of [2026 Google Search changes for SEO practice](/digital-pulse/seo-industry-insights). The rest of our coverage is in the [SEO & Google Search category](/digital-pulse/category/search-seo).",
    },
  ],
  faqs: [
    {
      question: "Has the December 2026 core update started?",
      answer: "As of 10 December 2026, no. The Search Status Dashboard showed only the 24 November preannouncement, which says the update is scheduled for release in December 2026.",
    },
    {
      question: "How many spam updates did Google confirm in 2026?",
      answer: "Five, according to the Search Status Dashboard: March, June, August, September and December 2026. The December update rolled out between 8 and 9 December.",
    },
    {
      question: "Where can I follow future updates?",
      answer: "Google lists the Search Status Dashboard, the Search Central blog and its documentation changelog as the places it posts notices, and each has a feed you can subscribe to.",
    },
  ],
  sources: [
    { title: "Google Search Status Dashboard: ranking incident history", publisher: "Google", url: "https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history", kind: "primary" },
    { title: "December 2026 core update (incident)", publisher: "Google Search Status Dashboard", url: "https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X", date: "2026-11-24", kind: "primary" },
    { title: "November 2026 core update (incident)", publisher: "Google Search Status Dashboard", url: "https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc", date: "2026-11-10", kind: "primary" },
    { title: "December 2026 spam update (incident)", publisher: "Google Search Status Dashboard", url: "https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z", date: "2026-12-08", kind: "primary" },
    { title: "Latest Google Search documentation updates", publisher: "Google Search Central", url: "https://developers.google.com/search/updates", kind: "primary" },
    { title: "How to stay informed on Google Search ranking updates", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/ranking/stay-informed", kind: "primary" },
    { title: "Google Preannounces December 2026 Core Update", publisher: "Search Engine Roundtable", url: "https://www.seroundtable.com/google-december-2026-core-update-42615.html", date: "2026-11-24", kind: "secondary" },
  ],
  relatedPulse: ["seo-industry-insights", "cma-fair-ranking-google-search"],
  relatedBlog: ["seo-reporting-and-measurement", "common-seo-mistakes", "seo-strategy-for-businesses"],
  services: ["seo"],
  tools: [],
};
