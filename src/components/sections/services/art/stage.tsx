"use client";

import { useRef, type ReactNode } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Theme-aware colours for SVG strokes and fills. */
export const C = {
  fg: "hsl(var(--foreground))",
  bg: "hsl(var(--background))",
  card: "hsl(var(--card))",
  muted: "hsl(var(--muted))",
  mute: "hsl(var(--muted-foreground))",
  border: "hsl(var(--border))",
  steel: "hsl(var(--steel))",
  soft: "hsl(var(--steel-soft))",
  tint: "hsl(var(--tint))",
  silver: "hsl(var(--silver))",
  icon: "hsl(var(--icon))",
};

/**
 * Motion state for a service graphic: loops only run while the graphic is on
 * screen, and never when the visitor prefers reduced motion.
 */
export function useArt() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px -10% 0px" });
  const reduce = useReducedMotion() ?? false;
  return { ref, live: inView && !reduce, reduce };
}

type StageProps = {
  children: ReactNode;
  className?: string;
  /** aspect class, e.g. "aspect-[5/4]". */
  aspect?: string;
  label: string;
  stageRef: React.RefObject<HTMLDivElement>;
};

/** Glass stage every service graphic sits in. Decorative: one label for assistive tech. */
export function Stage({ children, className, aspect = "aspect-[5/4]", label, stageRef }: StageProps) {
  return (
    <div
      ref={stageRef}
      role="img"
      aria-label={label}
      className={cn(
        "silver-frame relative w-full select-none overflow-hidden rounded-[2rem] bg-card/75 shadow-soft backdrop-blur-xl",
        aspect,
        className
      )}
    >
      <div aria-hidden className="absolute inset-0 bg-grid-light bg-[size:32px_32px] opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] dark:bg-grid-dark" />
      <div aria-hidden className="absolute -right-1/4 -top-1/3 h-2/3 w-2/3 rounded-full bg-steel/15 blur-3xl" />
      <div aria-hidden className="relative h-full w-full">{children}</div>
    </div>
  );
}

/** Small glass card used inside graphics. */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-border/80 bg-background/85 shadow-soft backdrop-blur", className)}>
      {children}
    </div>
  );
}

/** Placeholder text line. */
export function Line({ w, className }: { w: string; className?: string }) {
  return <span className={cn("block h-1.5 rounded-full bg-muted-foreground/20", className)} style={{ width: w }} />;
}

export function Pill({ children, className, active }: { children: ReactNode; className?: string; active?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium leading-none",
        active ? "bg-foreground text-background" : "border border-border bg-background/90 text-foreground",
        className
      )}
    >
      {children}
    </span>
  );
}
