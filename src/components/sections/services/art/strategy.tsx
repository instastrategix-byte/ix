"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Panel, Stage, useArt } from "./stage";

const LAYERS = [
  { label: "Measurement", note: "One source of truth" },
  { label: "Channels", note: "Search · Social · Email · Ads" },
  { label: "Insight", note: "Audience, market, offer" },
];
const PLAN = ["Positioning agreed", "Channel mix chosen", "Budget allocated", "KPIs and reporting set"];

/** Three strategy layers floating in isometric space, joined by beams, with the plan ticking off. */
export default function StrategyArt() {
  const { ref, live } = useArt();
  const [done, setDone] = useState(PLAN.length);

  useEffect(() => {
    if (!live) return;
    setDone(0);
    const id = window.setInterval(() => setDone((d) => (d >= PLAN.length + 2 ? 0 : d + 1)), 1100);
    return () => window.clearInterval(id);
  }, [live]);

  return (
    <Stage stageRef={ref} aspect="aspect-[4/3] sm:aspect-[16/10]" label="Illustration: insight, channel and measurement layers stacked into one plan">
      <div className="absolute inset-y-0 left-0 w-full sm:w-[62%] [perspective:1100px]">
        {LAYERS.map((l, i) => (
          <motion.div
            key={l.label}
            className="absolute left-[12%] w-[70%]"
            style={{ top: `${14 + i * 24}%` }}
            animate={live ? { y: [0, i % 2 ? 6 : -6, 0] } : undefined}
            transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
          >
            <div
              className={cn(
                "relative aspect-[2/1] rounded-3xl border shadow-soft [transform:rotateX(58deg)_rotateZ(-38deg)]",
                i === 0 ? "border-transparent bg-foreground" : i === 1 ? "border-steel/50 bg-tint/90" : "border-border bg-background/90"
              )}
            >
              <div className="absolute inset-3 grid grid-cols-4 gap-2 opacity-70">
                {Array.from({ length: 8 }).map((_, k) => (
                  <span key={k} className={cn("rounded-lg", i === 0 ? "bg-background/15" : "bg-muted-foreground/15")} />
                ))}
              </div>
              {live && (
                <motion.span
                  className="absolute h-2.5 w-2.5 rounded-full bg-steel"
                  animate={{ left: ["10%", "85%", "10%"], top: ["20%", "70%", "20%"] }}
                  transition={{ duration: 6 + i * 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </div>
            <span className="absolute -right-2 top-1/2 hidden whitespace-nowrap rounded-full border border-border bg-background/90 px-2.5 py-1 text-[11px] font-semibold shadow-soft sm:block">
              {l.label}
            </span>
          </motion.div>
        ))}
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[38, 48, 58].map((x) => (
            <line key={x} x1={x} x2={x} y1="26" y2="80" stroke="hsl(var(--steel))" strokeWidth="1.2" vectorEffect="non-scaling-stroke" className={live ? "art-flow" : undefined} strokeDasharray={live ? undefined : "2 6"} />
          ))}
        </svg>
      </div>

      <div className="absolute right-[5%] top-1/2 hidden w-[32%] -translate-y-1/2 sm:block">
        <Panel className="p-3.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">The plan</p>
          <ul className="mt-3 space-y-2.5">
            {PLAN.map((p, i) => (
              <li key={p} className="flex items-center gap-2 text-xs">
                <motion.span
                  initial={false}
                  animate={{ scale: done > i ? 1 : 0.85 }}
                  className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                    done > i ? "border-transparent bg-foreground text-background" : "border-border"
                  )}
                >
                  {done > i && <Check className="h-2.5 w-2.5" />}
                </motion.span>
                <span className={cn("transition-colors", done > i ? "text-foreground" : "text-muted-foreground")}>{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-border pt-3 text-[11px] text-muted-foreground">{LAYERS[Math.min(done, 2) % 3].note}</div>
        </Panel>
      </div>
    </Stage>
  );
}
