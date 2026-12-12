"use client";

import { motion } from "framer-motion";
import { Compass, Palette, Cpu, TrendingUp } from "lucide-react";
import { C, Pill, Stage, useArt } from "@/components/sections/services/art/stage";

/** Three disciplines overlapping into one growth system (viewBox 100×80). */
const RINGS = [
  { label: "Strategy", icon: Compass, cx: 50, cy: 30, lx: 50, ly: 9 },
  { label: "Creativity", icon: Palette, cx: 36, cy: 52, lx: 13, ly: 66 },
  { label: "Technology", icon: Cpu, cx: 64, cy: 52, lx: 87, ly: 66 },
];
const CHIPS = [
  { label: "SEO", x: 14, y: 22 },
  { label: "Paid ads", x: 86, y: 22 },
  { label: "Content", x: 8, y: 44 },
  { label: "Web", x: 92, y: 44 },
  { label: "AI workflows", x: 50, y: 92 },
];

/** About hero graphic: strategy, creativity and technology meeting in one growth system. */
export function AboutArt() {
  const { ref, live } = useArt();

  return (
    <Stage stageRef={ref} label="Illustration: strategy, creativity and technology overlapping into one growth system">
      <svg viewBox="0 0 100 80" className="absolute inset-0 h-full w-full">
        <defs>
          {RINGS.map((r, i) => (
            <path key={i} id={`about-orbit-${i}`} d={`M ${r.cx - 19} ${r.cy} a 19 19 0 1 0 38 0 a 19 19 0 1 0 -38 0`} />
          ))}
        </defs>
        {RINGS.map((r, i) => (
          <motion.circle
            key={r.label}
            cx={r.cx}
            cy={r.cy}
            r="19"
            fill={i === 0 ? C.tint : C.card}
            fillOpacity={i === 0 ? 0.55 : 0.5}
            stroke={C.steel}
            strokeOpacity="0.7"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
        {RINGS.map((r, i) => (
          <circle
            key={`dash-${i}`}
            cx={r.cx}
            cy={r.cy}
            r="23"
            fill="none"
            stroke={C.border}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            strokeDasharray="2 6"
            className={live ? "art-spin" : undefined}
          />
        ))}
        {live &&
          RINGS.map((_, i) => (
            <circle key={`p-${i}`} r="0.9" fill={i === 0 ? C.fg : C.steel}>
              <animateMotion dur={`${7 + i * 1.5}s`} repeatCount="indefinite">
                <mpath href={`#about-orbit-${i}`} />
              </animateMotion>
            </circle>
          ))}
      </svg>

      {RINGS.map((r, i) => {
        const Icon = r.icon;
        return (
          <div key={r.label} className="absolute" style={{ left: `${r.lx}%`, top: `${(r.ly / 80) * 100}%` }}>
            <div className="-translate-x-1/2 -translate-y-1/2">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.15 }}
                className="flex items-center gap-2 rounded-full border border-border bg-background/90 py-1 pl-1 pr-3 text-xs font-semibold shadow-soft"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full icon-tile text-icon">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                {r.label}
              </motion.div>
            </div>
          </div>
        );
      })}

      {/* Centre: where the three overlap */}
      <div className="absolute left-1/2 top-[55%]">
        <div className="-translate-x-1/2 -translate-y-1/2">
          <span className="relative flex h-16 w-16 flex-col items-center justify-center rounded-full bg-foreground text-background shadow-glow">
            {live && (
              <motion.span
                className="absolute inset-0 rounded-full border border-steel"
                animate={{ scale: [1, 1.7], opacity: [0.8, 0] }}
                transition={{ duration: 2.4, repeat: Infinity }}
              />
            )}
            <TrendingUp className="h-5 w-5" />
            <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider">Growth</span>
          </span>
        </div>
      </div>

      {CHIPS.map((c, i) => (
        <div key={c.label} className="absolute hidden sm:block" style={{ left: `${c.x}%`, top: `${c.y}%` }}>
          <div className="-translate-x-1/2 -translate-y-1/2">
            <motion.span
              className="block"
              animate={live ? { y: [0, i % 2 ? 5 : -5, 0] } : undefined}
              transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <Pill>{c.label}</Pill>
            </motion.span>
          </div>
        </div>
      ))}
    </Stage>
  );
}
