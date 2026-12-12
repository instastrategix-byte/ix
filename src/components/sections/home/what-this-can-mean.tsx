"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  Compass,
  FileText,
  Globe,
  Inbox,
  Megaphone,
  Search,
  Sparkles,
  Sprout,
  Target,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, staggerItem } from "@/components/shared/reveal";
import { whyReasons } from "@/data/home";

type Capability = { from: string; fromIcon: LucideIcon; to: string; toIcon: LucideIcon; title: string };

/** "Digital challenges rarely exist in isolation." */
const LINKS: Capability[] = [
  { from: "Website", fromIcon: Globe, to: "Marketing", toIcon: Megaphone, title: "A website affects marketing." },
  { from: "Content", fromIcon: FileText, to: "Discovery", toIcon: Search, title: "Content influences discovery." },
  { from: "Automation", fromIcon: Workflow, to: "Enquiries", toIcon: Inbox, title: "Automation affects how enquiries are handled." },
];

/** Icons for `whyReasons`, in order. */
const REASON_ICONS: LucideIcon[] = [Compass, Sparkles, Target, Bot, Users, Sprout];

/** "from → to" chip pair joined by a flowing connector. */
function Transform({ c, dark = false }: { c: Capability; dark?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={cn(
          "inline-flex min-w-0 items-center gap-1.5 truncate rounded-full border px-2.5 py-1 text-[11px] font-medium",
          dark ? "border-white/15 bg-white/[0.06] text-snow/70" : "border-border bg-background text-muted-foreground"
        )}
      >
        <c.fromIcon className={cn("h-3.5 w-3.5 shrink-0", dark ? "text-snow/50" : "text-icon")} aria-hidden />
        {c.from}
      </span>
      <svg viewBox="0 0 60 8" className="h-2 min-w-4 flex-1" preserveAspectRatio="none" aria-hidden>
        <line x1="0" y1="4" x2="60" y2="4" stroke="currentColor" strokeOpacity="0.15" vectorEffect="non-scaling-stroke" className={dark ? "text-snow" : "text-foreground"} />
        <line x1="0" y1="4" x2="60" y2="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" className={cn("art-flow", dark ? "text-steel-soft" : "text-steel")} />
      </svg>
      <span
        className={cn(
          "inline-flex min-w-0 items-center gap-1.5 truncate rounded-full px-2.5 py-1 text-[11px] font-semibold",
          dark ? "bg-snow text-ink" : "bg-foreground text-background"
        )}
      >
        <c.toIcon className="h-3.5 w-3.5 shrink-0" aria-hidden />
        {c.to}
      </span>
    </div>
  );
}

function SignalChart({ reduce }: { reduce: boolean }) {
  const d = "M0 70 C 30 66, 45 40, 70 46 S 110 72, 135 50 S 175 18, 200 30 S 240 52, 265 24 S 300 8, 320 14";
  return (
    <svg viewBox="0 0 320 90" className="h-28 w-full" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="wtcm-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9EBECB" stopOpacity="0.35" />
          <stop offset="1" stopColor="#9EBECB" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[20, 45, 70].map((y) => (
        <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="#F5F5F4" strokeOpacity="0.06" />
      ))}
      <path d={`${d} L320 90 L0 90 Z`} fill="url(#wtcm-area)" />
      <motion.path
        d={d}
        fill="none"
        stroke="#CDDEE5"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: reduce ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: "easeInOut" }}
      />
      <circle cx="320" cy="14" r="4" fill="#F5F5F4" />
      {!reduce && (
        <motion.circle
          cx="320"
          cy="14"
          r="4"
          fill="none"
          stroke="#9EBECB"
          animate={{ r: [4, 14], opacity: [0.8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeOut" }}
        />
      )}
    </svg>
  );
}

export function WhatThisCanMean() {
  const reduce = !!useReducedMotion();
  const [lead, ...rest] = whyReasons;
  const LeadIcon = REASON_ICONS[0];

  return (
    <Section className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute right-[-10%] top-10 h-[28rem] w-[28rem] rounded-full bg-[#C7C9CC]/25 blur-3xl" />

      <SectionHeading
        eyebrow="The Instastrategix approach"
        title="One Partner. A Broader View of Your Business."
        description="Digital challenges rarely exist in isolation. Each part plays a role in the bigger picture."
      />

      {/* How the parts affect each other */}
      <StaggerGroup className="mt-12 grid gap-3 md:grid-cols-3">
        {LINKS.map((c) => (
          <motion.div key={c.title} variants={staggerItem} className="rounded-3xl border border-border bg-card/70 p-5">
            <Transform c={c} />
            <p className="mt-4 text-base font-semibold leading-snug">{c.title}</p>
          </motion.div>
        ))}
      </StaggerGroup>

      {/* Reasons bento */}
      <StaggerGroup className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <motion.article
          variants={staggerItem}
          className="dark brand-panel relative isolate flex flex-col overflow-hidden rounded-3xl p-6 text-snow ring-1 ring-white/10 sm:col-span-2 lg:row-span-2 md:p-8"
        >
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid-dark bg-[size:32px_32px] opacity-40 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_75%)]" />
          <div aria-hidden className="absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
            <LeadIcon className="h-5 w-5 text-snow/85" aria-hidden />
          </span>
          <h3 className="mt-6 max-w-sm text-balance font-display text-2xl font-semibold leading-tight md:text-3xl">{lead.title}</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-snow/70 md:text-base">{lead.description}</p>
          <div className="mt-auto pt-8">
            <SignalChart reduce={reduce} />
          </div>
        </motion.article>

        {rest.map((r, i) => {
          const Icon = REASON_ICONS[i + 1] ?? Sparkles;
          return (
            <motion.article
              key={r.title}
              variants={staggerItem}
              className="group flex flex-col rounded-3xl border border-border bg-card/70 p-5 transition-[border-color,box-shadow] duration-300 hover:border-steel/40 hover:shadow-glow"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl icon-tile text-icon">
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              <h3 className="mt-4 text-base font-semibold leading-snug">{r.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.description}</p>
            </motion.article>
          );
        })}

        <motion.div variants={staggerItem} className="flex items-center rounded-3xl bg-tint p-6 sm:col-span-2 lg:col-span-3 md:p-7">
          <p className="text-balance text-lg font-medium leading-relaxed text-foreground md:text-xl">
            We bring these capabilities together so that{" "}
            <span className="text-steel-strong">your digital activities can work towards shared objectives.</span>
          </p>
        </motion.div>
      </StaggerGroup>
    </Section>
  );
}
