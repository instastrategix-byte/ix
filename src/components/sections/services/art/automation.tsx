"use client";

import { motion } from "framer-motion";
import { Inbox, BrainCircuit, Database, UserCheck, Send, CalendarCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { C, Stage, useArt } from "./stage";

/** Workflow nodes in a 100×70 coordinate space. */
const NODES = [
  { id: "in", label: "New enquiry", icon: Inbox, x: 12, y: 35 },
  { id: "ai", label: "AI classifies & drafts", icon: BrainCircuit, x: 40, y: 35, ai: true },
  { id: "crm", label: "CRM updated", icon: Database, x: 70, y: 12 },
  { id: "human", label: "Team approves", icon: UserCheck, x: 70, y: 35, human: true },
  { id: "cal", label: "Call booked", icon: CalendarCheck, x: 70, y: 58 },
  { id: "send", label: "Reply sent", icon: Send, x: 90, y: 35 },
];

const EDGES = [
  { id: "e1", d: "M12 35 L40 35", dur: 2.2, delay: 0 },
  { id: "e2", d: "M40 35 C 54 35, 56 12, 70 12", dur: 2.4, delay: 0.6 },
  { id: "e3", d: "M40 35 L70 35", dur: 2, delay: 1 },
  { id: "e4", d: "M40 35 C 54 35, 56 58, 70 58", dur: 2.4, delay: 1.4 },
  { id: "e5", d: "M70 35 L90 35", dur: 1.6, delay: 2 },
];

/** An enquiry moving through an AI workflow, with a person approving before anything is sent. */
export default function AutomationArt() {
  const { ref, live } = useArt();

  return (
    <Stage stageRef={ref} aspect="aspect-[10/7]" label="Illustration: an enquiry moving through an AI workflow to the CRM, a booked call and a reply approved by a person">
      <svg viewBox="0 0 100 70" className="absolute inset-0 h-full w-full">
        <defs>
          {EDGES.map((e) => (
            <path key={e.id} id={`auto-${e.id}`} d={e.d} />
          ))}
        </defs>
        {EDGES.map((e) => (
          <g key={e.id}>
            <path d={e.d} fill="none" stroke={C.border} strokeWidth="0.6" />
            <path d={e.d} fill="none" stroke={C.steel} strokeWidth="1.5" strokeOpacity="0.8" vectorEffect="non-scaling-stroke" className={live ? "art-flow" : undefined} />
            {live && (
              <circle r="0.9" fill={C.fg}>
                <animateMotion dur={`${e.dur}s`} begin={`${e.delay}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
                  <mpath href={`#auto-${e.id}`} />
                </animateMotion>
              </circle>
            )}
          </g>
        ))}
      </svg>

      {NODES.map((n) => {
        const Icon = n.icon;
        return (
          <div key={n.id} className="absolute" style={{ left: `${n.x}%`, top: `${(n.y / 70) * 100}%` }}>
            <div className="flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
              <span
                className={cn(
                  "relative flex items-center justify-center rounded-2xl border shadow-soft",
                  n.ai ? "h-14 w-14 border-transparent bg-foreground text-background sm:h-16 sm:w-16" : "h-10 w-10 border-border bg-background sm:h-11 sm:w-11",
                  n.human && "border-steel/60 bg-tint"
                )}
              >
                {n.ai && live && (
                  <>
                    <motion.span
                      className="absolute inset-0 rounded-2xl border border-steel"
                      animate={{ scale: [1, 1.5], opacity: [0.8, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className="art-spin absolute -inset-2 rounded-[1.4rem] border border-dashed border-steel/50" />
                  </>
                )}
                <Icon className={cn(n.ai ? "h-6 w-6" : "h-4 w-4", "text-icon", n.human && "text-steel-strong")} />
              </span>
              <span className="mt-1.5 hidden max-w-[7rem] text-center text-[10px] font-medium leading-tight sm:block">{n.label}</span>
            </div>
          </div>
        );
      })}

      <div className="absolute bottom-[5%] left-[5%] right-[5%] flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="rounded-full bg-tint px-2.5 py-1 font-medium text-steel-strong">Human in the loop</span>
        <span className="text-muted-foreground">Every step logged</span>
      </div>
    </Stage>
  );
}
