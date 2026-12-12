"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, TrendingUp, Check } from "lucide-react";
import { C, Line, Panel, Pill, Stage, useArt } from "./stage";

const QUERIES = ["commercial cleaning services", "b2b payroll software", "kitchen fitters near me", "employment law advice"];
const ROWS = ["a", "b", "you", "c"] as const;

/** Search results with your listing climbing, plus a visibility trend. */
export default function SeoArt() {
  const { ref, live } = useArt();
  const [q, setQ] = useState(0);
  const [typed, setTyped] = useState(QUERIES[0].length);
  const [rank, setRank] = useState(0); // 0 = your row at the bottom, 3 = top

  useEffect(() => {
    if (!live) return;
    let t = 0;
    const id = window.setInterval(() => {
      t += 1;
      if (t < 4) setRank(t);
      if (t === 7) {
        setRank(0);
        setQ((v) => (v + 1) % QUERIES.length);
        setTyped(0);
      }
      if (t >= 7) t = 0;
    }, 1300);
    return () => window.clearInterval(id);
  }, [live]);

  useEffect(() => {
    if (typed >= QUERIES[q].length) return;
    const id = window.setTimeout(() => setTyped((v) => v + 1), 40);
    return () => window.clearTimeout(id);
  }, [typed, q]);

  // Your row moves up one place per step.
  const order: string[] = ROWS.filter((r) => r !== "you");
  order.splice(Math.max(0, 3 - rank), 0, "you");

  return (
    <Stage stageRef={ref} label="Illustration: a search results page where your listing climbs to the top">
      <div className="absolute inset-x-[6%] top-[7%]">
        <Panel className="flex items-center gap-2.5 px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-icon" />
          <span className="truncate text-sm">
            {QUERIES[q].slice(0, typed)}
            <span className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-foreground" />
          </span>
        </Panel>
      </div>

      <div className="absolute left-[6%] top-[27%] w-[54%] space-y-2">
        {order.map((r) => (
          <motion.div key={r} layout transition={{ type: "spring", stiffness: 260, damping: 28 }}>
            {r === "you" ? (
              <div className="relative overflow-hidden rounded-xl border border-steel/50 bg-tint px-3 py-2.5 shadow-soft">
                <span className="absolute inset-y-0 left-0 w-1 bg-steel" />
                <p className="text-[11px] font-medium text-steel-strong">yourbrand.com</p>
                <p className="mt-0.5 truncate text-xs font-semibold">Your page, answering the search</p>
                <Line w="80%" className="mt-1.5" />
              </div>
            ) : (
              <div className="rounded-xl border border-border/70 bg-background/70 px-3 py-2.5">
                <Line w="35%" />
                <Line w="70%" className="mt-1.5 h-2 bg-muted-foreground/30" />
                <Line w="85%" className="mt-1.5" />
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="absolute right-[6%] top-[27%] w-[32%]">
        <Panel className="p-3">
          <p className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
            <TrendingUp className="h-3.5 w-3.5 text-icon" /> Visibility
          </p>
          <svg viewBox="0 0 120 70" className="mt-2 w-full">
            {[18, 36, 54].map((y) => (
              <line key={y} x1="0" x2="120" y1={y} y2={y} stroke={C.border} strokeWidth="1" />
            ))}
            <motion.path
              d="M2 62 C 20 60, 28 52, 42 50 S 64 40, 76 30 S 100 16, 118 8"
              fill="none"
              stroke={C.steel}
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.4, ease: "easeInOut", repeat: live ? Infinity : 0, repeatDelay: 2 }}
            />
            <motion.circle
              cx="118"
              cy="8"
              r="3.5"
              fill={C.fg}
              animate={live ? { scale: [1, 1.6, 1] } : undefined}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
          </svg>
        </Panel>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["Indexed", "Schema", "Fast pages"].map((c) => (
            <Pill key={c}>
              <Check className="h-3 w-3 text-steel-strong" /> {c}
            </Pill>
          ))}
        </div>
      </div>

      <div className="absolute bottom-[6%] left-[6%] right-[6%] flex items-center justify-between gap-3">
        <Pill active>
          Position {4 - rank === 1 ? "one" : 4 - rank === 2 ? "two" : 4 - rank === 3 ? "three" : "four"}
        </Pill>
        <span className="text-[11px] text-muted-foreground">Illustrative</span>
      </div>
    </Stage>
  );
}
