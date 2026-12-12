import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "chrome-cookies-stay-privacy-sandbox-retired",
  headline: "Chrome keeps third-party cookies while Google dismantles the Privacy Sandbox ad APIs",
  subtitle:
    "Google dropped its cookie phase-out, then retired Topics, Protected Audience and Attribution Reporting for low adoption. Here is what is left, what is being removed from Chrome, and what it means for campaign measurement.",
  metaTitle: "Chrome Cookies Stay, Privacy Sandbox APIs Retired",
  metaDescription:
    "Google kept third-party cookies in Chrome and is retiring Topics, Protected Audience and Attribution Reporting. What changed and what advertisers should do.",
  category: "marketing-advertising",
  tags: ["privacy", "browsers", "measurement"],
  format: "explainer",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "Chrome's removal timetable for the retired APIs was still being revised by Chromium engineers in June 2026. Check Chrome's developer channels for the final milestone before removing any integration.",
  },
  takeaways: [
    "Google confirmed in April 2025 that Chrome will keep third-party cookies and will not show a standalone cookie prompt; users manage cookies in existing settings.",
    "On 17 October 2025 Google retired most Privacy Sandbox technologies, including Topics, Protected Audience and Attribution Reporting, citing low adoption.",
    "CHIPS, FedCM and Private State Tokens survive, and Google says it will back a cross-browser attribution standard through the W3C.",
    "The UK competition regulator released Google from its Privacy Sandbox commitments on the same day, ending its formal oversight of the programme.",
    "Cookie-based tools keep working in Chrome, but Safari, Firefox, Incognito and consent rules still limit them, so first-party measurement remains the safer foundation.",
  ],
  intro: [
    "For five years, advertisers planned around a single assumption: third-party cookies would disappear from Chrome, and Google's Privacy Sandbox would replace them. Both halves of that assumption are now void. Google decided in April 2025 to keep cookies, and in October 2025 it retired the bulk of the Sandbox technologies that were built to succeed them.",
    "This explainer sets out what was announced, what is still in Chrome, what is being removed, and how marketers should treat cookie-based targeting and attribution going into 2027.",
  ],
  body: [
    { type: "h2", text: "What Google decided, and when" },
    {
      type: "p",
      text: "The reversal happened in two steps, both announced by Anthony Chavez, Google's vice president for Privacy Sandbox. On 22 April 2025 he wrote that Chrome would [maintain its current approach to third-party cookie choice](https://privacysandbox.google.com/blog/privacy-sandbox-next-steps) and would not roll out a new standalone prompt asking people to decide. Google cited \"divergent perspectives\" across the industry on any change that could affect the availability of third-party cookies.",
    },
    {
      type: "p",
      text: "Six months later, on 17 October 2025, Google published an [update on Privacy Sandbox technologies](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies) saying that, in light of low adoption, it would retire most of the programme. Google said it would phase the technologies out through Chrome's and Android's normal deprecation processes.",
    },
    {
      type: "flow",
      title: "How the cookie plan unwound",
      items: [
        "July 2024: Google drops full deprecation in favour of user choice",
        "April 2025: no standalone prompt; cookies stay",
        "June 2025: UK CMA proposes releasing commitments",
        "October 2025: Sandbox APIs retired; CMA releases Google",
        "Chrome 144: retired APIs deprecated",
      ],
    },
    { type: "h2", text: "What is retired and what survives" },
    {
      type: "p",
      text: "The October list covers almost every API that advertisers and ad tech vendors were asked to test. A smaller set of technologies, mostly ones supported by other browsers, continue.",
    },
    {
      type: "table",
      caption: "Privacy Sandbox status, per Google's 17 October 2025 announcement",
      head: ["Technology", "What it did for advertising", "Status"],
      rows: [
        ["Topics (Chrome and Android)", "Interest-based targeting without cross-site cookies", "Retired"],
        ["Protected Audience (Chrome and Android)", "On-device remarketing auctions", "Retired"],
        ["Attribution Reporting (Chrome and Android)", "Conversion measurement without cross-site identifiers", "Retired; Google backs a W3C attribution standard instead"],
        ["Private Aggregation, Shared Storage, SelectURL", "Aggregate reporting and cross-site storage", "Retired"],
        ["Related Website Sets", "Cookie access across a company's own domains", "Retired"],
        ["IP Protection", "Masking IP addresses from third parties", "Retired"],
        ["CHIPS", "Partitioned cookies for embedded services", "Continues"],
        ["FedCM", "Browser-mediated sign-in", "Continues"],
        ["Private State Tokens", "Anti-fraud signals without identifiers", "Continues"],
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "The removal timetable is still moving",
      text: "Chromium engineers posted intents to deprecate Topics and Protected Audience in November 2025, planning deprecation in Chrome 144 and removal in Chrome 150. In a June 2026 update to the [Topics thread](https://groups.google.com/a/chromium.org/g/blink-dev/c/_R85yctz4Rs), the team reported usage had fallen to 4.9% of page loads and proposed a staged removal, with full removal of the implementation pushed to Chrome 152.",
    },
    { type: "h2", text: "Why the UK regulator stepped back" },
    {
      type: "p",
      text: "The Privacy Sandbox had been under binding commitments to the UK Competition and Markets Authority since February 2022, designed to stop Google favouring its own ad tech when it removed cookies. Once cookies were staying, the CMA proposed in June 2025 that the commitments were no longer necessary. On 17 October 2025 it [confirmed the release](https://www.gov.uk/cma-cases/investigation-into-googles-privacy-sandbox-browser-changes), saying it had reasonable grounds to believe its competition concerns no longer arose.",
    },
    {
      type: "p",
      text: "For advertisers, the practical consequence is that there is no longer a regulator-supervised timetable for Chrome's tracking changes. Future changes will follow Google's own product decisions and normal browser release processes.",
    },
    { type: "h2", text: "What this means for targeting and measurement" },
    {
      type: "p",
      text: "Cookie-based remarketing, frequency capping and view-through attribution keep working in Chrome for users who have not blocked third-party cookies. That removes a looming cliff edge, but it does not restore the measurement picture of a decade ago.",
    },
    {
      type: "ul",
      items: [
        "**Other browsers still block by default.** Safari and Firefox restrict third-party cookies, so cookie-based reach and attribution remain incomplete outside Chrome.",
        "**Chrome users can opt out.** Google's April 2025 post points people to Chrome's privacy and security settings, and Incognito already blocks third-party cookies by default.",
        "**Consent law is unchanged.** In the UK and EU, cookies used for advertising still need valid consent, whatever Chrome does.",
        "**Sandbox test work is now sunk cost.** Teams that built Topics or Protected Audience integrations should plan to remove them as Chrome strips the APIs out.",
      ],
    },
    {
      type: "answer",
      question: "Should advertisers go back to relying on third-party cookies?",
      text: "No. They remain useful in Chrome, but they cover a shrinking, consent-dependent slice of traffic. First-party data, server-side conversion tracking and modelled measurement inside ad platforms are the more durable base.",
    },
    { type: "h2", text: "What to do now" },
    {
      type: "steps",
      title: "A short checklist for marketing teams",
      items: [
        { title: "Audit Sandbox dependencies", text: "Ask your ad tech vendors whether any product still calls Topics, Protected Audience or Attribution Reporting, and how they will replace it." },
        { title: "Keep first-party tagging tidy", text: "Consistent campaign tagging with a [UTM builder](/tools/utm-builder) and clean conversion events matter more than any browser API for day-to-day reporting." },
        { title: "Check consent flows", text: "Make sure your consent banner and tag firing rules still match what your tags actually do." },
        { title: "Judge channels on blended results", text: "Compare platform-reported conversions with your own sales data; our guide to [digital marketing metrics](/blog/digital-marketing-metrics) covers which numbers to trust." },
      ],
    },
    {
      type: "p",
      text: "If paid search is a large share of your spend, our [Google Ads management](/services/google-ads) team can review conversion tracking and attribution settings as part of an account audit. For more change tracking, follow the [marketing and advertising desk](/digital-pulse/category/marketing-advertising).",
    },
  ],
  faqs: [
    {
      question: "Is Google still going to remove third-party cookies from Chrome?",
      answer: "Not under any announced plan. Since April 2025 Google's stated position is that Chrome keeps its current approach, letting users choose in Chrome's settings, with no standalone prompt.",
    },
    {
      question: "Does the retirement of Attribution Reporting affect Google Ads conversion tracking?",
      answer: "Google has not said that Google Ads conversion tracking depends on the API. The retirement affects tools built on the browser API itself; Google says it will work on a cross-browser attribution standard through the W3C instead.",
    },
  ],
  sources: [
    {
      title: "Next steps for Privacy Sandbox and tracking protections in Chrome",
      publisher: "Google Privacy Sandbox",
      url: "https://privacysandbox.google.com/blog/privacy-sandbox-next-steps",
      date: "2025-04-22",
      kind: "primary",
    },
    {
      title: "Update on Plans for Privacy Sandbox Technologies",
      publisher: "Google Privacy Sandbox",
      url: "https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies",
      date: "2025-10-17",
      kind: "primary",
    },
    {
      title: "Investigation into Google's 'Privacy Sandbox' browser changes",
      publisher: "UK Competition and Markets Authority",
      url: "https://www.gov.uk/cma-cases/investigation-into-googles-privacy-sandbox-browser-changes",
      date: "2025-10-17",
      kind: "primary",
    },
    {
      title: "Intent to Deprecate and Remove: Topics API",
      publisher: "Chromium blink-dev",
      url: "https://groups.google.com/a/chromium.org/g/blink-dev/c/_R85yctz4Rs",
      date: "2026-06-12",
      kind: "primary",
    },
    {
      title: "Intent to Deprecate and Remove: Protected Audience",
      publisher: "Chromium blink-dev",
      url: "https://groups.google.com/a/chromium.org/g/blink-dev/c/k_nubsMb97g",
      date: "2025-11-12",
      kind: "primary",
    },
  ],
  relatedPulse: ["google-ai-max-auto-upgrades-meta-advantage-plus-consolidation", "tiktok-us-joint-venture-advertisers-what-changed"],
  relatedBlog: ["digital-marketing-metrics", "performance-marketing-roi"],
  services: ["google-ads"],
  tools: ["utm-builder"],
};
