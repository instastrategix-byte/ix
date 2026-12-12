import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-steel/25 bg-tint/70 px-4 py-1.5 text-xs font-medium tracking-wide text-steel-strong backdrop-blur",
        className
      )}
    >
      {children}
    </span>
  );
}
