"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Filter,
  Globe,
  Megaphone,
  PenTool,
  Search,
  Share2,
  FileText,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, staggerItem } from "@/components/shared/reveal";

type HomeService = { title: string; description: string; href: string; icon: LucideIcon };

/**
 * Homepage service overview. Cards link to a service page where one exists,
 * otherwise to the most relevant in-depth guide.
 */
const SERVICES: HomeService[] = [
  {
    title: "SEO & Search Visibility",
    description: "Technical SEO, content and authority that help you rank in Google and get cited in AI answers.",
    href: "/services/seo",
    icon: Search,
  },
  {
    title: "Performance Marketing & Google Ads",
    description: "Search, Shopping and Performance Max campaigns with tracking you can trust and targets set from your margins.",
    href: "/services/google-ads",
    icon: Megaphone,
  },
  {
    title: "Social Media Marketing",
    description: "Channel strategy, content and paid social that build an audience and send it somewhere useful.",
    href: "/blog/social-media-marketing-for-business",
    icon: Share2,
  },
  {
    title: "Website Design & Development",
    description: "Fast, accessible websites built to explain what you do and turn visitors into enquiries.",
    href: "/services/website-development",
    icon: Globe,
  },
  {
    title: "AI Automation & Intelligent Workflows",
    description: "AI agents and workflow automation that qualify leads, answer routine questions and remove manual admin.",
    href: "/services/ai-automation",
    icon: Bot,
  },
  {
    title: "Lead Generation & Marketing Funnels",
    description: "Landing pages, offers and nurture journeys that move the right people from first click to sales call.",
    href: "/blog/b2b-lead-generation-strategies",
    icon: Filter,
  },
  {
    title: "Brand Strategy & Identity",
    description: "Positioning, messaging and visual identity that make you easy to understand and easy to choose.",
    href: "/services/branding",
    icon: PenTool,
  },
  {
    title: "Content Marketing",
    description: "Guides, articles and resources planned around what your buyers search for and need to know.",
    href: "/blog/seo-content-strategy",
    icon: FileText,
  },
];

export function WhatWeDeliver() {
  return (
    <Section id="what-we-build" className="overflow-hidden bg-gradient-to-b from-background via-[#F1F2F3] to-background dark:via-tint/50">
      <SectionHeading
        eyebrow="Digital marketing services"
        title="Everything Your Business Needs to Grow Digitally."
        description="Search, paid media, social, websites and AI automation from one team, planned around the outcomes that matter to your business."
      />
      <div className="relative mt-14">
        {/* Soft white-silver light behind the cards: the frosted glass blurs it */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-16 -top-10 h-[26rem] w-[26rem] rounded-full bg-[#C7C9CC]/70 blur-3xl dark:bg-btn-border/35" />
          <div className="absolute left-[30%] top-[20%] h-[22rem] w-[30rem] rounded-full bg-white blur-3xl dark:bg-steel/25" />
          <div className="absolute right-[18%] -top-6 h-80 w-80 rounded-full bg-[#DADCDF] blur-3xl dark:bg-steel-soft/20" />
          <div className="absolute -right-16 bottom-[-4rem] h-[26rem] w-[26rem] rounded-full bg-[#C7C9CC]/80 blur-3xl dark:bg-btn-border/30" />
          <div className="absolute bottom-[-3rem] left-[8%] h-72 w-96 rounded-full bg-[#E4E5E7] blur-3xl dark:bg-steel/20" />
        </div>
      <StaggerGroup className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((item) => (
          <motion.div key={item.title} variants={staggerItem} className="h-full">
            <Link
              href={item.href}
              className="group relative flex h-full flex-col overflow-hidden rounded-4xl border border-[#D9D9D9]/90 bg-white/55 p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.95),inset_0_0_0_1px_rgb(255_255_255/0.35),0_18px_40px_-22px_rgb(20_50_70/0.35)] backdrop-blur-2xl backdrop-saturate-150 transition-[box-shadow,border-color,background-color] duration-300 hover:border-white hover:bg-white/70 hover:shadow-glow dark:border-white/15 dark:bg-white/[0.06] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_18px_40px_-22px_rgb(0_0_0/0.6)] dark:hover:bg-white/[0.09]"
            >
              <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/50 to-transparent dark:from-white/[0.05]" />
              <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl icon-tile text-icon transition-transform duration-300 group-hover:scale-105">
                <item.icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="relative mt-5 text-base font-semibold leading-snug">{item.title}</h3>
              <p className="relative mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              <span className="relative mt-5 inline-flex items-center gap-1 text-sm font-medium text-steel-strong">
                Learn more
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                <span className="sr-only"> about {item.title}</span>
              </span>
            </Link>
          </motion.div>
        ))}
      </StaggerGroup>
      </div>
      <p className="mt-8 text-sm text-muted-foreground">
        Also available:{" "}
        <Link href="/services/local-seo" className="font-medium text-foreground underline-offset-4 hover:underline">
          local SEO
        </Link>
        ,{" "}
        <Link href="/services/ecommerce" className="font-medium text-foreground underline-offset-4 hover:underline">
          ecommerce growth
        </Link>{" "}
        and{" "}
        <Link href="/services/email-marketing" className="font-medium text-foreground underline-offset-4 hover:underline">
          email marketing
        </Link>
        .{" "}
        <Link href="/services" className="font-medium text-foreground underline-offset-4 hover:underline">
          See all services
        </Link>
      </p>
    </Section>
  );
}
