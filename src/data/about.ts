import { Compass, Gauge, HandCoins, KeyRound, ScanSearch, UserCheck } from "lucide-react";
import type { Value } from "@/types";
import type { MediaSlot } from "@/data/service-media";

/**
 * About page content. Editorial rule, as on the service pages: no invented
 * history, headcounts, client numbers or results. Describe how we work.
 */

/** How we work: commitments a client can hold us to. */
export const values: Value[] = [
  {
    title: "Scoped before we start",
    description: "You see the plan, the deliverables and the timeline before you commit. No open-ended retainers with nothing written down.",
    icon: ScanSearch,
  },
  {
    title: "Measured against your baseline",
    description: "We report on your numbers and where they started, not on industry averages or someone else's case study.",
    icon: Gauge,
  },
  {
    title: "Honest about fit",
    description: "If a channel or a service is the wrong lever for your goal, we say so, even when that means a smaller project.",
    icon: Compass,
  },
  {
    title: "People in the loop",
    description: "AI does the repetitive work. People review anything that reaches a customer or changes a record that matters.",
    icon: UserCheck,
  },
  {
    title: "You own everything",
    description: "Ad accounts, analytics, code, content and automations stay in your name, documented so your team can run them.",
    icon: KeyRound,
  },
  {
    title: "Budget treated like ours",
    description: "Spend goes where it can be measured. We would rather cut a channel than keep reporting on one that isn't working.",
    icon: HandCoins,
  },
];

/** The twelve services, grouped by the job they do. */
export const pillars: { title: string; description: string; slugs: string[] }[] = [
  {
    title: "Strategy",
    description: "Where to compete, which channels to use and how progress is measured.",
    slugs: ["digital-marketing-strategy"],
  },
  {
    title: "Visibility",
    description: "Being found in Google, in local results and in AI answers.",
    slugs: ["seo", "local-seo", "geo-ai-search", "content-marketing"],
  },
  {
    title: "Demand",
    description: "Reaching buyers through paid and social channels and turning interest into enquiries.",
    slugs: ["google-ads", "meta-ads", "social-media", "lead-generation"],
  },
  {
    title: "Conversion & automation",
    description: "Websites, funnels and AI workflows that turn visits into customers and remove manual work.",
    slugs: ["website-development", "marketing-funnels", "ai-automation"],
  },
];

const slot = (id: string, caption: string, alt: string, ratio: MediaSlot["ratio"]): MediaSlot => ({ id, src: null, alt, caption, ratio });

/**
 * About page image slots. Put files in /public/images/about/ and set `src`,
 * e.g. "/images/about/studio.jpg". Until then a branded placeholder shows.
 */
export const aboutMedia: [MediaSlot, MediaSlot, MediaSlot, MediaSlot] = [
  slot("studio", "Where the work happens", "The Instastrategix team at work in the studio", "landscape"),
  slot("workshop", "Strategy workshops", "A strategy workshop with a client team", "portrait"),
  slot("build", "Build and launch", "Designers and developers reviewing a website build", "square"),
  slot("review", "Reporting sessions", "Reviewing campaign performance with a client", "landscape"),
];
