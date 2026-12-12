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
  Clapperboard,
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
  "SEO & AI Search Visibility",
  "Google Ads",
  "Social Media",
  "Video Editing",
  "Broadcast & Media",
  "Web Development",
  "AI Automation",
  "Lead Generation",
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

/* ------------------------------------------------------------------ */
/* Homepage content (2026 rewrite)                                     */
/* ------------------------------------------------------------------ */

/** A step with one or more paragraphs. */
export type RichStep = { index: string; title: string; paragraphs: string[] };

/** 04 — one connected digital system: an example journey. */
export const journeySteps: { index: string; title: string; description: string }[] = [
  { index: "01", title: "Discovery", description: "Someone discovers your business through Google, paid advertising, social media or an AI-powered search experience." },
  { index: "02", title: "First Impression", description: "Your website and content explain what you do, demonstrate your value and give visitors a clear next step." },
  { index: "03", title: "Enquiry", description: "A potential customer submits an enquiry through your website or another communication channel." },
  { index: "04", title: "Intelligent Processing", description: "An AI-powered workflow can organise the enquiry, identify relevant information and route it to the appropriate team." },
  { index: "05", title: "Human Review", description: "Your team reviews the information, makes the important decisions and takes the conversation forward." },
  { index: "06", title: "Follow-up", description: "The right follow-up process helps keep communication organised and opportunities moving." },
];

/** 05 — what our AI automation can help with. */
export const automationAreas: { title: string; description: string }[] = [
  { title: "Lead management", description: "Organise, qualify and route incoming enquiries." },
  { title: "Customer communication", description: "Assist with routine responses and follow-up workflows." },
  { title: "Business operations", description: "Reduce repetitive administrative tasks." },
  { title: "Data and reporting", description: "Bring information together and automate routine reporting." },
  { title: "Internal knowledge", description: "Make approved business information easier for teams to access." },
  { title: "System integration", description: "Connect existing platforms through defined workflows." },
];

/** 06 — our approach to AI. */
export const aiApproach: { title: string; description: string }[] = [
  { title: "Business Context", description: "Understand the goals, rules and processes behind the work." },
  { title: "Data & Knowledge", description: "Identify the information the system needs and should be allowed to access." },
  { title: "AI & Agents", description: "Select suitable intelligence and define what the system is responsible for." },
  { title: "Tools & Integrations", description: "Connect the systems and applications needed to complete the workflow." },
  { title: "Orchestration", description: "Coordinate tasks, information and decisions across the process." },
  { title: "Human Oversight", description: "Define where people review, approve or take responsibility." },
  { title: "Evaluation & Monitoring", description: "Test performance, monitor behaviour and improve the system over time." },
];

/** 07 — what matters to us in development. */
export const devPrinciples: string[] = [
  "Clear and intuitive user experiences.",
  "Responsive design across devices.",
  "Reliable performance and technical foundations.",
  "Search-friendly architecture.",
  "Scalable content management.",
  "Thoughtful integrations and functionality.",
  "Security-conscious development.",
];

/** 09 — how we work. Separate from `approachSteps`, which the About page uses. */
export const homeProcessSteps: RichStep[] = [
  {
    index: "01",
    title: "Discover",
    paragraphs: [
      "We learn about your business, audience, market, existing digital presence and the challenges you're looking to address.",
      "We review the available information, identify opportunities and understand what success should look like.",
    ],
  },
  {
    index: "02",
    title: "Strategise",
    paragraphs: [
      "We establish priorities and define an approach.",
      "This could involve search visibility, paid campaigns, content production, web development, automation or a combination of services.",
      "We agree on deliverables, responsibilities, timelines and how progress will be evaluated.",
    ],
  },
  {
    index: "03",
    title: "Execute",
    paragraphs: [
      "Our team brings the strategy into practice.",
      "We design, develop, produce, integrate and launch the agreed work in structured stages, keeping communication and review part of the process.",
    ],
  },
  {
    index: "04",
    title: "Optimise",
    paragraphs: [
      "We assess performance against the agreed objectives.",
      "We identify what's working, where improvements are needed and what the next stage should look like.",
    ],
  },
];

/** 10 — why Instastrategix. */
export const whyReasons: { title: string; description: string }[] = [
  { title: "Strategy before activity", description: "We take time to understand the problem before recommending a solution." },
  { title: "Creative thinking with technical capability", description: "We combine communication, design, development and technology." },
  { title: "Marketing connected to business objectives", description: "We focus on meaningful actions and useful measurements, not activity for its own sake." },
  { title: "Practical use of AI", description: "We look for genuine opportunities to improve the way work gets done." },
  { title: "A collaborative working relationship", description: "We value clear communication, shared expectations and consistency throughout a project." },
  { title: "Built to evolve", description: "We consider the longer-term role of the work, with room to learn, adapt and improve as your requirements develop." },
];

/** 11 — insights & research topics. */
export const insightTopics: Value[] = [
  { title: "Search & Discoverability", description: "Exploring SEO, AI search, AEO, GEO and the changing ways people find information.", icon: Search },
  { title: "AI & Automation", description: "Understanding AI agents, intelligent workflows and practical business applications.", icon: Bot },
  { title: "Digital Strategy", description: "Ideas on brand positioning, performance marketing, lead generation and customer experience.", icon: Compass },
  { title: "Technology & Development", description: "Practical perspectives on web development, software, digital products and integrations.", icon: Code2 },
  { title: "Creative & Media", description: "Exploring video, broadcast, content production and the role of creative communication.", icon: Clapperboard },
];

/** 12 — homepage FAQ (also emitted as FAQPage JSON-LD). */
export const homeFaqs: { question: string; answer: string }[] = [
  {
    question: "What does Instastrategix do?",
    answer:
      "Instastrategix is a digital marketing, creative production, web development and AI automation agency. We help businesses improve their online visibility, communicate with their audiences, develop digital experiences and streamline business processes.",
  },
  {
    question: "What digital marketing services do you offer?",
    answer:
      "Our capabilities include SEO, local SEO, Google Ads, social media marketing, content marketing, lead generation, brand strategy and marketing funnels. We can combine services into a strategy based on your requirements.",
  },
  {
    question: "Do you provide SEO for AI search and Google AI Overviews?",
    answer:
      "Yes. Our search visibility approach considers traditional SEO alongside AEO (Answer Engine Optimisation) and GEO (Generative Engine Optimisation). We focus on helpful content, technical accessibility, clear information and credible brand presence. No agency can guarantee placement in an AI-generated answer.",
  },
  {
    question: "Can you build custom websites and business platforms?",
    answer:
      "Yes. We provide website design and development, CMS development, e-commerce solutions, landing pages and custom digital experiences. The scope and technology depend on the project requirements.",
  },
  {
    question: "Do you provide video editing and broadcast services?",
    answer:
      "Yes. We provide video editing, post-production, content preparation and broadcast-focused media support, with deliverables planned around the intended format and platform.",
  },
  {
    question: "What types of AI automation can you build?",
    answer:
      "Depending on your processes, we can develop AI-assisted lead qualification, CRM workflows, enquiry management, reporting automation, system integrations and business process automation.",
  },
  {
    question: "Can you manage multiple services under one project?",
    answer:
      "Yes. We can coordinate different capabilities under a shared strategy and project plan, helping marketing, creative production, web development and automation work together.",
  },
  {
    question: "Do you support ongoing projects?",
    answer:
      "Yes. We can work through defined project engagements as well as ongoing arrangements where strategy, execution, maintenance and optimisation need to develop over time.",
  },
  {
    question: "How do we get started?",
    answer:
      "Start by telling us about your business, the challenges you face and what you want to achieve. We'll review your requirements and discuss a practical way forward.",
  },
];
