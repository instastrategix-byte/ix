import type { PulseUpdate } from "../types";

export const updates: PulseUpdate[] = [
  {
    id: "nextjs-16-5-released",
    date: "2026-12-02",
    organisation: "Next.js (Vercel)",
    headline: "Next.js 16.5 released with faster Turbopack builds and cross-deployment caching",
    summary:
      "Next.js 16.5 cut cold compile time on Vercel's dashboard benchmark from 183 to 44 seconds, lets 'use cache: remote' entries carry over between deployments, and adds experimental Go route handlers.",
    category: "web-design-development",
    topics: ["frameworks", "developer-tools"],
    source: { title: "Next.js 16.5", publisher: "Next.js (Vercel)", url: "https://nextjs.org/blog/next-16-5", date: "2026-12-02", kind: "primary" },
    articleSlug: "nextjs-16-5-react-19-3-business-websites",
    verifiedOn: "2026-12-10",
  },
  {
    id: "scroll-driven-animations-baseline-october-2026",
    date: "2026-10-29",
    organisation: "web.dev (Google)",
    headline: "Scroll-driven animations become Baseline Newly available after Firefox 159",
    summary:
      "web.dev's October 2026 roundup reported that scroll-driven animations, scoped custom element registries and CSS typed arithmetic are now supported across all core browsers.",
    category: "web-design-development",
    topics: ["web-platform", "browsers"],
    source: { title: "New to the web platform in October", publisher: "web.dev (Google)", url: "https://web.dev/blog/web-platform-10-2026", date: "2026-10-29", kind: "primary" },
    articleSlug: "interop-2026-baseline-css-features-designers",
    verifiedOn: "2026-12-10",
  },
  {
    id: "en-301-549-v4-1-1-wcag-2-2",
    date: "2026-09-07",
    organisation: "AccessibleEU (European Commission)",
    headline: "European accessibility standard EN 301 549 updated to WCAG 2.2",
    summary:
      "EN 301 549 v4.1.1 adopts WCAG 2.2 for websites, software and documents. AccessibleEU says it is not yet the legal reference for the European Accessibility Act until cited in the Official Journal.",
    category: "web-design-development",
    topics: ["accessibility"],
    source: {
      title: "The European accessibility standard EN 301 549 has been updated",
      publisher: "AccessibleEU (European Commission)",
      url: "https://accessible-eu-centre.ec.europa.eu/content-corner/news/european-accessibility-standard-en-301-549-has-been-updated-2026-09-07_en",
      date: "2026-09-07",
      kind: "primary",
    },
    articleSlug: "web-accessibility-deadlines-2026-ada-title-ii-eaa",
    verifiedOn: "2026-12-10",
  },
];
