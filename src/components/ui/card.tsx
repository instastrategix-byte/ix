import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "glass-card p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow",
        className
      )}
    >
      {children}
    </div>
  );
}
