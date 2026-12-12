"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FlaskConical, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import { C, Line, Panel, Pill, Stage, useArt } from "./stage";

/** Funnel stages in a 100×80 space: [label, top y, half-width at top]. */
const STAGES = [
  { label: "Visit", y: 8, w: 30 },
  { label: "Engage", y: 25, w: 24 },
  { label: "Enquire", y: 42, w: 18 },
  { label: "Customer", y: 59, w: 12 },
];
const CX = 38;
const DROPS = [-16, -8, 0, 7, 14, -4, 10];

/** A funnel with particles flowing through; an A/B test plugs the leak at one stage. */
export default function FunnelArt() {
  const { ref, live } = useArt();
  const [fixed, setFixed] = useState(false);

  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => setFixed((v) => !v), 4200);
    return () => window.clearInterval(id);
  }, [live]);

  return (
    <Stage stageRef={ref} aspect="aspect-[100/80]" label="Illustration: a marketing funnel from visit to customer, with an A/B test fixing a drop-off point">
      <svg viewBox="0 0 100 80" className="absolute inset-0 h-full w-full">
        <defs>
          {DROPS.map((dx, i) => (
            <path key={i} id={`drop-${i}`} d={`M${CX + dx} 4 C ${CX + dx * 0.7} 30, ${CX + dx * 0.3} 50, ${CX + dx * 0.15} 76`} />
          ))}
          <path id="leak" d={`M${CX + 20} 30 C ${CX + 30} 32, ${CX + 34} 38, ${CX + 40} 48`} />
        </defs>
        {STAGES.map((s, i) => {
          const next = STAGES[i + 1]?.w ?? 8;
          return (
            <motion.path
              key={s.label}
              d={`M${CX - s.w} ${s.y} L${CX + s.w} ${s.y} L${CX + next} ${s.y + 15} L${CX - next} ${s.y + 15} Z`}
              fill={i === 3 ? C.fg : C.card}
              fillOpacity={i === 3 ? 1 : 0.9}
              stroke={i === 1 && fixed ? C.steel : C.border}
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
              initial={{ opacity: 0, y: -4 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
            />
          );
        })}
        {live &&
          DROPS.map((_, i) => (
            <circle key={i} r="0.7" fill={i % 3 === 0 ? C.steel : C.mute}>
              <animateMotion dur={`${2.6 + (i % 3) * 0.4}s`} begin={`${i * 0.35}s`} repeatCount="indefinite">
                <mpath href={`#drop-${i}`} />
              </animateMotion>
            </circle>
          ))}
        <use href="#leak" fill="none" stroke={fixed ? C.border : C.mute} strokeWidth="1.2" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
        {live && !fixed && (
          <circle r="0.9" fill={C.mute}>
            <animateMotion dur="1.6s" repeatCount="indefinite">
              <mpath href="#leak" />
            </animateMotion>
          </circle>
        )}
      </svg>

      {STAGES.map((s, i) => (
        <div key={s.label} className="absolute" style={{ left: `${CX}%`, top: `${((s.y + 7.5) / 80) * 100}%` }}>
          <span className={cn("block -translate-x-1/2 -translate-y-1/2 text-[11px] font-semibold", i === 3 ? "text-background" : "text-foreground")}>
            {s.label}
          </span>
        </div>
      ))}

      <div className="absolute left-[64%] top-[54%]">
        <span className={cn("inline-block text-[10px] font-medium transition-opacity", fixed ? "opacity-0" : "text-muted-foreground opacity-100")}>Drop-off</span>
      </div>

      <div className="absolute right-[4%] top-[8%] hidden w-[30%] min-w-[120px] sm:block">
        <Panel className="p-2.5">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold">
            <FlaskConical className="h-3.5 w-3.5 text-icon" /> Engage test
          </p>
          {["A", "B"].map((v) => {
            const win = v === "B" && fixed;
            return (
              <div key={v} className={cn("mt-2 rounded-lg border p-1.5 transition-colors duration-500", win ? "border-steel/60 bg-tint" : "border-border")}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold">Variant {v}</span>
                  {win && <span className="text-[9px] font-semibold uppercase text-steel-strong">Ship</span>}
                </div>
                <motion.span
                  className="mt-1 block h-1.5 rounded-full bg-foreground/70"
                  initial={false}
                  animate={{ width: v === "A" ? "45%" : fixed ? "80%" : "50%" }}
                  transition={{ duration: 0.8 }}
                />
              </div>
            );
          })}
        </Panel>
      </div>

      <div className="absolute bottom-[6%] right-[4%]">
        <Pill active={fixed}>
          <Wrench className="h-3 w-3" /> {fixed ? "Leak fixed" : "Finding the leak"}
        </Pill>
      </div>
      <div className="absolute bottom-[6%] left-[4%] hidden sm:block">
        <Line w="70px" />
      </div>
    </Stage>
  );
}
