import type { CaseStudy } from "@/types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "vaultly-fintech-rebrand",
    title: "How Vaultly lifted demo requests 62% in six weeks",
    client: "Vaultly",
    category: "Web Design",
    summary:
      "A full rebrand and headless Next.js site rebuilt around a single conversion goal.",
    problem:
      "Vaultly's legacy site loaded slowly, buried its value proposition, and converted under 1% of traffic into demo requests. Sales lacked qualified pipeline.",
    solution:
      "We rebuilt the site on Next.js with a headless CMS, rewrote the messaging around buyer pain, and engineered every page toward a single demo CTA with instant load times.",
    process: [
      { title: "Define", description: "Audited analytics, ran user interviews, and mapped the buyer journey." },
      { title: "Design", description: "New identity, messaging, and a conversion-first page system." },
      { title: "Build", description: "Headless Next.js build with Core Web Vitals in the green." },
      { title: "Launch", description: "Phased rollout with A/B testing on the primary CTA." },
    ],
    results: [
      { value: "+62%", label: "Demo requests" },
      { value: "0.9s", label: "Largest contentful paint" },
      { value: "99", label: "Lighthouse score" },
      { value: "-38%", label: "Cost per acquisition" },
    ],
    gallery: ["Homepage hero", "Product overview", "Pricing page", "Demo flow"],
  },
  {
    slug: "northwind-ai-intake",
    title: "Northwind cut admin load in half with an AI intake agent",
    client: "Northwind Health",
    category: "AI Automation",
    summary:
      "A 24/7 AI agent that qualifies, answers, and books patients automatically.",
    problem:
      "Front-desk staff spent hours qualifying and booking patients, and after-hours leads went cold before anyone could respond.",
    solution:
      "We built a custom AI intake agent integrated with their scheduling and CRM, handling qualification and booking around the clock in plain language.",
    process: [
      { title: "Define", description: "Mapped intake workflows and compliance requirements." },
      { title: "Design", description: "Conversation design tuned for empathy and accuracy." },
      { title: "Build", description: "AI agent wired into scheduling + CRM with guardrails." },
      { title: "Launch", description: "Monitored live conversations and iterated weekly." },
    ],
    results: [
      { value: "-50%", label: "Admin workload" },
      { value: "24/7", label: "Lead coverage" },
      { value: "+41%", label: "Booked appointments" },
      { value: "< 30s", label: "Response time" },
    ],
    gallery: ["Agent conversation", "Booking flow", "CRM sync", "Dashboard"],
  },
  {
    slug: "cinfores-seo-growth",
    title: "Cinfores tripled organic pipeline in nine months",
    client: "Cinfores",
    category: "SEO",
    summary: "Technical foundations plus a content engine built for buying-intent keywords.",
    problem:
      "Cinfores ranked for vanity terms that never converted, while competitors owned the high-intent searches that drive revenue.",
    solution:
      "We fixed technical debt, restructured the site architecture, and shipped a content engine targeting bottom-of-funnel keywords tied to revenue.",
    process: [
      { title: "Define", description: "Technical audit and keyword-to-revenue mapping." },
      { title: "Design", description: "New IA and content briefs for intent clusters." },
      { title: "Build", description: "Fixed crawl issues and published a content cadence." },
      { title: "Launch", description: "Continuous optimization against ranking + pipeline data." },
    ],
    results: [
      { value: "3x", label: "Organic pipeline" },
      { value: "+180%", label: "Qualified traffic" },
      { value: "Top 3", label: "For target terms" },
      { value: "9 mo", label: "To payback" },
    ],
    gallery: ["Keyword map", "Content hub", "Rankings", "Traffic growth"],
  },
];
