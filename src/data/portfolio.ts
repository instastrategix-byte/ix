import type { Project } from "@/types";

export const projectCategories = [
  "All",
  "Web Design",
  "SEO",
  "AI Automation",
  "Branding",
  "Ecommerce",
];

export const projects: Project[] = [
  {
    slug: "vaultly-fintech-rebrand",
    title: "Vaultly — fintech rebrand & site",
    category: "Web Design",
    summary: "A headless Next.js site and identity system that lifted demo requests 62%.",
    tags: ["Next.js", "Branding", "CRO"],
    year: "2026",
  },
  {
    slug: "northwind-ai-intake",
    title: "Northwind — AI patient intake",
    category: "AI Automation",
    summary: "A 24/7 AI agent that qualifies and books patients, cutting admin load in half.",
    tags: ["AI Agent", "Automation", "Healthcare"],
    year: "2025",
  },
  {
    slug: "cinfores-seo-growth",
    title: "Cinfores — SEO growth engine",
    category: "SEO",
    summary: "Technical + content SEO that tripled organic pipeline in nine months.",
    tags: ["SEO", "Content", "Technical"],
    year: "2025",
  },
  {
    slug: "ububa-ecommerce",
    title: "Ububa — DTC ecommerce scale",
    category: "Ecommerce",
    summary: "Storefront rebuild and retention flows that grew AOV 34%.",
    tags: ["Shopify", "CRO", "Email"],
    year: "2026",
  },
  {
    slug: "digg-brand-system",
    title: "Digg — brand & design system",
    category: "Branding",
    summary: "A modular identity and design system rolled out across nine products.",
    tags: ["Identity", "Design System", "Guidelines"],
    year: "2024",
  },
  {
    slug: "nimbus-saas-site",
    title: "Nimbus — SaaS marketing site",
    category: "Web Design",
    summary: "A conversion-first marketing site with a 99 Lighthouse score.",
    tags: ["Next.js", "Performance", "CRO"],
    year: "2026",
  },
];
