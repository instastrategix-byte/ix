"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Bot, Code2, Database, Workflow, Zap, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/shared/reveal";
import { SystemArt, type SystemKind } from "./system-art";

type Tile = {
  kind: SystemKind;
  title: string;
  /** Label for the small, unselected tile. */
  short: string;
  line: string;
  href: string;
  cta: string;
  icon: LucideIcon;
  /** Optional photo (e.g. "/images/home/agents.jpg"); falls back to generated art. */
  image?: string;
};

const TILES: Tile[] = [
  {
    kind: "agents",
    title: "AI Agents",
    short: "Agents",
    line: "Agents that research, draft and act, with people approving what matters.",
    href: "/services/ai-automation",
    cta: "Explore AI automation",
    icon: Bot,
  },
  {
    kind: "workflows",
    title: "Intelligent Workflows",
    short: "Workflows",
    line: "Hand-offs between teams and tools that run themselves, end to end.",
    href: "/blog/ai-workflows-for-marketing-teams",
    cta: "See how workflows work",
    icon: Workflow,
  },
  {
    kind: "data",
    title: "Connected Data",
    short: "Data",
    line: "CRM, ERP, documents and dashboards feeding one source of truth.",
    href: "/blog/building-an-ai-ready-business",
    cta: "Get your data AI-ready",
    icon: Database,
  },
  {
    kind: "software",
    title: "Software & Products",
    short: "Software",
    line: "Fast, accessible web products your team and customers actually use.",
    href: "/services/website-development",
    cta: "Explore development",
    icon: Code2,
  },
  {
    kind: "automation",
    title: "Automation",
    short: "Automation",
    line: "Repetitive operations removed, so people spend time on judgement.",
    href: "/blog/automating-repetitive-business-operations",
    cta: "Find what to automate",
    icon: Zap,
  },
];

const ROTATE_MS = 5200;

function Frame({ tile, className }: { tile: Tile; className?: string }) {
  return tile.image ? (
    <Image src={tile.image} alt="" fill sizes="(min-width: 768px) 260px, 180px" className={cn("object-cover", className)} />
  ) : (
    <SystemArt kind={tile.kind} className={cn("h-full w-full", className)} />
  );
}

function useClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
    tick();
    const t = setInterval(tick, 15_000);
    return () => clearInterval(t);
  }, []);
  return time;
}

export function SystemShowcase() {
  const [active, setActive] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const [hovering, setHovering] = useState(false);
  const reduce = useReducedMotion();
  const time = useClock();
  const stageRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  // Keep the selected tile in view when the row scrolls (phones, tablets). Horizontal only.
  useEffect(() => {
    const row = rowRef.current;
    const el = row?.children[active] as HTMLElement | undefined;
    if (!row || !el || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  // Gentle auto-rotation until the visitor takes over.
  useEffect(() => {
    if (reduce || interacted || hovering) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % TILES.length), ROTATE_MS);
    return () => clearTimeout(t);
  }, [active, reduce, interacted, hovering]);

  // Subtle pointer parallax on the backdrop.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const bgX = useTransform(sx, (v) => v * -18);
  const bgY = useTransform(sy, (v) => v * -12);

  function onMove(e: React.PointerEvent) {
    if (reduce || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  function select(i: number) {
    setInteracted(true);
    setActive(i);
  }

  const current = TILES[active];

  return (
    <section aria-labelledby="system-showcase-heading" className="section-pad relative">
      <Container>
        <Reveal>
          <div
            ref={stageRef}
            onPointerMove={onMove}
            onPointerEnter={() => setHovering(true)}
            onPointerLeave={() => {
              setHovering(false);
              mx.set(0);
              my.set(0);
            }}
            className="dark graphite-panel relative isolate overflow-hidden rounded-[2rem] text-snow shadow-[0_40px_120px_-40px_rgb(0_0_0/0.6)] ring-1 ring-white/10 md:rounded-5xl"
          >
            {/* ---------- Backdrop: the active tile, enlarged ---------- */}
            <motion.div aria-hidden className="absolute -inset-8" style={{ x: bgX, y: bgY }}>
              <AnimatePresence initial={false}>
                <motion.div
                  key={current.kind}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Frame tile={current} className="scale-110 opacity-70 blur-[6px]" />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Readability + depth */}
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/55 to-graphite/10" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-graphite/85 via-graphite/30 to-transparent" />
            <div aria-hidden className="absolute inset-0 bg-grid-dark bg-[size:56px_56px] opacity-30 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />

            {/* Moving connection lines */}
            <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 1200 700" preserveAspectRatio="none">
              <path d="M-20 520 C 260 420, 420 640, 700 500 S 1080 380, 1240 460" fill="none" stroke="#C7C9CC" strokeOpacity="0.28" strokeWidth="1.2" className="stage-line" />
              <path d="M-20 600 C 300 520, 520 700, 820 580 S 1100 520, 1240 560" fill="none" stroke="#F5F5F4" strokeOpacity="0.14" strokeWidth="1" className="stage-line [animation-duration:20s]" />
              <path d="M600 -20 C 640 160, 900 180, 1240 120" fill="none" stroke="#A4A7AB" strokeOpacity="0.3" strokeWidth="1" className="stage-line [animation-duration:18s]" />
            </svg>

            {/* Floating light */}
            <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 animate-float rounded-full bg-white/10 blur-3xl" />
            <div aria-hidden className="absolute -bottom-32 left-1/4 h-72 w-72 animate-float rounded-full bg-white/5 blur-3xl [animation-delay:-3s]" />

            <div className="relative flex min-h-[640px] flex-col p-5 sm:p-8 md:min-h-[700px] md:p-12">
              {/* Status bar */}
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-snow/60">
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C7C9CC] opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C7C9CC]" />
                  </span>
                  IX · One system
                </span>
                <span suppressHydrationWarning className="tabular-nums text-snow/80">
                  {time}
                </span>
              </div>

              {/* Heading + now showing */}
              <div className="mt-10 max-w-xl md:mt-14">
                <Badge className="border-white/15 bg-white/[0.06] text-snow/85">The system, not another tool</Badge>
                <h2 id="system-showcase-heading" className="mt-5 text-balance font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl md:text-5xl">
                  Your existing business,{" "}
                  <span className="bg-gradient-to-r from-snow via-[#D9DADC] to-[#A4A7AB] bg-clip-text text-transparent">working as one.</span>
                </h2>
                <div className="mt-5 min-h-[88px]" aria-live="polite">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={current.kind}
                      initial={{ opacity: 0, y: reduce ? 0 : 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: reduce ? 0 : -6 }}
                      transition={{ duration: 0.35 }}
                    >
                      <p className="max-w-md text-sm leading-relaxed text-snow/70 md:text-base">
                        <span className="font-semibold text-snow">{current.title}.</span> {current.line}
                      </p>
                      <Link
                        href={current.href}
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-snow/85 underline-offset-4 hover:underline"
                      >
                        {current.cta} <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex-1" />

              {/* Glass image tiles */}
              <div
                ref={rowRef}
                role="group"
                aria-label="Capabilities"
                className="relative -mx-5 flex snap-x snap-mandatory items-end gap-3 overflow-x-auto px-5 pb-2 pt-6 sm:-mx-8 sm:px-8 md:mx-0 md:gap-4 md:overflow-visible md:px-0"
                style={{ scrollbarWidth: "none" }}
              >
                {TILES.map((tile, i) => {
                  const on = i === active;
                  return (
                    <motion.button
                      key={tile.kind}
                      type="button"
                      layout={!reduce}
                      onClick={() => select(i)}
                      onFocus={() => select(i)}
                      aria-pressed={on}
                      aria-label={tile.title}
                      transition={{ type: "spring", stiffness: 260, damping: 30 }}
                      animate={reduce ? undefined : { y: on ? -6 : 0 }}
                      whileHover={reduce || on ? undefined : { y: -4 }}
                      className={cn(
                        "glass-frame group shrink-0 snap-center rounded-3xl text-left outline-none transition-[box-shadow,border-color] duration-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
                        on
                          ? "h-[196px] w-[230px] border-white/40 shadow-[0_30px_70px_-25px_rgb(0_0_0/0.7)] md:h-[220px] md:w-[280px]"
                          : "h-[150px] w-[132px] md:h-[168px] md:w-[158px]"
                      )}
                    >
                      <span className="absolute inset-1.5 overflow-hidden rounded-[1.1rem]">
                        <Frame tile={tile} className={cn("transition-transform duration-700", on ? "scale-105" : "scale-100 group-hover:scale-105")} />
                        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-graphite/20 to-transparent" />
                      </span>
                      <span className="absolute inset-x-4 bottom-3.5 z-10 flex items-center gap-2">
                        <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-full backdrop-blur", on ? "bg-snow text-ink" : "bg-white/10 text-snow")}>
                          <tile.icon className="h-3.5 w-3.5" aria-hidden />
                        </span>
                        <span className={cn("truncate font-medium", on ? "text-sm text-snow" : "text-xs text-snow/80")}>{on ? tile.title : tile.short}</span>
                      </span>
                      {on && !reduce && !interacted && !hovering && (
                        <span aria-hidden className="absolute inset-x-4 top-3.5 z-10 h-0.5 overflow-hidden rounded-full bg-white/15">
                          <motion.span
                            key={active}
                            className="block h-full bg-[#C7C9CC]"
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: ROTATE_MS / 1000, ease: "linear" }}
                          />
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Dock */}
              <div className="mt-6 flex justify-center">
                <div role="group" aria-label="Jump to capability" className="glass-frame flex items-center gap-1 rounded-full p-1.5">
                  {TILES.map((tile, i) => {
                    const on = i === active;
                    return (
                      <button
                        key={tile.kind}
                        type="button"
                        onClick={() => select(i)}
                        aria-label={`Show ${tile.title}`}
                        aria-pressed={on}
                        className={cn(
                          "relative z-10 flex h-10 w-10 items-center justify-center rounded-full outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring",
                          on ? "text-ink" : "text-snow/55 hover:bg-white/10 hover:text-snow"
                        )}
                      >
                        {on && (
                          <motion.span
                            layoutId="dock-active"
                            className="absolute inset-0 -z-10 rounded-full bg-snow"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          />
                        )}
                        <tile.icon className="h-4 w-4" aria-hidden />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
