"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Bot,
  Clock,
  Code2,
  History,
  MessageSquare,
  Package,
  Radar,
  Search,
  Sparkles,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, StaggerGroup, staggerItem } from "@/components/shared/reveal";

type Capability = { from: string; fromIcon: LucideIcon; to: string; toIcon: LucideIcon; title: string };

const LEAD: Capability = {
  from: "Research",
  fromIcon: Search,
  to: "Continuous monitoring",
  toIcon: Radar,
  title: "Market signals spotted as they happen, not in next quarter's report.",
};

const CAPABILITIES: Capability[] = [
  { from: "Ops", fromIcon: Activity, to: "Alerts", toIcon: AlertTriangle, title: "Problems detected early, with a faster response." },
  { from: "Support", fromIcon: MessageSquare, to: "Context", toIcon: History, title: "Service that remembers every past interaction." },
  { from: "Docs", fromIcon: BookOpen, to: "Shared", toIcon: Users, title: "Know-how your team and AI can both draw on." },
  { from: "Code", fromIcon: Code2, to: "Agents", toIcon: Bot, title: "Developers supported by agents that handle the routine." },
  { from: "Process", fromIcon: Workflow, to: "Connected", toIcon: Sparkles, title: "Workflows that act across systems, not inside one." },
  { from: "Software", fromIcon: Package, to: "New product", toIcon: Sparkles, title: "Products built around what was impossible before." },
];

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

  return (
    <Section className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute right-[-10%] top-10 h-[28rem] w-[28rem] rounded-full bg-[#C7C9CC]/25 blur-3xl dark:bg-white/[0.04]" />

      <SectionHeading
        title="The goal isn't simply to save time."
        description="Efficiency matters. The bigger opportunity is capability: doing work that used to be too slow, too expensive or too complex to run by hand."
      />

      {/* Efficiency vs capability */}
      <Reveal className="mt-12">
        <div className="grid items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.6fr)]">
          <div className="rounded-3xl border border-border bg-card/60 p-6">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Clock className="h-4 w-4 text-icon" aria-hidden /> Efficiency
            </div>
            <p className="mt-3 text-lg font-semibold">The same work, done faster.</p>
            <div className="mt-5 space-y-2" aria-hidden>
              {[100, 62].map((w, i) => (
                <div key={i} className="h-2 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    className={cn("h-full rounded-full", i ? "bg-steel" : "bg-icon/40")}
                    initial={{ width: reduce ? `${w}%` : "0%" }}
                    whileInView={{ width: `${w}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.25, ease: "easeOut" }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center py-1 md:px-2" aria-hidden>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-icon md:rotate-0">
              <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
            </span>
          </div>
          <div className="btn-corners relative rounded-3xl border border-steel/30 bg-card p-6 shadow-soft [--corner:0.3]">
            <div className="flex items-center gap-2 text-sm font-medium text-steel-strong">
              <Sparkles className="h-4 w-4" aria-hidden /> Capability
            </div>
            <p className="mt-3 text-lg font-semibold">New work that wasn&apos;t possible before.</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Monitoring, coordination and knowledge at a scale no team could staff by hand.
            </p>
          </div>
        </div>
      </Reveal>

      {/* Capability bento */}
      <StaggerGroup className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <motion.article
          variants={staggerItem}
          className="dark brand-panel relative isolate flex flex-col overflow-hidden rounded-3xl p-6 text-snow ring-1 ring-white/10 sm:col-span-2 lg:row-span-2 md:p-8"
        >
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid-dark bg-[size:32px_32px] opacity-40 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_75%)]" />
          <div aria-hidden className="absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-steel/30 blur-3xl" />
          <Transform c={LEAD} dark />
          <h3 className="mt-6 max-w-sm text-balance font-display text-2xl font-semibold leading-tight md:text-3xl">{LEAD.title}</h3>
          <div className="mt-auto pt-8">
            <SignalChart reduce={reduce} />
          </div>
        </motion.article>

        {CAPABILITIES.map((c) => (
          <motion.article
            key={c.title}
            variants={staggerItem}
            className="group flex flex-col rounded-3xl border border-border bg-card/70 p-5 transition-[border-color,box-shadow] duration-300 hover:border-steel/40 hover:shadow-glow"
          >
            <Transform c={c} />
            <h3 className="mt-5 text-base font-semibold leading-snug">{c.title}</h3>
          </motion.article>
        ))}

        <motion.div
          variants={staggerItem}
          className="flex items-center rounded-3xl bg-tint p-6 sm:col-span-2 md:p-7"
        >
          <p className="text-balance text-lg font-medium leading-relaxed text-foreground md:text-xl">
            The opportunity is not automating one task. It is{" "}
            <span className="text-steel-strong">redesigning the system around the work.</span>
          </p>
        </motion.div>
      </StaggerGroup>
    </Section>
  );
}
