import { Zap, HeartPulse, Globe2, GraduationCap, Coffee, TrendingUp } from "lucide-react";
import type { Job, Value } from "@/types";

export const jobs: Job[] = [
  {
    slug: "senior-seo-strategist",
    title: "Senior SEO Strategist",
    department: "Growth",
    location: "Remote",
    type: "Full-time",
    description: "Own technical and content SEO programs for high-growth clients.",
  },
  {
    slug: "ai-automation-engineer",
    title: "AI Automation Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Design and ship custom AI agents and workflow automations.",
  },
  {
    slug: "senior-product-designer",
    title: "Senior Product Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    description: "Craft conversion-first, Awwwards-level interfaces end to end.",
  },
  {
    slug: "performance-marketing-lead",
    title: "Performance Marketing Lead",
    department: "Growth",
    location: "Remote",
    type: "Full-time",
    description: "Scale profitable paid search and social across client accounts.",
  },
];

export const benefits: Value[] = [
  { title: "Fully remote", description: "Work from anywhere. We're async-first and outcome-driven.", icon: Globe2 },
  { title: "Senior-only team", description: "No hand-holding, no politics — just great people doing great work.", icon: Zap },
  { title: "Health & wellness", description: "Comprehensive health coverage and a wellness stipend.", icon: HeartPulse },
  { title: "Learning budget", description: "Annual budget for courses, conferences, and books.", icon: GraduationCap },
  { title: "Real time off", description: "Generous, actually-taken PTO plus company-wide recharge weeks.", icon: Coffee },
  { title: "Upside", description: "Competitive pay with performance bonuses tied to client results.", icon: TrendingUp },
];
