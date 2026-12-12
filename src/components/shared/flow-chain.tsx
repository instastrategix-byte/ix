"use client";

import { ArrowRight, ArrowDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { StaggerGroup, staggerItem } from "@/components/shared/reveal";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type FlowChainItem = {
  label: string;
  icon?: LucideIcon;
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-3 text-sm md:text-base",
} as const;

/**
 * Renders a sequence of steps as connected chip nodes instead of a static
 * label — the site's answer to "show the flow, not the feature name."
 */
export function FlowChain({
  items,
  orientation = "horizontal",
  size = "md",
  className,
}: {
  items: FlowChainItem[];
  orientation?: "horizontal" | "vertical";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const Connector = orientation === "vertical" ? ArrowDown : ArrowRight;

  return (
    <StaggerGroup
      className={cn(
        "flex items-stretch gap-2",
        orientation === "vertical" ? "flex-col" : "flex-wrap items-center",
        className
      )}
      stagger={0.08}
    >
      {items.map((item, i) => (
        <motion.div
          key={`${item.label}-${i}`}
          variants={staggerItem}
          className={cn(
            "flex items-center gap-2",
            orientation === "vertical" && "flex-col"
          )}
        >
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 font-medium text-foreground backdrop-blur",
              sizes[size]
            )}
          >
            {item.icon && <item.icon className="h-4 w-4 shrink-0 text-muted-foreground" />}
            {item.label}
          </span>
          {i < items.length - 1 && (
            <Connector className="h-4 w-4 shrink-0 text-muted-foreground/50" aria-hidden />
          )}
        </motion.div>
      ))}
    </StaggerGroup>
  );
}
