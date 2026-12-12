"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Check, MousePointer2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Line, Panel, Pill, Stage, useArt } from "./stage";

const SETS = [
  [34, 48, 42, 60, 56, 72, 80],
  [40, 38, 54, 50, 66, 70, 86],
  [30, 44, 52, 48, 62, 78, 74],
];
const PATH = ["Click", "Landing page", "Enquiry"];

/** Sponsored result being clicked, a campaign dashboard, and the tracked path to an enquiry. */
export default function AdsArt() {
  const { ref, live } = useArt();
  const [t, setT] = useState(0);

  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => setT((v) => v + 1), 1600);
    return () => window.clearInterval(id);
  }, [live]);

  const bars = SETS[t % SETS.length];
  const stage = t % 4; // 0 cursor moves, 1 click, 2..3 path lights up

  return (
    <Stage stageRef={ref} label="Illustration: a sponsored search ad being clicked, a campaign chart, and the tracked path to an enquiry">
      <div className="absolute left-[6%] top-[8%] w-[50%]">
        <Panel className="relative p-3.5">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Sponsored</p>
          <p className="mt-1 text-[11px] text-steel-strong">yourbrand.com</p>
          <p className="mt-1 text-sm font-semibold leading-snug">The service they searched for</p>
          <Line w="88%" className="mt-2" />
          <Line w="70%" className="mt-1.5" />
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["Pricing", "Book a call"].map((s) => (
              <Pill key={s}>{s}</Pill>
            ))}
          </div>
          {stage === 1 && (
            <motion.span
              className="absolute bottom-6 right-10 h-10 w-10 rounded-full bg-steel/40"
              initial={{ scale: 0, opacity: 0.9 }}
              animate={{ scale: 1.6, opacity: 0 }}
              transition={{ duration: 0.8 }}
            />
          )}
        </Panel>
        <motion.div
          className="absolute"
          initial={false}
          animate={stage === 0 ? { left: "110%", top: "120%" } : { left: "72%", top: "62%" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <MousePointer2 className="h-5 w-5 fill-foreground text-background drop-shadow" />
        </motion.div>
      </div>

      <div className="absolute right-[6%] top-[8%] w-[34%]">
        <Panel className="p-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
              <BarChart3 className="h-3.5 w-3.5 text-icon" /> Campaign
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-steel" />
          </div>
          <div className="mt-3 flex h-20 items-end gap-1.5">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                className={cn("flex-1 rounded-t-md", i === bars.length - 1 ? "bg-foreground" : "bg-steel/45")}
                initial={false}
                animate={{ height: `${h}%` }}
                transition={{ type: "spring", stiffness: 140, damping: 18, delay: i * 0.03 }}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between">
            <Line w="20%" />
            <Line w="20%" />
          </div>
        </Panel>
      </div>

      <div className="absolute left-[6%] right-[6%] top-[49%]">
        <Panel className="flex flex-wrap items-center gap-1.5 p-2.5">
          <span className="mr-1 text-[11px] font-medium text-muted-foreground">Search terms</span>
          {["service near me", "best service provider", "service pricing"].map((k, i) => (
            <motion.span
              key={k}
              initial={false}
              animate={{ opacity: t % 3 === i ? 1 : 0.6 }}
              className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", t % 3 === i ? "bg-tint text-steel-strong" : "bg-muted")}
            >
              {k}
            </motion.span>
          ))}
          <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground line-through">free jobs</span>
        </Panel>
      </div>

      <div className="absolute bottom-[8%] left-[6%] right-[6%]">
        <Panel className="flex items-center justify-between gap-2 p-3">
          {PATH.map((p, i) => {
            const on = stage >= 2 && i <= (stage === 2 ? 1 : 2);
            return (
              <div key={p} className="flex min-w-0 flex-1 items-center gap-2">
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold transition-colors duration-500",
                    on || (i === 0 && stage >= 1) ? "border-transparent bg-foreground text-background" : "border-border bg-background text-muted-foreground"
                  )}
                >
                  {on || (i === 0 && stage >= 1) ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </span>
                <span className="truncate text-xs font-medium">{p}</span>
                {i < PATH.length - 1 && <span className="mx-1 hidden h-px flex-1 bg-border sm:block" />}
              </div>
            );
          })}
        </Panel>
        <div className="mt-2 flex justify-end">
          <Pill>
            <Check className="h-3 w-3 text-steel-strong" /> Conversion tracked
          </Pill>
        </div>
      </div>
    </Stage>
  );
}
