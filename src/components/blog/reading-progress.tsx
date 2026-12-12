"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import type { RefObject } from "react";

/** Thin bar at the top of the viewport tracking progress through the article. */
export function ReadingProgress({ target }: { target?: RefObject<HTMLElement> }) {
  const { scrollYProgress } = useScroll(target ? { target, offset: ["start start", "end end"] } : undefined);
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-foreground"
      style={{ scaleX }}
    />
  );
}
