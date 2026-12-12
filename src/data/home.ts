import {
  Bot,
  Network,
  Workflow,
  Cpu,
  Brain,
  Code2,
  Plug,
  ShieldCheck,
  Briefcase,
  Database,
  Wrench,
  GitMerge,
  UserCheck,
  Gauge,
  Settings,
  TrendingUp,
  MessageCircle,
  Landmark,
  Search,
  Blocks,
  BookOpen,
  Truck,
  Factory,
  HeartPulse,
  FlaskConical,
  Compass,
  Lightbulb,
} from "lucide-react";
import type { ProcessStep, Value } from "@/types";

/**
 * `processSteps` also powers `/services/[slug]` and the website-development
 * service page (old agency copy) — do not rename, remove, or repurpose it.
 * The new homepage approach lives in `approachSteps` below instead.
 */
export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Define",
    description:
      "We audit your funnel, market, and data to pinpoint the highest-leverage moves.",
  },
  {
    index: "02",
    title: "Design",
    description:
      "Strategy becomes messaging, creative, and systems mapped to measurable goals.",
  },
  {
    index: "03",
    title: "Build",
    description:
      "We ship sites, campaigns, and automations — fast, tested, and production-ready.",
  },
  {
    index: "04",
    title: "Launch",
    description:
      "We go live, monitor in real time, and compound results with continuous iteration.",
  },
];

/** Hero microcopy chips + capability marquee. */
export const capabilityChips: string[] = [
  "SEO",
  "Google Ads",
  "Social Media",
  "Web Development",
  "AI Automation",
  "Lead Generation",
  "Brand Strategy",
];

/** "Our Approach" — from AI experiments to real systems. */
export const approachSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Discover",
    description:
      "We learn how you win customers today: your market, competitors, website, analytics, sales process and the manual work slowing your team down.",
  },
  {
    index: "02",
    title: "Strategise",
    description:
      "We decide where effort and budget should go first, across search, paid media, content, website and automation, and agree how progress will be measured.",
  },
  {
    index: "03",
    title: "Execute",
    description:
      "Our team builds and launches the work: campaigns, pages, content, tracking and AI workflows, shipped in short cycles you can review.",
  },
  {
    index: "04",
    title: "Optimise",
    description:
      "We report against your own baseline, keep what performs, cut what doesn't and reinvest in the channels that bring enquiries.",
  },
];

/** "What We Deliver" — complete AI systems, not isolated AI features. */
export const deliverables: Value[] = [
  {
    title: "AI Agents",
    description:
      "Purpose-built agents that can research, analyse, coordinate, recommend and perform defined tasks within controlled boundaries.",
    icon: Bot,
  },
  {
    title: "Multi-Agent Systems",
    description:
      "Specialised agents working together across complex workflows, with orchestration and human oversight where required.",
    icon: Network,
  },
  {
    title: "Intelligent Workflows",
    description:
      "Business processes redesigned around AI rather than simply adding AI to an existing process.",
    icon: Workflow,
  },
  {
    title: "AI Business Systems",
    description:
      "Internal systems that combine business logic, data, software, AI and human decision-making.",
    icon: Cpu,
  },
  {
    title: "Knowledge & Intelligence Systems",
    description:
      "Systems that help organisations turn documents, data and institutional knowledge into usable business intelligence.",
    icon: Brain,
  },
  {
    title: "AI Software",
    description:
      "Web applications, internal platforms and software products built around AI-native capabilities.",
    icon: Code2,
  },
  {
    title: "AI Infrastructure & Integration",
    description:
      "The underlying connections between models, data, applications, APIs, workflows and business systems.",
    icon: Plug,
  },
  {
    title: "AI Governance",
    description:
      "Practical controls around access, permissions, evaluation, monitoring, human oversight and responsible deployment.",
    icon: ShieldCheck,
  },
];

/** "The System" — what intelligence needs to become useful. */
export const systemLayers: Value[] = [
  {
    title: "Business Context",
    description: "Your processes, goals, rules and domain knowledge.",
    icon: Briefcase,
  },
  {
    title: "Data",
    description: "The information the system needs to understand the business.",
    icon: Database,
  },
  {
    title: "Intelligence",
    description: "Models and reasoning capabilities suited to the problem.",
    icon: Brain,
  },
  {
    title: "Agents",
    description: "Systems capable of performing defined work.",
    icon: Bot,
  },
  {
    title: "Tools",
    description: "The software and APIs through which agents interact with the business.",
    icon: Wrench,
  },
  {
    title: "Orchestration",
    description: "The logic that coordinates workflows, systems, agents and decisions.",
    icon: GitMerge,
  },
  {
    title: "Human Oversight",
    description: "Clear points where people review, approve, guide or take responsibility.",
    icon: UserCheck,
  },
  {
    title: "Measurement",
    description: "Evaluation, monitoring and continuous improvement.",
    icon: Gauge,
  },
];

/** "Where We Can Help" — business + technology. */
export const helpAreas: Value[] = [
  {
    title: "Operations",
    description:
      "Design intelligent systems for complex operational workflows, coordination and decision-making.",
    icon: Settings,
  },
  {
    title: "Revenue",
    description:
      "Build systems for customer intelligence, sales research, qualification, account intelligence and commercial workflows.",
    icon: TrendingUp,
  },
  {
    title: "Customer Experience",
    description:
      "Create contextual systems that understand customers, coordinate information and support service teams.",
    icon: MessageCircle,
  },
  {
    title: "Finance",
    description:
      "Develop systems for financial operations, document intelligence, analysis, reconciliation and controlled decision support.",
    icon: Landmark,
  },
  {
    title: "Research & Intelligence",
    description: "Build AI systems that investigate, monitor, analyse and synthesise information.",
    icon: Search,
  },
  {
    title: "Product & Engineering",
    description:
      "Create AI-assisted engineering systems, product intelligence and AI-native software capabilities.",
    icon: Blocks,
  },
  {
    title: "Knowledge",
    description:
      "Turn fragmented organisational information into usable intelligence for people and AI systems.",
    icon: BookOpen,
  },
  {
    title: "Supply Chain",
    description:
      "Build intelligent systems around procurement, suppliers, inventory, planning and operational information.",
    icon: Truck,
  },
];

/** Homepage industries teaser — full detail lives on /industries. */
export const homeIndustries: Value[] = [
  {
    title: "Financial & Professional Services",
    description: "Research, knowledge, document intelligence, compliance and decision-support systems.",
    icon: Landmark,
  },
  {
    title: "Manufacturing & Supply Chain",
    description: "Operational intelligence, procurement, planning, supplier systems and workflow coordination.",
    icon: Factory,
  },
  {
    title: "Healthcare",
    description:
      "Administrative intelligence, knowledge systems, research support and carefully governed operational workflows.",
    icon: HeartPulse,
  },
  {
    title: "Technology & SaaS",
    description: "AI-native products, engineering systems, customer intelligence and internal AI platforms.",
    icon: Cpu,
  },
];

/** "What We Share" — practical thinking, not generic AI news. */
export const shareTopics: Value[] = [
  {
    title: "Research",
    description: "What is changing in AI, software and business.",
    icon: Search,
  },
  {
    title: "Experiments",
    description: "What we are testing and what we learn from it.",
    icon: FlaskConical,
  },
  {
    title: "System Design",
    description: "How intelligent business systems can be architected.",
    icon: Blocks,
  },
  {
    title: "AI Strategy",
    description: "Where organisations should look for genuine opportunities.",
    icon: Compass,
  },
  {
    title: "Engineering",
    description: "Practical lessons from building AI systems.",
    icon: Code2,
  },
  {
    title: "Product Ideas",
    description: "Emerging opportunities we believe are worth exploring.",
    icon: Lightbulb,
  },
];
