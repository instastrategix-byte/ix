import { cn } from "@/lib/utils";

/** Minimal branded spinner used in loading states. */
export function Loader({ className }: { className?: string }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn(
        "h-8 w-8 animate-spin rounded-full border-2 border-border border-t-foreground",
        className
      )}
    />
  );
}
