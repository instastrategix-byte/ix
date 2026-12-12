"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Service H1: words fade and rise in sequence. No clipping masks, so
 * descenders are never cut at tight line heights. Text stays in the DOM for
 * SEO and screen readers.
 */
export function HeroTitle({ text, className }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <h1 className={cn("text-balance font-display text-[2rem] font-semibold leading-[1.12] tracking-tight sm:text-[2.25rem]", className)}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <motion.span
            className={cn("inline-block", i >= words.length - 3 && "text-gradient")}
            initial={reduce ? false : { opacity: 0, y: "0.35em", filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, delay: 0.1 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </h1>
  );
}
