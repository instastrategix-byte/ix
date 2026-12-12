"use client";

import { motion } from "framer-motion";
import { Heart, MessageCircle, Repeat2, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";
import { Line, Panel, Stage, useArt } from "./stage";

const POSTS = [
  { tone: "from-steel/50 to-tint", tall: true },
  { tone: "from-foreground/70 to-steel/40", tall: false },
  { tone: "from-tint to-steel/40", tall: true },
  { tone: "from-muted to-steel/30", tall: false },
];
const PLANNED = [1, 3, 4, 8, 10, 12, 15, 17, 19, 22, 24, 26];
const FLOAT = [Heart, MessageCircle, Heart, Repeat2, Heart];

function Post({ tone, tall }: { tone: string; tall: boolean }) {
  return (
    <div className="rounded-2xl border border-border bg-background p-2">
      <div className="flex items-center gap-1.5 pb-1.5">
        <span className="h-4 w-4 rounded-full bg-muted" />
        <Line w="35%" />
      </div>
      <div className={cn("rounded-xl bg-gradient-to-br", tone, tall ? "aspect-[4/5]" : "aspect-video")} />
      <div className="flex gap-2 pt-1.5 text-icon">
        <Heart className="h-3 w-3" />
        <MessageCircle className="h-3 w-3" />
      </div>
    </div>
  );
}

/** A phone feed scrolling on a loop, reactions rising, and a content calendar filling up. */
export default function SocialArt() {
  const { ref, live } = useArt();

  return (
    <Stage stageRef={ref} label="Illustration: a social feed scrolling, reactions rising and a content calendar filling up">
      <div className="absolute left-[6%] top-1/2 hidden w-[36%] -translate-y-1/2 sm:block">
        <Panel className="p-3">
          <p className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
            <CalendarDays className="h-3.5 w-3.5 text-icon" /> This month
          </p>
          <div className="mt-2.5 grid grid-cols-7 gap-1">
            {Array.from({ length: 28 }).map((_, d) => {
              const on = PLANNED.includes(d);
              return (
                <motion.span
                  key={d}
                  className={cn("aspect-square rounded-[5px]", on ? "bg-steel/80" : "bg-muted")}
                  initial={on ? { scale: 0 } : false}
                  whileInView={on ? { scale: 1 } : undefined}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + PLANNED.indexOf(d) * 0.08, type: "spring", stiffness: 300, damping: 18 }}
                />
              );
            })}
          </div>
          <div className="mt-3 flex gap-1.5">
            {["Reels", "Carousel", "Story"].map((f) => (
              <span key={f} className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium">
                {f}
              </span>
            ))}
          </div>
        </Panel>
      </div>

      <div className="absolute bottom-[-6%] right-[14%] top-[8%] w-[34%] min-w-[150px] sm:right-[10%]">
        <div className="relative h-full overflow-hidden rounded-[2rem] border-4 border-foreground/90 bg-muted shadow-glow">
          <span className="absolute left-1/2 top-1.5 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-foreground/90" />
          <div className={cn("space-y-2 p-2 pt-5", live && "animate-[feed-scroll_14s_linear_infinite]")}>
            {[...POSTS, ...POSTS].map((p, i) => (
              <Post key={i} {...p} />
            ))}
          </div>
        </div>
        {live &&
          FLOAT.map((Icon, i) => (
            <motion.span
              key={i}
              className="absolute -right-5 bottom-[20%] flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background shadow-soft"
              initial={{ y: 0, opacity: 0, x: 0 }}
              animate={{ y: [-10, -170], opacity: [0, 1, 0], x: [0, i % 2 ? 14 : -10, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.65, ease: "easeOut" }}
            >
              <Icon className={cn("h-3.5 w-3.5", Icon === Heart ? "fill-steel text-steel" : "text-icon")} />
            </motion.span>
          ))}
      </div>
    </Stage>
  );
}
