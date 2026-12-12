import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "interop-2026-baseline-css-features-designers",
  headline: "Interop 2026 at year end: anchor positioning and scroll-driven animations now work in every major browser",
  subtitle:
    "Two long-requested CSS features crossed into Baseline in 2026, as browser makers worked through Interop 2026's 20 focus areas. What designers can now rely on, and what is still in progress.",
  metaTitle: "Interop 2026: CSS Features Now Baseline for Designers",
  metaDescription:
    "Anchor positioning, the Navigation API and scroll-driven animations reached Baseline in 2026. What Interop 2026 targets and what designers can use now.",
  category: "web-design-development",
  tags: ["web-platform", "browsers", "web-performance"],
  format: "trend-watch",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "Interop 2026 runs to the end of the year and final scores had not been published when we checked. Baseline status is as reported in web.dev's monthly roundups up to October 2026.",
  },
  takeaways: [
    "CSS anchor positioning and the Navigation API became Baseline Newly available in January 2026, when Firefox 147 shipped them.",
    "Scroll-driven animations reached Baseline Newly available in October 2026, after Firefox 159 enabled them by default.",
    "Interop 2026, announced on 12 February 2026, set 20 focus areas including container style queries, dialogs and popovers, and cross-document view transitions.",
    "Newly available means every core browser supports a feature; web.dev only treats it as Widely available 30 months later, so fallbacks still matter.",
  ],
  intro: [
    "On 29 October 2026, Google's web.dev monthly roundup recorded that scroll-driven animations had become Baseline Newly available, after Firefox 159 switched them on by default. It is the latest in a run of CSS features that, during 2026, moved from \"works in some browsers\" to \"works in all of them\", following anchor positioning and the Navigation API earlier in the year.",
    "Much of that progress traces back to Interop, the annual project in which Apple, Google, Igalia, Microsoft and Mozilla agree which features to make behave consistently. Interop 2026 was announced on 12 February 2026 with 20 focus areas. This trend watch sets out what has shipped, what is still being worked on, and what it means for the businesses and designers who commission websites.",
  ],
  body: [
    { type: "h2", text: "What Baseline status tells a business" },
    {
      type: "p",
      text: "Baseline is the labelling web.dev uses to say when a feature is safe to build on. A feature is **Newly available** when it is supported by all of the core browsers: Chrome, Edge, Firefox and Safari, on desktop and mobile. It becomes **Widely available** once 30 months have passed since that date, at which point web.dev says most sites can use it without worrying about support.",
    },
    {
      type: "p",
      text: "The gap between the two stages is the practical point for site owners. Newly available features will not work for visitors on older browser versions, so they suit enhancements that degrade gracefully rather than anything a purchase or enquiry depends on. That distinction belongs in any [website development](/services/website-development) brief that mentions modern CSS.",
    },
    {
      type: "compare",
      title: "How to treat each Baseline stage",
      left: {
        label: "Newly available",
        items: [
          "Supported in current versions of all core browsers",
          "Use as progressive enhancement with a fallback",
          "Good for motion, layout polish and interface refinements",
        ],
      },
      right: {
        label: "Widely available",
        items: [
          "At least 30 months since cross-browser support arrived",
          "Safe for most sites without special handling",
          "Suitable for core layout and critical user journeys",
        ],
      },
    },
    { type: "h2", text: "The features that crossed the line in 2026" },
    {
      type: "p",
      text: "web.dev's \"New to the web platform\" series records each month's milestones. The entries below are the ones most relevant to design and front-end work in the editions we checked.",
    },
    {
      type: "table",
      caption: "Selected features that became Baseline Newly available in 2026, as reported by web.dev",
      head: ["Feature", "Month reached", "Release that completed support", "Why designers care"],
      rows: [
        ["CSS anchor positioning", "January 2026", "Firefox 147", "Tooltips, menus and popovers can be placed relative to another element in CSS"],
        ["Navigation API", "January 2026", "Firefox 147", "A standard way to handle in-page navigation in single-page experiences"],
        ["`sizes=\"auto\"` for lazy-loaded images", "September 2026", "Safari 27", "Lets the browser work out image sizes for lazy-loaded responsive images"],
        ["Scroll-driven animations", "October 2026", "Firefox 159", "Animations that progress with scroll position, declared in CSS"],
        ["Scoped custom element registries", "October 2026", "Firefox 159", "Reduces naming clashes when several component libraries share a page"],
      ],
    },
    {
      type: "p",
      text: "Same-document view transitions, which animate changes within a page, reached Baseline Newly available through Interop 2025, according to web.dev's Interop 2026 announcement. Mozilla's launch post lists them alongside anchor positioning, the Navigation API, CSS `@scope` and the URLPattern API as features now available across browsers after that cycle.",
    },
    { type: "h2", text: "Interop 2025 set up this year's gains" },
    {
      type: "p",
      text: "Mozilla reported that Interop 2025 closed with Chrome at 99, Edge at 98, Firefox at 99 and Safari at 98 on the project's test scores, and that the combined score, which counts only tests passing in every browser, rose from 25 to 95 over the year. Several of the features in the table above were Interop 2025 focus areas that shipped in the final browser early in 2026.",
    },
    {
      type: "flow",
      title: "How a feature moves from proposal to safe default",
      items: ["Proposal submitted to Interop", "Chosen as a focus area", "Shared tests improved", "Last core browser ships", "Baseline Newly available", "30 months later: Widely available"],
    },
    { type: "h2", text: "What Interop 2026 is working on" },
    {
      type: "p",
      text: "The [web.dev announcement](https://web.dev/blog/interop-2026) lists 20 focus areas. For design and front-end teams, the most relevant are:",
    },
    {
      type: "ul",
      items: [
        "**Container style queries**: styling an element based on custom property values set on its container.",
        "**Dialogs and popovers**: more consistent behaviour for native modal and pop-up interfaces.",
        "**View transitions**: improving same-document transitions and working on cross-document transitions between pages.",
        "**Scroll-driven animations and scroll snap**: closing remaining differences between browsers.",
        "**New CSS functions**: `attr()`, `contrast-color()` and `shape()`, plus the `zoom` property.",
        "**Anchor positioning**: carried over from 2025, using only the 2025 tests.",
      ],
    },
    {
      type: "p",
      text: "The remaining areas cover platform plumbing such as IndexedDB, WebRTC, WebTransport, fetch uploads and ranges, and WebAssembly integration. The group also opened investigations into accessibility testing, JPEG XL, mobile testing and WebVTT captions, which may become focus areas in future years.",
    },
    {
      type: "callout",
      tone: "note",
      title: "Counts differ between participants",
      text: "web.dev and Mozilla describe 20 focus areas. Microsoft's Edge team listed 18 in its own post, which omits anchor positioning and the `zoom` property from its list. We did not find an explanation for the difference, so we use the figure given by web.dev and Mozilla.",
    },
    { type: "h2", text: "What to do with this now" },
    {
      type: "steps",
      title: "A practical response for site owners and designers",
      items: [
        { title: "List script-driven interface patterns", text: "Identify tooltips, dropdowns and scroll effects built with JavaScript libraries. Where anchor positioning or scroll-driven animations now cover the need, a CSS version may mean less code to maintain." },
        { title: "Keep fallbacks for Newly available features", text: "Make sure layouts still work if the feature is missing, because visitors on older browser versions will not get it." },
        { title: "Respect motion preferences", text: "Scroll-linked and transition animations should honour reduced-motion settings. Our [accessibility guide](/blog/web-accessibility-guide) covers motion and other WCAG checks." },
        { title: "Measure before and after", text: "Check that any rebuild improves, or at least does not harm, real-user performance. The [Core Web Vitals guide](/blog/core-web-vitals-guide) explains what to watch." },
      ],
    },
    {
      type: "p",
      text: "Framework teams are building on the same browser features. React 19.3 made its view transition component stable in September 2026, which we cover in our [Next.js and React analysis](/digital-pulse/nextjs-16-5-react-19-3-business-websites).",
    },
    { type: "h2", text: "What is still uncertain" },
    {
      type: "p",
      text: "Mozilla's post is explicit that Interop focus areas are commitments to work on, not features that have already shipped. In the web.dev roundups we checked, we did not find container style queries, cross-document view transitions or `contrast-color()` described as Baseline, so treat them as in progress until a browser release confirms otherwise. Final Interop 2026 scores are tracked on the public dashboard at wpt.fyi and are normally summarised by participants after the year closes. More updates will appear in our [web design and development coverage](/digital-pulse/category/web-design-development).",
    },
  ],
  faqs: [
    {
      question: "Can I use CSS anchor positioning on a business website now?",
      answer: "Yes, as an enhancement. It has been Baseline Newly available since January 2026, so current versions of all core browsers support it, but visitors on older versions will not. Keep a fallback position for any tooltip or menu that matters.",
    },
    {
      question: "Is Interop the same as Baseline?",
      answer: "No. Interop is a yearly agreement between browser makers about which features to fix and test together. Baseline is web.dev's label for when a feature is supported across the core browsers, which often follows Interop work.",
    },
  ],
  sources: [
    { title: "Interop 2026: Continuing to improve the web for developers", publisher: "web.dev (Google)", url: "https://web.dev/blog/interop-2026", date: "2026-02-12", kind: "primary" },
    { title: "Launching Interop 2026", publisher: "Mozilla Hacks", url: "https://hacks.mozilla.org/2026/02/launching-interop-2026/", date: "2026-02-12", kind: "primary" },
    { title: "Microsoft Edge and Interop 2026", publisher: "Microsoft Edge Blog", url: "https://blogs.windows.com/msedgedev/2026/02/12/microsoft-edge-and-interop-2026/", date: "2026-02-12", kind: "primary" },
    { title: "New to the web platform in January", publisher: "web.dev (Google)", url: "https://web.dev/blog/web-platform-01-2026", date: "2026-01-30", kind: "primary" },
    { title: "New to the web platform in September", publisher: "web.dev (Google)", url: "https://web.dev/blog/web-platform-09-2026", date: "2026-10-02", kind: "primary" },
    { title: "New to the web platform in October", publisher: "web.dev (Google)", url: "https://web.dev/blog/web-platform-10-2026", date: "2026-10-29", kind: "primary" },
    { title: "Baseline", publisher: "web.dev (Google)", url: "https://web.dev/baseline", kind: "primary" },
  ],
  relatedPulse: ["nextjs-16-5-react-19-3-business-websites", "web-accessibility-deadlines-2026-ada-title-ii-eaa"],
  relatedBlog: ["core-web-vitals-guide", "web-accessibility-guide", "mobile-first-website-design"],
  services: ["website-development"],
  tools: [],
};
