"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Navigation, Star, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { C, Line, Panel, Pill, Stage, useArt } from "./stage";

const PINS = [
  { x: 22, y: 30 },
  { x: 70, y: 22 },
  { x: 82, y: 54 },
  { x: 38, y: 62 },
];
const YOU = { x: 56, y: 42 };

/** Map with pins dropping, your location pulsing, and a local results card. */
export default function LocalArt() {
  const { ref, live } = useArt();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => setActive((v) => (v + 1) % 3), 2200);
    return () => window.clearInterval(id);
  }, [live]);

  return (
    <Stage stageRef={ref} label="Illustration: a local map with your business pinned and highlighted in local results">
      <svg viewBox="0 0 100 80" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        {/* blocks */}
        {[
          [4, 6, 18, 14], [28, 4, 20, 12], [56, 6, 14, 10], [76, 4, 20, 14],
          [6, 40, 14, 16], [26, 46, 18, 10], [64, 60, 16, 14], [84, 66, 12, 10],
        ].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx="1.5" fill={C.muted} opacity="0.9" />
        ))}
        <rect x="46" y="58" width="14" height="18" rx="3" fill={C.tint} />
        {/* roads */}
        <path d="M0 26 L100 20" stroke={C.border} strokeWidth="3.5" />
        <path d="M0 58 C 30 52, 60 66, 100 56" stroke={C.border} strokeWidth="3" fill="none" />
        <path d="M24 0 L34 80" stroke={C.border} strokeWidth="3" />
        <path d="M62 0 C 58 30, 70 50, 66 80" stroke={C.border} strokeWidth="2.5" fill="none" />
        <path d="M0 26 L100 20" stroke={C.bg} strokeWidth="0.4" strokeDasharray="2 2" />
        {/* service radius */}
        <motion.circle
          cx={YOU.x}
          cy={YOU.y}
          r="18"
          fill={C.steel}
          fillOpacity="0.08"
          stroke={C.steel}
          strokeOpacity="0.5"
          strokeWidth="0.4"
          strokeDasharray="1.5 1.5"
          animate={live ? { r: [16, 20, 16] } : undefined}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>

      {PINS.map((p, i) => (
        <div key={i} className="absolute" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
          <motion.div
            className="-ml-2.5 -mt-5"
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 + i * 0.18, type: "spring", stiffness: 300, damping: 18 }}
          >
            <MapPin className="h-5 w-5 fill-background text-muted-foreground" />
          </motion.div>
        </div>
      ))}

      <div className="absolute" style={{ left: `${YOU.x}%`, top: `${YOU.y}%` }}>
        {live && (
          <motion.span
            className="absolute -left-6 -top-6 h-12 w-12 rounded-full border border-steel"
            animate={{ scale: [0.4, 1.6], opacity: [0.8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        <motion.div
          className="-ml-4 -mt-9"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1, type: "spring", stiffness: 260, damping: 14 }}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full rounded-bl-none bg-foreground text-background shadow-glow [transform:rotate(-45deg)]">
            <MapPin className="h-4 w-4 [transform:rotate(45deg)]" />
          </span>
        </motion.div>
      </div>

      <div className="absolute right-[5%] top-[6%]">
        <Pill>
          <Search className="h-3 w-3 text-icon" /> near me
        </Pill>
      </div>

      <div className="absolute bottom-[5%] left-[5%] w-[58%] min-w-[220px]">
        <Panel className="p-2.5">
          {["Your business", "Nearby competitor", "Another listing"].map((name, i) => (
            <div
              key={name}
              className={cn(
                "flex items-center gap-2.5 rounded-xl px-2.5 py-2 transition-colors duration-500",
                active === i && i === 0 ? "bg-tint" : ""
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                  i === 0 ? "bg-foreground text-background" : "bg-muted text-icon"
                )}
              >
                <MapPin className="h-3.5 w-3.5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className={cn("block truncate text-xs", i === 0 ? "font-semibold" : "text-muted-foreground")}>{name}</span>
                <span className="mt-0.5 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className={cn("h-2.5 w-2.5", i === 0 ? "fill-steel text-steel" : "fill-muted-foreground/30 text-transparent")} />
                  ))}
                </span>
              </span>
              <AnimatePresence>
                {i === 0 && (
                  <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="shrink-0">
                    <Pill active>
                      <Navigation className="h-3 w-3" /> Directions
                    </Pill>
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          ))}
          <div className="px-2.5 pb-1 pt-1.5">
            <Line w="40%" />
          </div>
        </Panel>
      </div>
    </Stage>
  );
}
