import type { Article } from "../types";

export const article: Article = {
  slug: "core-web-vitals-guide",
  title: "Website Performance and Core Web Vitals",
  metaTitle: "Core Web Vitals: How to Diagnose and Fix LCP, INP, CLS",
  metaDescription:
    "A practical guide to Core Web Vitals: what LCP, INP and CLS measure, field vs lab data, the usual causes of each failure, the fixes and performance budgets.",
  excerpt:
    "How to read Core Web Vitals properly, trace a poor LCP, INP or CLS score back to its real cause, and keep performance from sliding once it is fixed.",
  category: "Web Development",
  primaryKeyword: "core web vitals",
  relatedKeywords: [
    "how to improve largest contentful paint",
    "how to fix interaction to next paint",
    "what causes cumulative layout shift",
    "field data vs lab data",
    "website performance budget",
    "do core web vitals affect rankings",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Each Core Web Vital breaks into sub-parts; diagnosing which sub-part is slow is faster than applying generic speed tips.",
    "Field data from real users decides whether you pass; lab tools such as Lighthouse are for reproducing and debugging problems.",
    "Most LCP problems are discovery and priority problems, most INP problems are long JavaScript tasks, and most CLS problems are missing reserved space.",
    "Google treats Core Web Vitals as one page experience signal among many — relevance still wins — so fix them for users first.",
    "A performance budget enforced in your build stops a fixed site drifting back into the red.",
  ],
  intro: [
    "Performance reports are easy to generate and hard to act on. PageSpeed Insights hands you a score and a list of “opportunities”, but a generic tip — compress images, minify CSS — may have nothing to do with why your particular page is slow.",
    "This guide takes a diagnostic approach instead: for each Core Web Vital, what it measures, how to split it into parts, the common causes and the fixes that address them — then how to prevent regressions, and what the metrics mean for search.",
  ],
  body: [
    { type: "h2", text: "What Core Web Vitals measure, and how they are scored" },
    {
      type: "p",
      text: "Core Web Vitals are Google's three user-centred measures of loading, responsiveness and visual stability. Each is judged at the 75th percentile of real page loads, separately for mobile and desktop, which means a page passes only when at least three in four visits meet the target.",
    },
    {
      type: "table",
      caption: "Core Web Vitals thresholds (75th percentile of page loads)",
      head: ["Metric", "What it captures", "Good", "Needs improvement", "Poor"],
      rows: [
        ["Largest Contentful Paint (LCP)", "When the main content becomes visible", "≤ 2.5 s", "2.5–4.0 s", "> 4.0 s"],
        ["Interaction to Next Paint (INP)", "How quickly the page visibly responds to clicks, taps and key presses", "≤ 200 ms", "200–500 ms", "> 500 ms"],
        ["Cumulative Layout Shift (CLS)", "How much visible content moves unexpectedly", "≤ 0.1", "0.1–0.25", "> 0.25"],
      ],
    },
    {
      type: "p",
      text: "Two details catch people out. INP observes clicks, taps and key presses (not hovering or scrolling) and reports the longest interaction of the visit, ignoring outliers — not the first. CLS is not a running total: shifts are grouped into “session windows” (less than one second apart, five seconds at most), the worst window is the score, and shifts within 500 milliseconds of user input are excluded.",
    },
    {
      type: "answer",
      question: "What is a good Core Web Vitals score?",
      text: "A page has good Core Web Vitals when, for at least 75% of real visits, Largest Contentful Paint is 2.5 seconds or less, Interaction to Next Paint is 200 milliseconds or less, and Cumulative Layout Shift is 0.1 or less. Search Console labels a group of URLs by its worst metric, so one poor metric marks the whole group as poor.",
    },

    { type: "h2", text: "Field data versus lab data" },
    {
      type: "p",
      text: "Field data comes from real Chrome users via the Chrome User Experience Report (CrUX), over a rolling 28-day window; Search Console's Core Web Vitals report uses it, and it decides whether you pass. Lab data comes from one simulated load, such as Lighthouse, on a fixed device and network.",
    },
    {
      type: "compare",
      title: "Which data to use, and when",
      left: {
        label: "Field data (CrUX, real-user monitoring)",
        items: [
          "Reflects real devices, networks, caches and behaviour",
          "A distribution of results, reported at the 75th percentile",
          "Lags by up to 28 days after a fix",
          "Use it to decide what to fix and to confirm success",
        ],
      },
      right: {
        label: "Lab data (Lighthouse, DevTools)",
        items: [
          "One repeatable load under fixed conditions",
          "Cold cache, no real interactions",
          "Gives instant feedback while you work",
          "Use it to reproduce and debug a known problem",
        ],
      },
    },
    {
      type: "p",
      text: "Expect the two to disagree. A lab run misses personalised content, cached repeat visits and shifts that happen after scrolling. It cannot measure INP at all, because nobody interacts; Total Blocking Time is the nearest proxy, and a page can have good TBT and poor INP. When they conflict, trust the field and use the lab to work out why.",
    },
    {
      type: "callout",
      tone: "tip",
      title: "Add your own real-user monitoring",
      text: "CrUX's 28-day window makes it slow to confirm fixes. Collecting the metrics yourself with the `web-vitals` JavaScript library gives per-template data within days.",
    },

    { type: "h2", text: "Diagnosing and fixing Largest Contentful Paint" },
    {
      type: "p",
      text: "LCP is the moment the largest image, video poster or text block in the viewport is rendered. web.dev splits it into four sub-parts, and finding the oversized one is most of the diagnosis.",
    },
    {
      type: "table",
      caption: "The four LCP sub-parts, with web.dev's suggested share of the total",
      head: ["Sub-part", "What it covers", "Rough target share", "Typical fix"],
      rows: [
        ["Time to First Byte", "Waiting for the HTML", "About 40%", "Caching, CDN, fewer redirects, faster server work"],
        ["Resource load delay", "Gap before the LCP image starts downloading", "Under 10%", "Put the image in the HTML; raise its priority"],
        ["Resource load duration", "Downloading the LCP image", "About 40%", "Right-size, AVIF or WebP, CDN, caching"],
        ["Element render delay", "Gap between download and paint", "Under 10%", "Less render-blocking CSS and JS; no hiding scripts"],
      ],
    },
    {
      type: "p",
      text: "Resource load delay is the sub-part web.dev says to fix first. The browser cannot fetch an image it has not discovered, so a hero set as a CSS background or injected by a slider script starts late. The fixes:",
    },
    {
      type: "ul",
      items: [
        "Reference the LCP image with a plain `<img>` in the server-rendered HTML, not only in CSS or JavaScript.",
        "Add `fetchpriority=\"high\"` to that image — and to no more than one or two images per page.",
        "Never lazy-load the LCP image; reserve `loading=\"lazy\"` for images below the fold.",
        "Serve critical images from your own origin where you can, avoiding an extra connection to a third-party host.",
        "Remove anti-flicker snippets from A/B testing tools that hide the page until a script loads.",
      ],
    },
    {
      type: "p",
      text: "If TTFB dominates instead, look upstream: missing page caching, redirect chains from campaign URLs, or query strings that bypass the cache. And fix sub-parts together — compress an image that stays hidden behind a script, and render delay simply grows.",
    },

    { type: "h2", text: "Diagnosing and fixing Interaction to Next Paint" },
    {
      type: "p",
      text: "INP measures the time from a user's input to the next frame the browser paints. It also has three components: input delay (waiting for the main thread to become free), processing duration (running your event handlers) and presentation delay (calculating layout and painting the result).",
    },
    {
      type: "flow",
      title: "Anatomy of a single interaction",
      items: ["Tap or key press", "Input delay", "Event handlers run", "Layout & paint", "Next frame shown"],
    },
    { type: "h3", text: "Long tasks are the usual culprit" },
    {
      type: "p",
      text: "The main thread does one thing at a time, and any task over 50 milliseconds is a long task. A tap that lands during one — a tag manager parsing marketing scripts, or a framework hydrating a large page — has to wait. Record a slow interaction in Chrome DevTools and look for long blocks of scripting.",
    },
    {
      type: "steps",
      title: "INP fixes, in order of typical payoff",
      items: [
        { title: "Cut script at load", text: "Audit third-party tags and remove those nobody uses. Defer the rest so they do not compete with early interactions." },
        { title: "Yield inside handlers", text: "Update the UI first, then yield. web.dev lists `scheduler.yield()` in Chrome, Edge and Firefox but not Safari, so fall back to `setTimeout`." },
        { title: "Defer non-urgent work", text: "Analytics calls, autosave and recalculation can run after the next paint, not before it." },
        { title: "Avoid layout thrashing", text: "Batch DOM reads and writes; reading a size immediately after changing a style forces synchronous layout." },
        { title: "Shrink the DOM", text: "Large DOMs make every repaint expensive. `content-visibility` can skip rendering work for off-screen sections." },
      ],
    },

    { type: "h2", text: "Diagnosing and fixing Cumulative Layout Shift" },
    {
      type: "p",
      text: "Layout shift happens when something appears or resizes after nearby content is drawn. The fix is nearly always to reserve space first. Load the page on a throttled mobile profile, scroll slowly and watch what moves; the element that jumps is rarely the one at fault — look for whatever appeared above it.",
    },
    {
      type: "table",
      caption: "Common causes of layout shift and their fixes",
      head: ["Cause", "Fix"],
      rows: [
        ["Images and video without dimensions", "Set `width` and `height` attributes so the browser can compute the aspect ratio before download"],
        ["Ads, embeds and iframes", "Reserve a slot with `min-height` or `aspect-ratio`, sized to the smallest likely creative; do not collapse it if nothing loads"],
        ["Banners and notices injected at the top", "Overlay them, or place dynamic content lower in the viewport"],
        ["Web fonts swapping in", "Use a closely matched fallback with `size-adjust`, preload key fonts, or `font-display: optional`"],
        ["Animations of `top`, `left` or `height`", "Animate `transform` instead, which does not trigger layout"],
      ],
    },
    {
      type: "p",
      text: "Also make pages eligible for the back/forward cache, which restores them instantly without reshuffling content. web.dev's advice is blunt: never use the `unload` event (use `pagehide`), and note that `Cache-Control: no-store` pages may not qualify.",
    },

    { type: "h2", text: "Performance budgets: keeping the gains" },
    {
      type: "p",
      text: "Sites rarely stay fast by accident; one new chat widget or analytics tag can undo months of work. A performance budget sets agreed limits, and web.dev groups them into three kinds: quantity-based (page weight, JavaScript size, number of third-party requests), milestone timings (LCP and similar metrics) and rule-based (a minimum Lighthouse score).",
    },
    {
      type: "ol",
      items: [
        "Set budgets per template — a product page and a blog post have different needs.",
        "Pair a quantity budget developers control, such as compressed JavaScript per route, with user-centred timings.",
        "Enforce them in continuous integration with Lighthouse CI, so a breaching pull request fails before release.",
        "Review field data monthly; passing lab budgets alongside worsening CrUX usually points to tags added outside the codebase.",
      ],
    },

    { type: "h2", text: "Core Web Vitals and search: keeping it in proportion" },
    {
      type: "p",
      text: "Google highly recommends good Core Web Vitals and says they align with what its core ranking systems seek to reward. It is equally clear on the limits: there is no single page experience signal, and Search still shows the most relevant content even when its page experience is sub-par.",
    },
    {
      type: "p",
      text: "The stronger case is commercial: slow, sluggish, jumpy pages make it harder to read, compare and enquire. That is why we treat performance as part of [building a high-converting business website](/blog/high-converting-business-website) rather than as an SEO checkbox, and why it features in every [technical SEO audit](/blog/technical-seo-audit-framework). Server hardening, CDNs and HTTP/2 or HTTP/3 are covered separately in our guide to [website security and performance](/blog/website-security-and-performance).",
    },
  ],
  faqs: [
    {
      question: "Why does PageSpeed Insights show a good score but Search Console says my pages are poor?",
      answer:
        "The headline score in PageSpeed Insights comes from a single lab test, while Search Console uses 28 days of field data from real Chrome users. Real visitors on slower phones, with consent banners and personalised content, often have a worse experience than the lab simulation. Prioritise the field result.",
    },
    {
      question: "How long does it take for Core Web Vitals fixes to show in Search Console?",
      answer:
        "Because CrUX reports a rolling 28-day window, improvements appear gradually and take roughly four weeks to be fully reflected. Search Console's validation feature also runs a 28-day monitoring period. Your own real-user monitoring will confirm a fix much sooner.",
    },
    {
      question: "What replaced First Input Delay?",
      answer:
        "Interaction to Next Paint replaced First Input Delay as the responsiveness Core Web Vital. FID measured only the delay before the first interaction was handled; INP covers the full latency, through to the next paint, of interactions across the whole visit.",
    },
  ],
  conclusion: [
    "Core Web Vitals reward a diagnostic habit: read the field data, find the failing template, split the metric into its sub-parts and fix the part that is actually slow. Most improvements come from a short list — discoverable, prioritised hero images; less JavaScript competing for the main thread; and space reserved for anything that loads late — followed by a budget that keeps them in place.",
    "If your templates need deeper changes, our [website development team](/services/website-development) builds and refactors sites with performance budgets from the outset, and our [SEO specialists](/services/seo) can tie the results back to search visibility.",
  ],
  sources: [
    { title: "Largest Contentful Paint (LCP)", publisher: "web.dev", url: "https://web.dev/articles/lcp", date: "2025-09-04" },
    { title: "Optimize Largest Contentful Paint", publisher: "web.dev", url: "https://web.dev/articles/optimize-lcp", date: "2025-03-31" },
    { title: "Interaction to Next Paint (INP)", publisher: "web.dev", url: "https://web.dev/articles/inp", date: "2025-09-02" },
    { title: "Optimize Interaction to Next Paint", publisher: "web.dev", url: "https://web.dev/articles/optimize-inp", date: "2025-09-02" },
    { title: "Optimize long tasks", publisher: "web.dev", url: "https://web.dev/articles/optimize-long-tasks", date: "2024-12-19" },
    { title: "Cumulative Layout Shift (CLS)", publisher: "web.dev", url: "https://web.dev/articles/cls" },
    { title: "Optimize Cumulative Layout Shift", publisher: "web.dev", url: "https://web.dev/articles/optimize-cls", date: "2025-02-07" },
    { title: "Why lab and field data can be different (and what to do about it)", publisher: "web.dev", url: "https://web.dev/articles/lab-and-field-data-differences" },
    { title: "Back/forward cache", publisher: "web.dev", url: "https://web.dev/articles/bfcache", date: "2026-10-16" },
    { title: "Performance budgets 101", publisher: "web.dev", url: "https://web.dev/articles/performance-budgets-101" },
    { title: "Core Web Vitals report", publisher: "Google Search Console Help", url: "https://support.google.com/webmasters/answer/9205520" },
    { title: "Understanding Core Web Vitals and Google search results", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/core-web-vitals" },
    { title: "Understanding page experience in Google Search results", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/page-experience" },
  ],
  related: ["technical-seo-audit-framework", "website-security-and-performance", "nextjs-website-development", "mobile-first-website-design"],
  services: ["website-development", "seo"],
  tools: ["conversion-rate-calculator"],
};
