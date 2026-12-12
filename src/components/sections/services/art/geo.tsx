"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { C, Line, Panel, Stage, useArt } from "./stage";

/** Knowledge nodes, in the right-hand graph (viewBox 0–100). */
const NODES = [
  { id: "brand", label: "Your brand", x: 72, y: 46, main: true },
  { id: "svc", label: "Services", x: 88, y: 22 },
  { id: "guides", label: "Guides", x: 89, y: 66 },
  { id: "reviews", label: "Reviews", x: 70, y: 84 },
  { id: "place", label: "Location", x: 64, y: 16 },
];
const CITED = ["svc", "guides", "reviews"];

/** An AI answer streaming in, citing sources from your brand's knowledge graph. */
export default function GeoArt() {
  const { ref, live } = useArt();
  const [step, setStep] = useState(6);

  useEffect(() => {
    if (!live) return;
    setStep(0);
    const id = window.setInterval(() => setStep((s) => (s >= 9 ? 0 : s + 1)), 700);
    return () => window.clearInterval(id);
  }, [live]);

  const lines = ["92%", "78%", "86%", "64%", "80%", "52%"];

  return (
    <Stage stageRef={ref} aspect="aspect-[16/10]" label="Illustration: an AI assistant answering a question and citing your brand as a source">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {NODES.filter((n) => !n.main).map((n) => {
          const cited = CITED.includes(n.id) && step >= 3 + CITED.indexOf(n.id) * 2;
          return (
            <line
              key={n.id}
              x1={72}
              y1={46}
              x2={n.x}
              y2={n.y}
              stroke={cited ? C.steel : C.border}
              strokeWidth={cited ? 0.6 : 0.4}
              vectorEffect="non-scaling-stroke"
              className={cited ? "art-flow" : undefined}
            />
          );
        })}
        <path d="M60 50 C 54 50, 52 50, 50 50" stroke={C.steel} strokeWidth="1.2" vectorEffect="non-scaling-stroke" fill="none" className="art-flow" />
      </svg>

      {NODES.map((n) => {
        const cited = CITED.includes(n.id) && step >= 3 + CITED.indexOf(n.id) * 2;
        return (
          <div key={n.id} className="absolute hidden sm:block" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
            <div className="-translate-x-1/2 -translate-y-1/2">
              {n.main ? (
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-center text-[10px] font-semibold leading-tight text-background shadow-glow">
                  {live && (
                    <motion.span
                      className="absolute inset-0 rounded-full border border-steel"
                      animate={{ scale: [1, 1.7], opacity: [0.7, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity }}
                    />
                  )}
                  Your
                  <br />
                  brand
                </span>
              ) : (
                <span
                  className={cn(
                    "block whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors duration-500",
                    cited ? "border-steel/60 bg-tint text-steel-strong" : "border-border bg-background/90 text-muted-foreground"
                  )}
                >
                  {n.label}
                </span>
              )}
            </div>
          </div>
        );
      })}

      <div className="absolute bottom-[7%] left-[5%] top-[7%] w-[90%] sm:w-[50%]">
        <Panel className="flex h-full flex-col p-3.5">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted">
              <User className="h-3.5 w-3.5 text-icon" />
            </span>
            <span className="truncate rounded-xl bg-muted px-2.5 py-1.5 text-[11px]">Who can help us with this, and why?</span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold">
            <Sparkles className="h-3.5 w-3.5 text-steel" /> AI answer
          </div>
          <div className="mt-2 space-y-1.5">
            {lines.map((w, i) => (
              <motion.span
                key={i}
                className="block origin-left"
                initial={false}
                animate={{ scaleX: step > i ? 1 : 0, opacity: step > i ? 1 : 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <Line w={w} className={i === 1 ? "bg-steel/45" : undefined} />
              </motion.span>
            ))}
          </div>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
            {["Services", "Guides", "Reviews"].map((s, i) => (
              <motion.span
                key={s}
                initial={false}
                animate={{ opacity: step >= 3 + i * 2 ? 1 : 0.25, y: step >= 3 + i * 2 ? 0 : 4 }}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2 py-0.5 text-[10px] font-medium"
              >
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-foreground text-[8px] text-background">{i + 1}</span>
                {s}
              </motion.span>
            ))}
          </div>
        </Panel>
      </div>
    </Stage>
  );
}
