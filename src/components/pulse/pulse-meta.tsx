import { BadgeCheck, Activity } from "lucide-react";
import type { VerificationStatus } from "@/content/pulse/types";
import { cn } from "@/lib/utils";

const LABELS: Record<VerificationStatus, { label: string; title: string }> = {
  verified: { label: "Verified", title: "Every factual claim was checked against the cited sources, including a primary source." },
  developing: { label: "Developing", title: "Verified as of the check date, but the story is still moving. See the verification note." },
};

/** Editor verification status chip. */
export function VerificationBadge({ status, className }: { status: VerificationStatus; className?: string }) {
  const Icon = status === "verified" ? BadgeCheck : Activity;
  return (
    <span
      title={LABELS[status].title}
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium",
        status === "verified" ? "border-foreground/20 text-foreground/80" : "border-dashed border-foreground/30 text-muted-foreground",
        className
      )}
    >
      <Icon className="h-3 w-3" aria-hidden />
      {LABELS[status].label}
    </span>
  );
}

/** Small uppercase kicker used above headlines. */
export function Kicker({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground", className)}>{children}</span>;
}
