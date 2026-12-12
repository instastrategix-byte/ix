"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Users, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { Line, Pill, Stage, useArt } from "./stage";

const VARIANTS = [
  { key: "A", tone: "from-steel/50 via-tint to-muted" },
  { key: "B", tone: "from-foreground/80 via-steel/50 to-tint" },
  { key: "C", tone: "from-tint via-steel/30 to-foreground/40" },
];

/** Three ad creatives fanned out; testing picks one to scale. */
export default function MetaArt() {
  const { ref, live } = useArt();
  const [win, setWin] = useState(1);

  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => setWin((v) => (v + 1) % 3), 2600);
    return () => window.clearInterval(id);
  }, [live]);

  return (
    <Stage stageRef={ref} label="Illustration: three ad creatives being tested, with one picked to scale">
      <div className="absolute inset-0 flex items-center justify-center [perspective:900px]">
        {VARIANTS.map((v, i) => {
          const pos = (i - win + 3) % 3; // 0 = centre/front
          const x = pos === 0 ? "0%" : pos === 1 ? "62%" : "-62%";
          return (
            <motion.div
              key={v.key}
              className="absolute w-[34%] min-w-[130px]"
              initial={false}
              animate={{
                x,
                rotateY: pos === 0 ? 0 : pos === 1 ? -18 : 18,
                rotateZ: pos === 0 ? 0 : pos === 1 ? 5 : -5,
                scale: pos === 0 ? 1 : 0.84,
                opacity: pos === 0 ? 1 : 0.7,
                zIndex: pos === 0 ? 3 : 1,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            >
              <div className={cn("overflow-hidden rounded-[1.4rem] border bg-background p-2 shadow-soft", pos === 0 ? "border-steel/60 shadow-glow" : "border-border")}>
                <div className="flex items-center gap-1.5 px-1 pb-2">
                  <span className="h-5 w-5 rounded-full bg-muted" />
                  <Line w="40%" />
                </div>
                <div className={cn("relative aspect-[4/5] rounded-2xl bg-gradient-to-br", v.tone)}>
                  <span className="absolute left-2 top-2 rounded-full bg-background/85 px-2 py-0.5 text-[10px] font-semibold">Variant {v.key}</span>
                  <span className="absolute bottom-3 left-3 right-3 space-y-1.5">
                    <Line w="70%" className="h-2 bg-background/80" />
                    <Line w="45%" className="bg-background/60" />
                  </span>
                </div>
                <div className="flex items-center justify-between px-1 pt-2">
                  <Heart className="h-3.5 w-3.5 text-icon" />
                  <span className="rounded-full bg-foreground px-2 py-0.5 text-[10px] font-medium text-background">Learn more</span>
                </div>
              </div>
              {pos === 0 && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="absolute -top-4 left-0 right-0 flex justify-center">
                  <Pill active>
                    <Trophy className="h-3 w-3" /> Scaling
                  </Pill>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="absolute left-[5%] top-[6%]">
        <Pill>
          <Users className="h-3 w-3 text-icon" /> Audience signals
        </Pill>
      </div>
      <div className="absolute bottom-[6%] left-[5%] right-[5%] flex flex-wrap items-center justify-between gap-2">
        <div className="flex -space-x-2">
          {[0, 1, 2, 3, 4].map((a) => (
            <motion.span
              key={a}
              className="h-7 w-7 rounded-full border-2 border-background bg-gradient-to-br from-steel/60 to-muted"
              animate={live ? { y: [0, -3, 0] } : undefined}
              transition={{ duration: 2.4, repeat: Infinity, delay: a * 0.2 }}
            />
          ))}
        </div>
        <Pill>Conversions API connected</Pill>
      </div>
    </Stage>
  );
}
