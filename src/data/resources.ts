import { Wrench, FileText, BookOpen, Download } from "lucide-react";
import type { Resource } from "@/types";

export const resourceGroups: { heading: string; items: Resource[] }[] = [
  {
    heading: "Free tools",
    items: [
      {
        title: "SEO Meta Preview",
        description: "Preview your title and description as a Google-style result and social card.",
        type: "Tool",
        icon: Wrench,
        href: "/tools/seo-meta-preview",
      },
      {
        title: "ROI & ROAS Calculator",
        description: "Model paid-media profitability, including your break-even ROAS.",
        type: "Tool",
        icon: Wrench,
        href: "/tools/roi-roas-calculator",
      },
      {
        title: "Robots.txt Validator",
        description: "Lint robots.txt rules and test whether URLs are allowed for a crawler.",
        type: "Tool",
        icon: Wrench,
        href: "/tools/robots-txt-validator",
      },
      {
        title: "All 12 free tools",
        description: "Schema generator, sitemap validator, UTM builder, readability checker and more.",
        type: "Tool",
        icon: Wrench,
        href: "/tools",
      },
    ],
  },
  {
    heading: "Templates",
    items: [
      {
        title: "Content Calendar Template",
        description: "A plug-and-play calendar for planning 90 days of content.",
        type: "Template",
        icon: FileText,
        href: "/contact",
      },
      {
        title: "Landing Page Wireframe Kit",
        description: "Conversion-tested wireframes for high-intent landing pages.",
        type: "Template",
        icon: FileText,
        href: "/contact",
      },
    ],
  },
  {
    heading: "Guides",
    items: [
      {
        title: "The AI Automation Playbook",
        description: "How to identify and automate your highest-leverage workflows.",
        type: "Guide",
        icon: BookOpen,
        href: "/contact",
      },
      {
        title: "Local SEO Starter Guide",
        description: "Own the map pack in your city with this step-by-step guide.",
        type: "Guide",
        icon: BookOpen,
        href: "/contact",
      },
    ],
  },
  {
    heading: "Downloads",
    items: [
      {
        title: "Brand Strategy Workbook",
        description: "Define your positioning, voice, and messaging in one workbook.",
        type: "Download",
        icon: Download,
        href: "/contact",
      },
      {
        title: "Growth Metrics Dashboard",
        description: "A ready-made template to track the metrics that matter.",
        type: "Download",
        icon: Download,
        href: "/contact",
      },
    ],
  },
];
