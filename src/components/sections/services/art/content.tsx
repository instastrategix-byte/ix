"use client";

import { motion } from "framer-motion";
import { Search, Mail, Share2, Sparkles } from "lucide-react";
import { C, Line, Stage, useArt } from "./stage";

const OUT = [
  { label: "Search", icon: Search, y: 18 },
  { label: "AI answers", icon: Sparkles, y: 40 },
  { label: "Email", icon: Mail, y: 62 },
  { label: "Social", icon: Share2, y: 84 },
];

/** An editorial page composing itself, then travelling out to every channel. */
export default function ContentArt() {
  const { ref, live } = useArt();
  const draw = (i: number) => ({
    initial: { scaleX: 0 },
    whileInView: { scaleX: 1 },
    viewport: { once: true },
    transition: { duration: 0.7, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <Stage stageRef={ref} aspect="aspect-[16/11]" label="Illustration: a long-form guide laid out like a magazine page and distributed to search, AI answers, email and social">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {OUT.map((o) => (
          <path
            key={o.label}
            d={`M64 50 C 72 50, 72 ${o.y}, 80 ${o.y}`}
            fill="none"
            stroke={C.steel}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            className={live ? "art-flow" : undefined}
            strokeDasharray={live ? undefined : "2 6"}
          />
        ))}
      </svg>

      <div className="absolute bottom-[7%] left-[5%] top-[7%] w-[60%] overflow-hidden rounded-2xl border border-border bg-background p-[5%] shadow-soft">
        <motion.p
          className="text-[10px] font-semibold uppercase tracking-[0.2em] text-steel-strong"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Guide
        </motion.p>
        <motion.p
          className="mt-1.5 font-display text-[clamp(1rem,2.6vw,1.9rem)] font-semibold leading-[1.02] tracking-tight"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          The question your buyers keep asking
        </motion.p>
        <div className="mt-3 flex items-center gap-2">
          <span className="h-4 w-4 rounded-full bg-muted" />
          <motion.span className="block origin-left" {...draw(0)}>
            <Line w="60px" />
          </motion.span>
        </div>
        <div className="mt-4 grid grid-cols-[1.3fr_1fr] gap-3">
          <div className="space-y-1.5">
            {["100%", "92%", "96%", "70%", "100%", "84%", "58%"].map((w, i) => (
              <motion.span key={i} className="block origin-left" {...draw(i + 1)}>
                <Line w={w} />
              </motion.span>
            ))}
          </div>
          <div>
            <motion.div
              className="aspect-[4/3] rounded-lg bg-gradient-to-br from-steel/45 to-tint"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
            />
            <div className="mt-2 border-l-2 border-steel pl-2">
              <Line w="90%" className="h-2 bg-foreground/40" />
              <Line w="60%" className="mt-1 h-2 bg-foreground/40" />
            </div>
          </div>
        </div>
      </div>

      {OUT.map((o, i) => {
        const Icon = o.icon;
        return (
          <div key={o.label} className="absolute right-[4%]" style={{ top: `${o.y}%` }}>
            <div className="-translate-y-1/2">
            <motion.div
              className="flex items-center gap-1.5 rounded-full border border-border bg-background/90 py-1 pl-1 pr-2.5 text-[11px] font-medium shadow-soft"
              animate={live ? { x: [0, 3, 0] } : undefined}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-background">
                <Icon className="h-3 w-3" />
              </span>
              <span className="hidden sm:inline">{o.label}</span>
            </motion.div>
            </div>
          </div>
        );
      })}
    </Stage>
  );
}
