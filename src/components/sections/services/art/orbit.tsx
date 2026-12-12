"use client";

import { motion } from "framer-motion";
import { services } from "@/data/services";
import { C, Stage, useArt } from "./stage";

/** Fallback graphic: the service icon at the centre with its focus areas in orbit. */
export default function OrbitArt({ slug }: { slug: string }) {
  const { ref, live } = useArt();
  const service = services.find((s) => s.slug === slug);
  if (!service) return null;
  const Icon = service.icon;
  const n = service.features.length;

  return (
    <Stage stageRef={ref} label={`Illustration: ${service.title} and its core focus areas`}>
      <svg viewBox="0 0 100 80" className="absolute inset-0 h-full w-full">
        {[16, 26, 36].map((r, i) => (
          <circle
            key={r}
            cx="50"
            cy="40"
            r={r}
            fill="none"
            stroke={i === 1 ? C.steel : C.border}
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
            strokeDasharray={i === 1 ? "4 8" : undefined}
            className={i === 1 && live ? "art-spin" : undefined}
          />
        ))}
      </svg>
      {service.features.map((f, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 4;
        return (
          <div key={f} className="absolute" style={{ left: `${50 + Math.cos(a) * 30}%`, top: `${50 + Math.sin(a) * 36}%` }}>
            <div className="-translate-x-1/2 -translate-y-1/2">
              <motion.span
                className="block whitespace-nowrap rounded-full border border-border bg-background/90 px-3 py-1.5 text-[11px] font-medium shadow-soft"
                animate={live ? { y: [0, i % 2 ? 6 : -6, 0] } : undefined}
                transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
              >
                {f}
              </motion.span>
            </div>
          </div>
        );
      })}
      <div className="absolute left-1/2 top-1/2">
        <span className="relative flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl icon-tile shadow-glow">
          {live && (
            <motion.span
              className="absolute inset-0 rounded-3xl border border-steel"
              animate={{ scale: [1, 1.5], opacity: [0.7, 0] }}
              transition={{ duration: 2.4, repeat: Infinity }}
            />
          )}
          <Icon className="h-8 w-8 text-icon" />
        </span>
      </div>
    </Stage>
  );
}
