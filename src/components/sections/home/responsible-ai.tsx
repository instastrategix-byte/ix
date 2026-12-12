"use client";

import type { CSSProperties } from "react";
import { motion, useInView } from "framer-motion";
import { Activity, AlertTriangle, ClipboardList, Database, FlaskConical, KeyRound, Lock, UserCheck } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/shared/reveal";
import { useArt } from "@/components/sections/services/art/stage";
import { cn } from "@/lib/utils";

/** The controls every AI system we build is designed around. */
const CONTROLS = [
  { icon: Database, title: "Data access", note: "Only what the task needs" },
  { icon: KeyRound, title: "Permissions", note: "Scoped and revocable" },
  { icon: UserCheck, title: "Human oversight", note: "Approval where it matters" },
  { icon: FlaskConical, title: "Evaluation", note: "Tested before launch" },
  { icon: Activity, title: "Monitoring", note: "Live behaviour checks" },
  { icon: Lock, title: "Security", note: "Secrets kept protected" },
  { icon: ClipboardList, title: "Auditability", note: "Every action logged" },
  { icon: AlertTriangle, title: "Failure handling", note: "Safe fallbacks" },
];

/* Scene geometry, in viewBox units (1600 × 760). Objects stand on BASE. */
const BASE = 618;
const LINE_Y = 630;

/** Floating labels over the scene: centre x / top y as % of the viewBox. */
const TAGS = [
  { label: "Access boundary", x: 16.6, y: 34 },
  { label: "Evaluation", x: 32.5, y: 45.5 },
  { label: "AI model", x: 50, y: 23.5 },
  { label: "Audit log", x: 67.8, y: 55 },
  { label: "Human override", x: 80.3, y: 63 },
];

/** Checkpoints on the signal line, one under each object. */
const NODES = [265, 520, 800, 1085, 1285];

/** Audit-log slabs, bottom to top: x offset. */
const SLABS = [0, -6, 5, -3, 7, -4, 2, -5, 3];

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Responsible AI: one clay artboard. A diorama of an AI model bounded by
 * controls (access arch, evaluation columns, audit stack, override switch)
 * on a floating shelf, a signal line every action passes along, and the
 * controls row underneath. Decorative motion runs only while on screen.
 */
export function ResponsibleAI() {
  const { ref, live } = useArt();
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  /** Entrance for a scene part: a CSS transition that runs once the stage is on screen. */
  const enter = (delay = 0, y = 24) => ({
    className: "rai-part",
    style: { transitionDelay: `${delay}s`, "--rai-y": `${y}px` } as CSSProperties,
  });

  return (
    <Section className="py-16 md:py-24">
      <Reveal>
        <div className="clay relative overflow-hidden rounded-[2.5rem] border border-border shadow-soft md:rounded-[3rem]">
          {/* Scene */}
          <div
            ref={ref}
            role="img"
            aria-label="Illustration: an AI model on a shelf, surrounded by its controls: an access boundary, evaluation columns, an audit log and a human override switch, joined by one signal line"
            className={cn("relative aspect-[16/11] w-full sm:aspect-[1600/760]", seen && "rai-in")}
          >
            <svg aria-hidden viewBox="0 0 1600 760" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
              <defs>
                <linearGradient id="rai-face" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="hsl(var(--clay-hi))" />
                  <stop offset="0.55" stopColor="hsl(var(--clay))" />
                  <stop offset="1" stopColor="hsl(var(--clay-mid))" />
                </linearGradient>
                <linearGradient id="rai-cyl" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="hsl(var(--clay-mid))" />
                  <stop offset="0.28" stopColor="hsl(var(--clay-hi))" />
                  <stop offset="0.62" stopColor="hsl(var(--clay))" />
                  <stop offset="1" stopColor="hsl(var(--clay-lo))" />
                </linearGradient>
                <linearGradient id="rai-top" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="hsl(var(--clay))" />
                  <stop offset="1" stopColor="hsl(var(--clay-hi))" />
                </linearGradient>
                <linearGradient id="rai-hollow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="hsl(var(--clay-deep))" />
                  <stop offset="1" stopColor="hsl(var(--clay-lo))" />
                </linearGradient>
                <linearGradient id="rai-shelf-front" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="hsl(var(--clay-mid))" />
                  <stop offset="1" stopColor="hsl(var(--clay-lo))" />
                </linearGradient>
                <radialGradient id="rai-ball" cx="0.36" cy="0.3" r="0.75">
                  <stop offset="0" stopColor="hsl(var(--clay-hi))" />
                  <stop offset="0.5" stopColor="hsl(var(--clay))" />
                  <stop offset="1" stopColor="hsl(var(--clay-lo))" />
                </radialGradient>
                <radialGradient id="rai-disc" cx="0.38" cy="0.3" r="0.8">
                  <stop offset="0" stopColor="hsl(var(--clay-hi))" />
                  <stop offset="0.6" stopColor="hsl(var(--clay))" />
                  <stop offset="1" stopColor="hsl(var(--clay-mid))" />
                </radialGradient>
                <radialGradient id="rai-orb" cx="0.34" cy="0.28" r="0.8">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset="0.3" stopColor="hsl(var(--steel-soft))" />
                  <stop offset="0.78" stopColor="hsl(var(--btn-border))" />
                  <stop offset="1" stopColor="hsl(202 50% 26%)" />
                </radialGradient>
                <linearGradient id="rai-line" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="hsl(var(--btn-border))" stopOpacity="0" />
                  <stop offset="0.1" stopColor="hsl(var(--btn-border))" stopOpacity="0.9" />
                  <stop offset="0.9" stopColor="hsl(var(--btn-border))" stopOpacity="0.9" />
                  <stop offset="1" stopColor="hsl(var(--btn-border))" stopOpacity="0" />
                </linearGradient>
                <filter id="rai-blur-lg" x="-20%" y="-200%" width="140%" height="500%">
                  <feGaussianBlur stdDeviation="16" />
                </filter>
                <filter id="rai-blur" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="6" />
                </filter>
                <filter id="rai-lift" x="-100%" y="-100%" width="300%" height="320%" colorInterpolationFilters="sRGB">
                  <feGaussianBlur in="SourceAlpha" stdDeviation="12" />
                  <feOffset dy="14" />
                  <feComponentTransfer>
                    <feFuncA type="linear" slope="0.18" />
                  </feComponentTransfer>
                  <feMerge>
                    <feMergeNode />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soft light behind the model */}
              <circle cx="800" cy="390" r="330" fill="hsl(var(--clay-hi))" opacity="0.4" filter="url(#rai-blur-lg)" />

              {/* Floating clay pebbles */}
              {[
                { cx: 430, cy: 200, r: 15, d: 8, t: 6 },
                { cx: 1175, cy: 240, r: 22, d: 10, t: 7.5 },
                { cx: 1330, cy: 150, r: 11, d: 6, t: 5.5 },
                { cx: 250, cy: 130, r: 9, d: 5, t: 6.5 },
              ].map((p, i) => (
                <motion.g
                  key={i}
                  animate={live ? { y: [0, -p.d, 0] } : undefined}
                  transition={{ duration: p.t, repeat: Infinity, ease: "easeInOut" }}
                >
                  <circle cx={p.cx} cy={p.cy} r={p.r} fill="url(#rai-ball)" filter="url(#rai-lift)" />
                </motion.g>
              ))}

              {/* Shelf: cast shadow, top face, front face */}
              <ellipse cx="800" cy="728" rx="690" ry="20" fill="hsl(var(--clay-shadow))" opacity="0.22" filter="url(#rai-blur-lg)" />
              <polygon points="92,598 1508,598 1540,638 60,638" fill="url(#rai-top)" />
              <path d="M60 638 H1540 V662 Q1540 676 1526 676 H74 Q60 676 60 662 Z" fill="url(#rai-shelf-front)" />
              <line x1="60" y1="638" x2="1540" y2="638" stroke="hsl(var(--clay-hi))" strokeWidth="1.5" opacity="0.9" />

              {/* Contact shadows on the shelf */}
              <g fill="hsl(var(--clay-shadow))" opacity="0.2" filter="url(#rai-blur)">
                <ellipse cx="265" cy={BASE} rx="125" ry="7" />
                <ellipse cx="520" cy={BASE} rx="95" ry="6" />
                <ellipse cx="800" cy={BASE} rx="130" ry="8" />
                <ellipse cx="1085" cy={BASE} rx="95" ry="6" />
                <ellipse cx="1285" cy={BASE} rx="78" ry="6" />
                <ellipse cx="1455" cy={BASE} rx="60" ry="6" />
              </g>

              {/* Access boundary: an arch the work passes through */}
              <motion.g {...enter(0)}>
                <polygon points="164,282 366,282 380,300 150,300" fill="url(#rai-top)" />
                <rect x="150" y="300" width="230" height={BASE - 300} fill="url(#rai-face)" filter="url(#rai-lift)" />
                <line x1="150.75" y1="300" x2="150.75" y2={BASE} stroke="hsl(var(--clay-hi))" strokeWidth="1.5" />
                <path d={`M213 ${BASE} V470 A52 52 0 0 1 317 470 V${BASE} Z`} fill="url(#rai-hollow)" />
                <polygon points={`213,${BASE} 317,${BASE} 306,602 224,602`} fill="hsl(var(--clay-lo))" />
                <motion.g
                  animate={live ? { opacity: [0.75, 1, 0.75] } : undefined}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <rect x="243" y="552" width="44" height="44" rx="9" fill="hsl(var(--btn-border))" opacity="0.35" filter="url(#rai-blur)" />
                  <rect x="247" y="560" width="36" height="36" rx="7" fill="url(#rai-orb)" />
                </motion.g>
              </motion.g>

              {/* Evaluation: rising columns */}
              {[
                { cx: 455, top: 500 },
                { cx: 520, top: 440 },
                { cx: 585, top: 378 },
              ].map((c, i) => (
                <motion.g
                  key={c.cx}
                  {...enter(0.15 + i * 0.1, 30)}
                >
                  <rect x={c.cx - 22} y={c.top} width="44" height={BASE - c.top} rx="22" fill="url(#rai-cyl)" filter="url(#rai-lift)" />
                  {i === 2 && <rect x={c.cx - 22} y={c.top + 34} width="44" height="5" fill="hsl(var(--btn-border))" opacity="0.85" />}
                </motion.g>
              ))}

              {/* AI model: an upright disc, a pedestal and the orb inside a guard ring */}
              <motion.g {...enter(0.1)}>
                <circle cx="812" cy="408" r="196" fill="hsl(var(--clay-lo))" />
                <circle cx="800" cy="408" r="196" fill="url(#rai-disc)" filter="url(#rai-lift)" />
                <circle cx="801.5" cy="409.5" r="152" fill="none" stroke="hsl(var(--clay-hi))" strokeWidth="2" opacity="0.9" />
                <circle cx="800" cy="408" r="152" fill="none" stroke="hsl(var(--clay-lo))" strokeWidth="1.5" />
                <circle cx="801.5" cy="409.5" r="108" fill="none" stroke="hsl(var(--clay-hi))" strokeWidth="2" opacity="0.9" />
                <circle cx="800" cy="408" r="108" fill="none" stroke="hsl(var(--clay-lo))" strokeWidth="1.5" />
                <rect x="700" y="596" width="200" height="22" rx="6" fill="url(#rai-face)" />

                {/* Pedestal */}
                <rect x="740" y="540" width="120" height={BASE - 540} fill="url(#rai-cyl)" />
                <ellipse cx="800" cy={BASE} rx="60" ry="6" fill="hsl(var(--clay-lo))" opacity="0.6" />
                <ellipse cx="800" cy="540" rx="60" ry="14" fill="url(#rai-top)" />
                <ellipse cx="800" cy="541" rx="36" ry="7" fill="hsl(var(--clay-shadow))" opacity="0.22" filter="url(#rai-blur)" />

                <motion.g
                  animate={live ? { y: [0, -9, 0] } : undefined}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <g transform="rotate(-10 800 476)">
                    <path d="M680 476 A120 30 0 0 1 920 476" fill="none" stroke="hsl(var(--btn-border))" strokeWidth="5" strokeLinecap="round" opacity="0.45" />
                  </g>
                  <circle cx="800" cy="476" r="54" fill="hsl(var(--btn-border))" opacity="0.3" filter="url(#rai-blur-lg)" />
                  <circle cx="800" cy="476" r="54" fill="url(#rai-orb)" />
                  <ellipse cx="782" cy="455" rx="16" ry="10" fill="#ffffff" opacity="0.55" filter="url(#rai-blur)" />
                  <g transform="rotate(-10 800 476)">
                    <path d="M920 476 A120 30 0 0 1 680 476" fill="none" stroke="hsl(var(--btn-border))" strokeWidth="5" strokeLinecap="round" />
                    <path d="M920 476 A120 30 0 0 1 680 476" fill="none" stroke="hsl(var(--btn-border))" strokeWidth="12" opacity="0.25" filter="url(#rai-blur)" />
                  </g>
                </motion.g>
              </motion.g>

              {/* Audit log: a stack of records */}
              {SLABS.map((off, i) => {
                const y = BASE - (i + 1) * 17;
                const x = 1000 + off;
                const top = i === SLABS.length - 1;
                return (
                  <motion.g
                    key={i}
                    {...enter(0.3 + i * 0.06, -16)}
                  >
                    <polygon points={`${x + 7},${y - 8} ${x + 163},${y - 8} ${x + 170},${y} ${x},${y}`} fill="url(#rai-top)" />
                    <rect x={x} y={y} width="170" height="14" rx="3" fill="url(#rai-face)" stroke="hsl(var(--clay-lo))" strokeOpacity="0.5" />
                    {top && <rect x={x} y={y + 11} width="170" height="3" fill="hsl(var(--btn-border))" opacity="0.85" />}
                  </motion.g>
                );
              })}

              {/* Human override: a switch the team controls */}
              <motion.g {...enter(0.25)}>
                <polygon points="1227,504 1343,504 1355,520 1215,520" fill="url(#rai-top)" />
                <rect x="1215" y="520" width="140" height={BASE - 520} rx="8" fill="url(#rai-face)" filter="url(#rai-lift)" />
                <rect x="1240" y="552" width="90" height="34" rx="17" fill="url(#rai-hollow)" />
                <motion.rect
                  x="1240"
                  y="552"
                  width="90"
                  height="34"
                  rx="17"
                  fill="hsl(var(--btn-border))"
                  initial={{ opacity: 0.9 }}
                  animate={live ? { opacity: [0.9, 0.9, 0, 0, 0.9] } : undefined}
                  transition={{ duration: 9, times: [0, 0.55, 0.62, 0.86, 0.93], repeat: Infinity }}
                />
                <motion.circle
                  cy="569"
                  r="13"
                  fill="url(#rai-ball)"
                  filter="url(#rai-lift)"
                  initial={{ cx: 1313 }}
                  animate={live ? { cx: [1313, 1313, 1257, 1257, 1313] } : undefined}
                  transition={{ duration: 9, times: [0, 0.55, 0.62, 0.86, 0.93], repeat: Infinity, ease: "easeInOut" }}
                />
                <circle cx="1337" cy="536" r="4" fill="hsl(var(--btn-border))" />
              </motion.g>

              {/* Resting spheres */}
              <circle cx="1455" cy={BASE - 46} r="46" fill="url(#rai-ball)" filter="url(#rai-lift)" />
              <circle cx="1517" cy={BASE - 20} r="20" fill="url(#rai-ball)" />

              {/* Signal line: every action passes each control */}
              <line x1="100" y1={LINE_Y} x2="1500" y2={LINE_Y} stroke="url(#rai-line)" strokeWidth="10" opacity="0.3" filter="url(#rai-blur)" />
              <motion.line
                x1="100"
                y1={LINE_Y}
                x2="1500"
                y2={LINE_Y}
                stroke="url(#rai-line)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={seen ? { pathLength: 1 } : undefined}
                transition={{ delay: 0.4, duration: 1.6, ease }}
              />
              {NODES.map((x) => (
                <g key={x}>
                  <circle cx={x} cy={LINE_Y} r="8" fill="hsl(var(--clay-hi))" stroke="hsl(var(--btn-border))" strokeWidth="2.5" />
                  <circle cx={x} cy={LINE_Y} r="2.5" fill="hsl(var(--btn-border))" />
                </g>
              ))}
              {live &&
                [0, 1, 2].map((i) => (
                  <motion.rect
                    key={i}
                    y={LINE_Y - 3}
                    width="28"
                    height="6"
                    rx="3"
                    fill="hsl(var(--clay-hi))"
                    stroke="hsl(var(--btn-border))"
                    strokeWidth="1.5"
                    initial={{ attrX: 100, opacity: 0 }}
                    animate={{ attrX: [100, 1472], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 7, delay: i * 2.33, repeat: Infinity, ease: "linear" }}
                  />
                ))}
            </svg>

            {/* Labels */}
            <div aria-hidden className="pointer-events-none absolute inset-0 hidden sm:block">
              {TAGS.map((t, i) => (
                <div key={t.label} className="absolute" style={{ left: `${t.x}%`, top: `${t.y}%` }}>
                  <div className="-translate-x-1/2 -translate-y-full">
                    <div {...enter(0.8 + i * 0.08, 6)}>
                      <div className="flex flex-col items-center">
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-background/90 px-2.5 py-1 text-[11px] font-semibold shadow-soft backdrop-blur md:text-xs">
                          <span className="h-1.5 w-1.5 rounded-full bg-btn-border" />
                          {t.label}
                        </span>
                        <span className="h-3 w-px bg-foreground/20" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Copy */}
          <div className="relative px-6 pb-10 pt-2 text-center sm:px-10 md:pb-14">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-btn-border/40 bg-background/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-steel-strong backdrop-blur dark:bg-background/30">
                <span className="h-1.5 w-1.5 rounded-full bg-btn-border" />
                Responsible AI
              </p>
              <h2 className="mx-auto mt-3 max-w-3xl text-balance font-display text-[1.625rem] font-semibold leading-[1.15] tracking-tight sm:text-[2rem] md:text-[2.375rem]">
                Intelligence without control is not a business system.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-muted-foreground">
                AI systems operating inside real organisations need more than capability. They need appropriate boundaries, and the
                level of control should match the system&apos;s role and risk.
              </p>
            </Reveal>

            <ul className="mx-auto mt-10 grid max-w-6xl grid-cols-2 sm:grid-cols-4 lg:grid-cols-8">
              {CONTROLS.map((c, i) => (
                <li
                  key={c.title}
                  className={cn(
                    "border-foreground/10 px-3 py-5",
                    i % 2 === 1 && "border-l",
                    i < 6 && "border-b sm:border-b-0",
                    i % 4 !== 0 && "sm:border-l",
                    i < 4 && "sm:border-b lg:border-b-0",
                    i === 4 && "lg:border-l"
                  )}
                >
                  <Reveal delay={i * 0.04} className="flex flex-col items-center gap-2.5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl icon-tile text-icon">
                      <c.icon className="h-[1.375rem] w-[1.375rem]" strokeWidth={1.6} aria-hidden />
                    </span>
                    <span className="text-sm font-semibold">{c.title}</span>
                    <span className="text-xs leading-snug text-muted-foreground">{c.note}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
