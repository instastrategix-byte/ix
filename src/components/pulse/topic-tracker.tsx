import Link from "next/link";
import { Hash } from "lucide-react";
import type { TopicSignal } from "@/lib/pulse/repository";
import { cn } from "@/lib/utils";

/**
 * Topics we are tracking, sized by how much verified coverage each has on the
 * desk. Explicitly not a search-volume or social "trend" metric.
 */
export function TopicTracker({ topics, className, basePath = "/digital-pulse" }: { topics: TopicSignal[]; className?: string; basePath?: string }) {
  if (!topics.length) return null;
  const max = Math.max(...topics.map((t) => t.stories + t.updates));
  return (
    <div className={cn("rounded-4xl border border-border p-5 md:p-6", className)}>
      <h2 id="trending" className="font-display text-lg font-semibold tracking-tight">Topics we&apos;re tracking</h2>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Ranked by how many of our verified stories and updates cover each topic. This is a measure of our coverage, not of search or social volume.</p>
      <ol className="mt-5 space-y-1">
        {topics.slice(0, 10).map((t, i) => {
          const total = t.stories + t.updates;
          return (
            <li key={t.slug}>
              <Link href={`${basePath}?topic=${t.slug}#explore`} className="group relative flex items-center gap-3 overflow-hidden rounded-xl px-3 py-2 text-sm transition-colors hover:bg-muted">
                <span aria-hidden className="absolute inset-y-1 left-0 rounded-xl bg-foreground/[0.06]" style={{ width: `${Math.max(12, (total / max) * 100)}%` }} />
                <span className="relative w-5 font-mono text-xs tabular-nums text-muted-foreground">{i + 1}</span>
                <Hash className="relative h-3.5 w-3.5 text-icon" aria-hidden />
                <span className="relative flex-1 font-medium">{t.label}</span>
                <span className="relative text-xs tabular-nums text-muted-foreground">
                  {t.stories > 0 && `${t.stories} ${t.stories === 1 ? "story" : "stories"}`}
                  {t.stories > 0 && t.updates > 0 && " · "}
                  {t.updates > 0 && `${t.updates} ${t.updates === 1 ? "update" : "updates"}`}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
