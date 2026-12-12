"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Bot,
  BrainCircuit,
  Briefcase,
  Filter,
  MessageCircle,
  Plug,
  Repeat,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { automationAreas } from "@/data/home";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, StaggerGroup, staggerItem } from "@/components/shared/reveal";

type StageId = "chatbot" | "automation" | "system";

const STAGES: { id: StageId; icon: LucideIcon; title: string; line: string; caption: string }[] = [
  { id: "chatbot", icon: MessageCircle, title: "A chatbot", line: "Can answer a question.", caption: "One question in, one answer out." },
  { id: "automation", icon: Repeat, title: "A basic automation", line: "Can follow a predefined sequence.", caption: "The same fixed steps, every time." },
  {
    id: "system",
    icon: BrainCircuit,
    title: "An intelligent business workflow",
    line: "Connects information, applications and people around a complete process.",
    caption: "Information, applications and people connected around the whole process, with people approving what matters.",
  },
];

/** Icons for `automationAreas`, in order. */
const AREA_ICONS: LucideIcon[] = [Filter, MessageCircle, Briefcase, BarChart3, BookOpen, Plug];

const CYCLE_MS = 5600;

/* ------------------------------------------------------------------ */
/* Scenes                                                              */
/* ------------------------------------------------------------------ */

function ChatScene({ reduce }: { reduce: boolean }) {
  const d = (s: number) => (reduce ? 0 : s);
  return (
    <div className="flex h-full flex-col justify-center gap-3 px-8 sm:px-14">
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: d(0.2), duration: 0.45 }}
        className="ml-auto max-w-[75%] rounded-2xl rounded-br-md bg-snow px-4 py-3 text-sm text-ink"
      >
        What time do you open on Saturday?
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: reduce ? 0 : [0, 1, 1, 0] }}
        transition={{ delay: d(0.8), duration: 1.1, times: [0, 0.15, 0.85, 1] }}
        className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-bl-md bg-white/10 py-3"
        aria-hidden
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-icon"
            animate={reduce ? undefined : { y: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.12 }}
          />
        ))}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: d(1.9), duration: 0.45 }}
        className="max-w-[75%] rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.07] px-4 py-3 text-sm text-snow/90"
      >
        We&apos;re open 9am to 4pm on Saturdays.
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: d(2.6) }}
        className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-icon"
      >
        Conversation ends here
      </motion.p>
    </div>
  );
}

function AutomationScene({ reduce }: { reduce: boolean }) {
  const steps = ["Form", "CRM", "Email", "Done"];
  const d = (s: number) => (reduce ? 0 : s);
  return (
    <div className="flex h-full flex-col items-center justify-center px-6">
      <div className="relative flex w-full max-w-md items-center justify-between">
        {/* track */}
        <div className="absolute left-6 right-6 top-1/2 h-px -translate-y-1/2 bg-white/15" aria-hidden />
        <motion.div
          aria-hidden
          className="absolute left-6 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-steel/0 via-steel-soft to-steel"
          initial={{ width: 0 }}
          animate={{ width: "calc(100% - 3rem)" }}
          transition={{ duration: d(2.4), ease: "easeInOut", delay: d(0.3) }}
        />
        {!reduce && (
          <motion.span
            aria-hidden
            className="absolute top-1/2 -mt-1.5 h-3 w-3 rounded-full bg-steel-soft shadow-[0_0_18px_4px_rgb(158_190_203/0.55)]"
            initial={{ left: "1.5rem" }}
            animate={{ left: "calc(100% - 2.25rem)" }}
            transition={{ duration: 2.4, ease: "easeInOut", delay: 0.3, repeat: Infinity, repeatDelay: 0.6 }}
          />
        )}
        {steps.map((s, i) => (
          <motion.div
            key={s}
            className="relative z-10 flex flex-col items-center gap-2"
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            transition={{ delay: d(0.3 + i * 0.75) }}
          >
            <motion.span
              className="flex h-12 w-12 items-center justify-center rounded-2xl border bg-ink text-xs font-semibold"
              initial={{ borderColor: "rgb(255 255 255 / 0.15)", color: "rgb(96 96 96)" }}
              animate={{ borderColor: "rgb(158 190 203 / 0.7)", color: "rgb(245 245 244)" }}
              transition={{ delay: d(0.3 + i * 0.75), duration: 0.3 }}
            >
              {i + 1}
            </motion.span>
            <span className="text-xs text-snow/70">{s}</span>
          </motion.div>
        ))}
      </div>
      <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.2em] text-icon">If anything changes, the sequence breaks</p>
    </div>
  );
}

function SystemScene({ reduce }: { reduce: boolean }) {
  const nodes = [
    { label: "CRM", x: 18, y: 22 },
    { label: "Docs", x: 82, y: 20 },
    { label: "Email", x: 90, y: 62 },
    { label: "Data", x: 62, y: 88 },
    { label: "Tools", x: 14, y: 70 },
  ];
  const d = (s: number) => (reduce ? 0 : s);
  return (
    <div className="relative h-full w-full">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {nodes.map((n, i) => (
          <motion.g key={n.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: d(0.2 + i * 0.12), duration: d(0.5) }}>
            <line x1={50} y1={50} x2={n.x} y2={n.y} stroke="#9EBECB" strokeOpacity={0.18} strokeWidth={1} vectorEffect="non-scaling-stroke" />
            <line x1={50} y1={50} x2={n.x} y2={n.y} stroke="#CDDEE5" strokeOpacity={0.8} strokeWidth={1.5} vectorEffect="non-scaling-stroke" strokeLinecap="round" className="art-flow" />
          </motion.g>
        ))}
        <line x1={50} y1={50} x2={50} y2={8} stroke="#CDDEE5" strokeOpacity={0.5} strokeWidth={0.35} vectorEffect="non-scaling-stroke" strokeDasharray="1 1.5" />
      </svg>

      {/* Core */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {!reduce &&
          [0, 1, 2].map((i) => (
            <motion.span
              key={i}
              aria-hidden
              className="absolute left-1/2 top-1/2 -ml-10 -mt-10 h-20 w-20 rounded-full border border-steel-soft/50"
              animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
              transition={{ repeat: Infinity, duration: 3, delay: i, ease: "easeOut" }}
            />
          ))}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: d(0.5) }}
          className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-snow to-steel-soft text-ink shadow-[0_0_60px_10px_rgb(114_150_164/0.45)]"
        >
          <BrainCircuit className="h-8 w-8" aria-hidden />
        </motion.div>
      </div>

      {/* Satellites */}
      {nodes.map((n, i) => (
        <div key={n.label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={reduce ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -4, 0] }}
          transition={{
            opacity: { delay: d(0.4 + i * 0.12) },
            scale: { delay: d(0.4 + i * 0.12) },
            y: { repeat: Infinity, duration: 4 + i * 0.6, ease: "easeInOut" },
          }}
        >
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-ink/70 px-3 py-1.5 text-xs font-medium text-snow/90 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-steel-soft" aria-hidden />
            {n.label}
          </span>
        </motion.div>
        </div>
      ))}

      {/* Human approval */}
      <div className="absolute left-1/2 top-[8%] -translate-x-1/2 -translate-y-1/2">
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: d(1.6), duration: 0.4 }}
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-snow px-3 py-1.5 text-xs font-semibold text-ink shadow-lg"
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden /> Human approves
        </motion.span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function BeyondChatbots() {
  const [active, setActive] = useState(2);
  const [paused, setPaused] = useState(false);
  const reduce = !!useReducedMotion();

  useEffect(() => {
    if (reduce || paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % STAGES.length), CYCLE_MS);
    return () => clearTimeout(t);
  }, [active, reduce, paused]);

  const stage = STAGES[active];

  return (
    <Section className="overflow-hidden bg-background">
      {/* ambient motion */}
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 h-96 w-96 animate-float rounded-full bg-[#C7C9CC]/30 blur-3xl dark:bg-white/[0.04]" />

      <SectionHeading
        eyebrow="Beyond basic automation"
        title="Move Beyond Individual Tools. Build Smarter Business Systems."
        description="We look beyond isolated tasks to understand how work moves through your organisation."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:items-stretch">
        {/* Stage selector */}
        <div role="tablist" aria-label="From chatbot to intelligent business workflow" className="flex flex-col gap-3" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
          {STAGES.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                id={`bc-tab-${s.id}`}
                aria-selected={on}
                aria-controls="bc-panel"
                onClick={() => {
                  setActive(i);
                  setPaused(true);
                }}
                className={cn(
                  "group relative rounded-3xl border p-5 text-left transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:p-6",
                  on
                    ? "btn-corners border-steel/40 bg-card shadow-glow [--corner:0.35]"
                    : "border-border bg-card/50 hover:border-steel/30 hover:bg-card"
                )}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors duration-500",
                      on ? "bg-foreground text-background" : "bg-muted text-icon"
                    )}
                  >
                    <s.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-2 font-semibold">
                      {s.title}
                      {s.id === "system" && (
                        <span className="rounded-full bg-tint px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-steel-strong">What we build</span>
                      )}
                    </span>
                    <span className={cn("mt-1 block text-sm leading-relaxed", on ? "text-muted-foreground" : "text-subtle")}>{s.line}</span>
                  </span>
                </div>
                {on && !reduce && !paused && (
                  <span aria-hidden className="absolute inset-x-6 bottom-2.5 h-0.5 overflow-hidden rounded-full bg-border">
                    <motion.span key={active} className="block h-full bg-steel" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: CYCLE_MS / 1000, ease: "linear" }} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Motion canvas */}
        <Reveal className="h-full">
          <div
            id="bc-panel"
            role="tabpanel"
            aria-labelledby={`bc-tab-${stage.id}`}
            className="dark brand-panel relative isolate flex h-full min-h-[380px] flex-col overflow-hidden rounded-4xl text-snow ring-1 ring-white/10 md:min-h-[440px]"
          >
            <div aria-hidden className="absolute inset-0 bg-grid-dark bg-[size:40px_40px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
            <div aria-hidden className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div aria-hidden className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

            <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-icon">
              <span className="inline-flex items-center gap-2">
                <span className="flex gap-1" aria-hidden>
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                </span>
                {stage.title}
              </span>
              <span>
                {active + 1} / {STAGES.length}
              </span>
            </div>

            <div className="relative flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, filter: reduce ? "none" : "blur(6px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: reduce ? "none" : "blur(6px)" }}
                  transition={{ duration: reduce ? 0 : 0.45 }}
                >
                  {stage.id === "chatbot" && <ChatScene reduce={reduce} />}
                  {stage.id === "automation" && <AutomationScene reduce={reduce} />}
                  {stage.id === "system" && <SystemScene reduce={reduce} />}
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="relative border-t border-white/10 px-5 py-4 text-sm text-snow/70" aria-live="polite">
              {stage.caption}
            </p>
          </div>
        </Reveal>
      </div>

      {/* What it can help with */}
      <div className="mt-16">
        <Reveal>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-icon">Our AI automation solutions can help with</h3>
        </Reveal>
        <StaggerGroup className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {automationAreas.map((area, i) => {
            const Icon = AREA_ICONS[i] ?? Bot;
            return (
              <motion.div
                key={area.title}
                variants={staggerItem}
                className="flex items-start gap-4 rounded-3xl border border-btn-border/50 bg-card/70 p-5 transition-colors hover:border-btn-border"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl icon-tile text-icon">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{area.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{area.description}</span>
                </span>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </div>

      {/* People in control */}
      <Reveal className="mt-6">
        <div className="flex flex-col gap-6 rounded-4xl bg-tint p-7 md:flex-row md:items-center md:justify-between md:p-9">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 font-display text-xl font-semibold">
              <ShieldCheck className="h-5 w-5 text-icon" aria-hidden /> Designed with people in control.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              A reliable AI system needs more than a capable model. It needs the right information, permissions, integrations,
              evaluation and monitoring. We consider these requirements from the beginning, including human approval for
              sensitive or consequential actions.
            </p>
          </div>
          <Button href="/contact?service=ai-automation#form" size="lg" className="shrink-0">
            Let&apos;s Explore AI Automation <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
