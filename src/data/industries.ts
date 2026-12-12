import {
  HeartPulse,
  Home,
  GraduationCap,
  UtensilsCrossed,
  Scale,
  Landmark,
  Cloud,
  ShoppingBag,
  Factory,
} from "lucide-react";
import type { Industry } from "@/types";

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    description: "HIPAA-aware marketing and AI intake that fills schedules ethically.",
    icon: HeartPulse,
    outcomes: ["Patient acquisition", "AI intake agents", "Local SEO", "Reputation"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    description: "Lead engines and automation that turn listings into closings.",
    icon: Home,
    outcomes: ["Lead generation", "Listing sites", "CRM automation", "Paid ads"],
  },
  {
    slug: "education",
    name: "Education",
    description: "Enrollment marketing that reaches the right students at scale.",
    icon: GraduationCap,
    outcomes: ["Enrollment funnels", "Content", "SEO", "Email nurture"],
  },
  {
    slug: "restaurants",
    name: "Restaurants",
    description: "Local dominance, online ordering, and reviews that drive covers.",
    icon: UtensilsCrossed,
    outcomes: ["Local SEO", "Online ordering", "Reviews", "Social"],
  },
  {
    slug: "legal",
    name: "Legal",
    description: "Case-generating SEO and paid campaigns for competitive practices.",
    icon: Scale,
    outcomes: ["Case generation", "SEO", "Google Ads", "Landing pages"],
  },
  {
    slug: "finance",
    name: "Finance",
    description: "Trust-first marketing and automation for regulated financial brands.",
    icon: Landmark,
    outcomes: ["Compliance-safe content", "SEO", "Automation", "CRO"],
  },
  {
    slug: "saas",
    name: "SaaS",
    description: "Full-funnel growth engines built for product-led and sales-led teams.",
    icon: Cloud,
    outcomes: ["Demand gen", "Product SEO", "CRO", "Lifecycle"],
  },
  {
    slug: "ecommerce",
    name: "Ecommerce",
    description: "Storefront, retention, and paid engines that grow AOV and LTV.",
    icon: ShoppingBag,
    outcomes: ["Store builds", "Retention", "Paid social", "Feeds"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    description: "B2B demand generation and technical SEO for complex sales cycles.",
    icon: Factory,
    outcomes: ["B2B demand gen", "Technical SEO", "Automation", "ABM"],
  },
];
