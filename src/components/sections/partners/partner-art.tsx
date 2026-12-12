"use client";

import { motion } from "framer-motion";
import { Blocks, Handshake, Layers, Network, Users } from "lucide-react";
import { C, Pill, Stage, useArt } from "@/components/sections/services/art/stage";

/*
 * Partner network (viewBox 100×80): three kinds of partner feed into one
 * delivery hub, which connects out to shared clients. Packets flow partner →
 * hub → clients while the graphic is on screen.
 */
const HUB = { x: 50, y: 42 };
const PARTNERS = [
  { label: "Referral", icon: Handshake, x: 15, y: 15 },
  { label: "Agency", icon: Network, x: 85, y: 15 },
  { label: "Technology", icon: Blocks, x: 15, y: 70 },
];
const CLIENT = { x: 85, y: 70 };

const curve = (a: { x: number; y: number }, b: { x: number; y: number }) => {
  const mx = (a.x + b.x) / 2;
  return `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
};

export function PartnerArt() {
  const { ref, live } = useArt();

  return (
    <Stage stageRef={ref} label="Illustration: referral, agency and technology partners connected to one delivery hub and shared clients">
      <svg viewBox="0 0 100 80" className="absolute inset-0 h-full w-full">
        <defs>
          {PARTNERS.map((p, i) => (
            <path key={i} id={`ptn-in-${i}`} d={curve(p, HUB)} />
          ))}
          <path id="ptn-out" d={curve(HUB, CLIENT)} />
        </defs>

        {/* Soft rings around the hub */}
        {[14, 22].map((r) => (
          <circle key={r} cx={HUB.x} cy={HUB.y} r={r} fill="none" stroke={C.border} strokeWidth="1" vectorEffect="non-scaling-stroke" strokeDasharray="2 6" className={live ? "art-spin" : undefined} />
        ))}

        {PARTNERS.map((p, i) => (
          <motion.path
            key={p.label}
            d={curve(p, HUB)}
            fill="none"
            stroke={C.steel}
            strokeOpacity="0.55"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.3 + i * 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
        <motion.path
          d={curve(HUB, CLIENT)}
          fill="none"
          stroke="hsl(var(--btn-border))"
          strokeWidth="1.8"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.9, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
        {live && (
          <path d={curve(HUB, CLIENT)} fill="none" stroke={C.fg} strokeOpacity="0.5" strokeWidth="1.2" vectorEffect="non-scaling-stroke" className="art-flow" />
        )}

        {live &&
          PARTNERS.map((_, i) => (
            <circle key={`pk-${i}`} r="0.9" fill={C.steel}>
              <animateMotion dur={`${3 + i * 0.7}s`} begin={`${i * 0.6}s`} repeatCount="indefinite">
                <mpath href={`#ptn-in-${i}`} />
              </animateMotion>
            </circle>
          ))}
        {live && (
          <circle r="1.1" fill="hsl(var(--btn-border))">
            <animateMotion dur="2.6s" repeatCount="indefinite">
              <mpath href="#ptn-out" />
            </animateMotion>
          </circle>
        )}
      </svg>

      {/* Partner nodes */}
      {PARTNERS.map((p, i) => {
        const Icon = p.icon;
        return (
          <div key={p.label} className="absolute" style={{ left: `${p.x}%`, top: `${(p.y / 80) * 100}%` }}>
            <div className="-translate-x-1/2 -translate-y-1/2">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.15 }}
                className="flex flex-col items-center gap-1.5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl icon-tile text-icon shadow-soft">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-border bg-background/90 px-2.5 py-0.5 text-[11px] font-semibold shadow-soft">{p.label}</span>
              </motion.div>
            </div>
          </div>
        );
      })}

      {/* Hub */}
      <div className="absolute" style={{ left: `${HUB.x}%`, top: `${(HUB.y / 80) * 100}%` }}>
        <div className="-translate-x-1/2 -translate-y-1/2">
          <span className="relative flex h-[4.5rem] w-[4.5rem] flex-col items-center justify-center rounded-full bg-foreground text-background shadow-glow">
            {live && (
              <motion.span
                className="absolute inset-0 rounded-full border border-btn-border"
                animate={{ scale: [1, 1.6], opacity: [0.8, 0] }}
                transition={{ duration: 2.4, repeat: Infinity }}
              />
            )}
            <Layers className="h-5 w-5" />
            <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider">Delivery</span>
          </span>
        </div>
      </div>

      {/* Shared clients */}
      <div className="absolute" style={{ left: `${CLIENT.x}%`, top: `${(CLIENT.y / 80) * 100}%` }}>
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 }}
            className="flex items-center gap-2 rounded-2xl border border-btn-border/60 bg-tint px-3 py-2 shadow-soft"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-foreground text-background">
              <Users className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-semibold">Your clients</span>
          </motion.div>
        </div>
      </div>

      {/* Floating terms chip */}
      <div className="absolute left-1/2 top-[8%] hidden sm:block">
        <div className="-translate-x-1/2">
          <motion.span className="block" animate={live ? { y: [0, -4, 0] } : undefined} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <Pill>Terms agreed in writing</Pill>
          </motion.span>
        </div>
      </div>
    </Stage>
  );
}
