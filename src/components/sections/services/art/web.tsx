"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Line, Panel, Stage, useArt } from "./stage";

const CODE = [
  ["w-10 bg-steel/60", "w-16 bg-muted-foreground/30"],
  ["ml-3 w-14 bg-muted-foreground/30", "w-8 bg-steel/50"],
  ["ml-6 w-20 bg-muted-foreground/25"],
  ["ml-6 w-12 bg-steel/50", "w-10 bg-muted-foreground/25"],
  ["ml-3 w-8 bg-muted-foreground/30"],
  ["w-6 bg-steel/60"],
];

/** A page assembling in a browser and a phone at the same time, with code and vitals alongside. */
export default function WebArt() {
  const { ref, live } = useArt();
  const [n, setN] = useState(5);

  useEffect(() => {
    if (!live) return;
    setN(0);
    const id = window.setInterval(() => setN((v) => (v >= 7 ? 0 : v + 1)), 650);
    return () => window.clearInterval(id);
  }, [live]);

  const show = (i: number) => ({
    initial: false as const,
    animate: { opacity: n > i ? 1 : 0, y: n > i ? 0 : 8 },
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <Stage stageRef={ref} aspect="aspect-[16/10]" label="Illustration: a website assembling in a desktop browser and on a phone">
      {/* Browser */}
      <div className="absolute left-[16%] right-[16%] top-[10%] bottom-[12%] overflow-hidden rounded-2xl border border-border bg-background shadow-soft">
        <div className="flex items-center gap-2 border-b border-border px-3 py-2">
          <span className="flex gap-1">
            {[0, 1, 2].map((d) => (
              <span key={d} className="h-2 w-2 rounded-full bg-muted-foreground/30" />
            ))}
          </span>
          <span className="ml-2 flex flex-1 items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-[10px] text-muted-foreground">
            <Lock className="h-2.5 w-2.5" /> yourbrand.com
          </span>
        </div>
        <div className="space-y-2.5 p-3">
          <motion.div {...show(0)} className="flex items-center justify-between">
            <span className="h-2.5 w-14 rounded-full bg-foreground/80" />
            <span className="flex gap-2">
              {[0, 1, 2].map((d) => (
                <Line key={d} w="28px" />
              ))}
            </span>
          </motion.div>
          <motion.div {...show(1)} className="grid grid-cols-[1.2fr_1fr] items-center gap-3 rounded-xl bg-muted/60 p-3">
            <div>
              <span className="block h-3 w-[85%] rounded-full bg-foreground/80" />
              <span className="mt-1.5 block h-3 w-[60%] rounded-full bg-foreground/80" />
              <Line w="75%" className="mt-2.5" />
              <span className="mt-3 block h-4 w-16 rounded-full bg-foreground" />
            </div>
            <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-steel/50 to-tint" />
          </motion.div>
          <div className="grid grid-cols-3 gap-2">
            {[2, 3, 4].map((i) => (
              <motion.div key={i} {...show(i)} className="rounded-lg border border-border p-2">
                <span className="block h-4 w-4 rounded bg-tint" />
                <Line w="80%" className="mt-2" />
                <Line w="55%" className="mt-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Phone */}
      <motion.div
        className="absolute bottom-[6%] right-[5%] w-[18%] min-w-[78px]"
        animate={live ? { y: [0, -6, 0] } : undefined}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="overflow-hidden rounded-[1.1rem] border-[3px] border-foreground/90 bg-background p-1.5 shadow-glow">
          <span className="mx-auto mb-1.5 block h-1 w-6 rounded-full bg-foreground/80" />
          <motion.div {...show(1)} className="rounded-md bg-muted/70 p-1.5">
            <span className="block h-1.5 w-[80%] rounded-full bg-foreground/80" />
            <span className="mt-1 block aspect-[4/3] rounded bg-gradient-to-br from-steel/50 to-tint" />
          </motion.div>
          {[2, 3].map((i) => (
            <motion.div key={i} {...show(i)} className="mt-1 rounded-md border border-border p-1.5">
              <Line w="70%" />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Code */}
      <motion.div
        className="absolute left-[4%] top-[34%] w-[24%] min-w-[100px]"
        animate={live ? { y: [0, 6, 0] } : undefined}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Panel className="space-y-1.5 p-2.5">
          {CODE.map((row, r) => (
            <div key={r} className="flex gap-1.5">
              {row.map((c, k) => (
                <span key={k} className={cn("block h-1.5 rounded-full", c)} />
              ))}
            </div>
          ))}
        </Panel>
      </motion.div>

      {/* Vitals */}
      <div className="absolute right-[4%] top-[6%]">
        <Panel className="flex items-center gap-2 px-2.5 py-1.5">
          {["LCP", "INP", "CLS"].map((v, i) => (
            <span key={v} className="flex items-center gap-1 text-[10px] font-semibold">
              <motion.span
                initial={false}
                animate={{ scale: n > 4 + i * 0 ? 1 : 0.6, opacity: n > 4 ? 1 : 0.4 }}
                className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-foreground text-background"
              >
                <Check className="h-2.5 w-2.5" />
              </motion.span>
              {v}
            </span>
          ))}
        </Panel>
      </div>
    </Stage>
  );
}
