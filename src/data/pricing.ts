import { CalendarRange, ClipboardCheck, KeyRound, LineChart, Repeat, UserCheck } from "lucide-react";
import type { PricingPlan, ComparisonRow, FAQItem, Value } from "@/types";

/*
 * Prices and plan terms are confirmed by the business. Edit numbers here only;
 * the page, comparison table and FAQ all read from this file.
 * Terms: an initial 90-day engagement, then rolling month to month.
 */

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    bestFor: "One channel, done properly",
    price: "$2,500",
    cadence: "/mo",
    description: "For focused businesses that want one service run well, such as SEO, Google Ads or a website.",
    features: ["1 core service", "Monthly strategy call", "Live performance dashboard", "Email support"],
    cta: "Start with Starter",
  },
  {
    id: "growth",
    name: "Growth",
    bestFor: "Several channels, one plan",
    price: "$6,500",
    cadence: "/mo",
    description: "For teams ready to join several channels into one growth system, with automation behind it.",
    features: ["Up to 3 core services", "Bi-weekly strategy calls", "Conversion optimisation", "AI automation setup", "Priority support"],
    highlighted: true,
    cta: "Choose Growth",
  },
  {
    id: "scale",
    name: "Scale",
    bestFor: "A full growth team on call",
    price: "Custom",
    cadence: "",
    description: "For businesses that want strategy, channels and custom AI built and run as one programme.",
    features: ["Any mix of our 12 services", "Dedicated strategist", "Custom AI agents", "Weekly reporting", "Slack + priority SLA"],
    cta: "Talk to us",
  },
];

/** Shown under the plans: what every engagement includes, whatever the tier. */
export const planIncludes: Value[] = [
  { icon: CalendarRange, title: "90 days, then monthly", description: "An initial 90-day engagement to plan, build and launch, then rolling month to month." },
  { icon: ClipboardCheck, title: "Scoped before we start", description: "Deliverables, timeline and price agreed in writing before any work begins." },
  { icon: LineChart, title: "Measured against your baseline", description: "Reporting in plain English, tied to the numbers you already track." },
  { icon: KeyRound, title: "You own everything", description: "Accounts, data, content, code and automations stay in your name." },
  { icon: UserCheck, title: "People in the loop", description: "AI speeds up the work. Strategy, judgement and sign-off stay with people." },
  { icon: Repeat, title: "Change scope as you grow", description: "Move between plans or swap services when your priorities change." },
];

/** How an engagement runs, matching the 90-day-then-monthly terms. */
export const engagementPhases = [
  {
    when: "Kick-off",
    title: "Audit and plan",
    description: "We review your channels, tracking and numbers, then agree priorities and the first 90-day plan.",
  },
  {
    when: "First 90 days",
    title: "Build and launch",
    description: "We fix the foundations and launch the first campaigns, pages or automations, with reviews along the way.",
  },
  {
    when: "Then month to month",
    title: "Optimise and grow",
    description: "Rolling monthly work: testing, reporting and new initiatives, with the option to change scope as you grow.",
  },
];

export const comparisonRows: ComparisonRow[] = [
  { feature: "Core services", starter: "1", growth: "Up to 3", scale: "Any mix" },
  { feature: "Strategy calls", starter: "Monthly", growth: "Bi-weekly", scale: "Weekly" },
  { feature: "Live dashboard", starter: true, growth: true, scale: true },
  { feature: "Conversion optimisation", starter: false, growth: true, scale: true },
  { feature: "AI automation setup", starter: false, growth: true, scale: true },
  { feature: "Custom AI agents", starter: false, growth: false, scale: true },
  { feature: "Dedicated strategist", starter: false, growth: false, scale: true },
  { feature: "Support", starter: "Email", growth: "Priority", scale: "Slack + SLA" },
];

export const pricingFAQ: FAQItem[] = [
  {
    question: "Is there a minimum term?",
    answer:
      "Yes. Every engagement starts with a 90-day period, because that is how long it takes to audit, build and see the first results. After that it rolls month to month.",
  },
  {
    question: "Does the plan price include ad spend?",
    answer:
      "No. The plan fee covers our work. Ad spend is paid directly to Google, Meta and other platforms through accounts in your name, so you always see exactly what was spent.",
  },
  {
    question: "Which services count as a core service?",
    answer:
      "Any of our 12 services, for example SEO, local SEO, Google Ads, Meta Ads, social media, content, a website, AI automation or lead generation. We'll recommend the mix that fits your goal.",
  },
  {
    question: "How fast will I see results?",
    answer:
      "Paid and conversion work often moves within weeks. SEO and content compound over three to six months. We set milestones in the first 90-day plan so you know what to expect and when.",
  },
  {
    question: "Can I change plans later?",
    answer:
      "Yes. After the first 90 days you can move up or down a plan, or swap services, as your priorities change.",
  },
  {
    question: "Do you work with our existing team?",
    answer:
      "Yes. We plug into your tools and routines and work alongside your team, rather than replacing what already works.",
  },
  {
    question: "What if I need something not listed?",
    answer:
      "Scale is fully custom. Tell us your goals and we'll scope a programme around them, including bespoke AI automation.",
  },
];
