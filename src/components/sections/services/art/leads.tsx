"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Share2, Users, CalendarDays, Gauge, Database } from "lucide-react";
import { C, Line, Panel, Stage, useArt } from "./stage";

const SOURCES = [
  { label: "Search", icon: Search, y: 14 },
  { label: "Social", icon: Share2, y: 32 },
  { label: "Referral", icon: Users, y: 50 },
  { label: "Events", icon: CalendarDays, y: 68 },
];
const GATE = { x: 48, y: 41 };

/** Enquiries from every channel scored at one gate; sales-ready leads land in the CRM. */
export default function LeadsArt() {
  const { ref, live } = useArt();
  const [rows, setRows] = useState([0, 1, 2]);

  useEffect(() => {
    if (!live) return;
    let k = 3;
    const id = window.setInterval(() => {
      setRows((r) => [k++, ...r].slice(0, 4));
    }, 1800);
    return () => window.clearInterval(id);
  }, [live]);

  return (
    <Stage stageRef={ref} aspect="aspect-[100/82]" label="Illustration: leads from search, social, referrals and events being scored, with sales-ready leads added to the CRM">
      <svg viewBox="0 0 100 82" className="absolute inset-0 h-full w-full">
        <defs>
          {SOURCES.map((s, i) => (
            <path key={i} id={`lead-in-${i}`} d={`M20 ${s.y} C 34 ${s.y}, 34 ${GATE.y}, ${GATE.x} ${GATE.y}`} />
          ))}
          <path id="lead-out-hot" d={`M${GATE.x} ${GATE.y} C 62 ${GATE.y}, 62 24, 74 24`} />
          <path id="lead-out-warm" d={`M${GATE.x} ${GATE.y} C 62 ${GATE.y}, 62 66, 74 66`} />
        </defs>
        {[...SOURCES.map((_, i) => `lead-in-${i}`), "lead-out-hot", "lead-out-warm"].map((id) => (
          <use key={id} href={`#${id}`} fill="none" stroke={C.border} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        ))}
        <use href="#lead-out-hot" fill="none" stroke={C.steel} strokeWidth="1.5" vectorEffect="non-scaling-stroke" className={live ? "art-flow" : undefined} />
        {live &&
          SOURCES.map((_, i) => (
            <circle key={i} r="1" fill={C.mute}>
              <animateMotion dur="2.4s" begin={`${i * 0.6}s`} repeatCount="indefinite">
                <mpath href={`#lead-in-${i}`} />
              </animateMotion>
            </circle>
          ))}
        {live && (
          <>
            <circle r="1.3" fill={C.fg}>
              <animateMotion dur="1.8s" begin="1s" repeatCount="indefinite">
                <mpath href="#lead-out-hot" />
              </animateMotion>
            </circle>
            <circle r="1" fill={C.silver}>
              <animateMotion dur="2.2s" begin="1.6s" repeatCount="indefinite">
                <mpath href="#lead-out-warm" />
              </animateMotion>
            </circle>
          </>
        )}
      </svg>

      {SOURCES.map((s) => {
        const Icon = s.icon;
        return (
          <div key={s.label} className="absolute left-[4%]" style={{ top: `${(s.y / 82) * 100}%` }}>
            <span className="flex -translate-y-1/2 items-center gap-1.5 rounded-full border border-border bg-background/90 py-1 pl-1 pr-2.5 text-[11px] font-medium shadow-soft">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-muted">
                <Icon className="h-3 w-3 text-icon" />
              </span>
              <span className="hidden sm:inline">{s.label}</span>
            </span>
          </div>
        );
      })}

      <div className="absolute" style={{ left: `${GATE.x}%`, top: `${(GATE.y / 82) * 100}%` }}>
        <div className="-translate-x-1/2 -translate-y-1/2">
          <span className="relative flex h-16 w-16 flex-col items-center justify-center rounded-3xl bg-foreground text-background shadow-glow">
            {live && (
              <motion.span
                className="absolute inset-0 rounded-3xl border border-steel"
                animate={{ scale: [1, 1.4], opacity: [0.7, 0] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
            )}
            <Gauge className="h-5 w-5 text-icon" />
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-wider">Score</span>
          </span>
        </div>
      </div>

      <div className="absolute right-[4%] top-[14%] w-[26%] min-w-[110px]">
        <Panel className="p-2.5">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold">
            <Database className="h-3.5 w-3.5 text-icon" /> Sales-ready
          </p>
          <ul className="mt-2 space-y-1.5">
            <AnimatePresence initial={false}>
              {rows.map((r) => (
                <motion.li
                  key={r}
                  layout
                  initial={{ opacity: 0, x: -10, height: 0 }}
                  animate={{ opacity: 1, x: 0, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-1.5"
                >
                  <span className="h-4 w-4 shrink-0 rounded-full bg-gradient-to-br from-steel/70 to-muted" />
                  <Line w="70%" />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </Panel>
      </div>

      <div className="absolute bottom-[12%] right-[4%] w-[26%] min-w-[110px]">
        <Panel className="p-2.5">
          <p className="text-[11px] font-semibold text-muted-foreground">Nurture</p>
          <Line w="80%" className="mt-2" />
          <Line w="55%" className="mt-1.5" />
        </Panel>
      </div>
    </Stage>
  );
}
