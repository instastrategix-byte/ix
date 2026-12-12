import Link from "next/link";
import { ArrowUpRight, BadgeCheck, ExternalLink } from "lucide-react";
import type { PulseUpdate } from "@/content/pulse/types";
import { categoryBySlug } from "@/content/pulse/taxonomy";
import { formatPulseDate } from "@/content/pulse/utils";
import { cn } from "@/lib/utils";

/**
 * "Latest verified updates" wire. Only manually verified, primary-sourced
 * announcements appear here; it is a curated list, not a live feed, and the
 * header says so.
 */
export function UpdatesWire({ updates, limit = 8, className }: { updates: PulseUpdate[]; limit?: number; className?: string }) {
  const items = updates.slice(0, limit);
  if (!items.length) return null;
  const lastChecked = updates.map((u) => u.verifiedOn).sort().pop()!;

  return (
    <div className={cn("rounded-4xl border border-border bg-card/60", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 md:px-6">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground/40 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-foreground" />
          </span>
          <h2 id="latest-updates" className="font-display text-lg font-semibold tracking-tight">Latest verified updates</h2>
        </div>
        <p className="text-xs text-muted-foreground">
          Curated by our editors, last checked <time dateTime={lastChecked}>{formatPulseDate(lastChecked)}</time>. Not a live feed.
        </p>
      </div>
      <ol className="divide-y divide-border">
        {items.map((u) => (
          <li key={u.id} className="grid gap-3 px-5 py-5 md:grid-cols-[132px_minmax(0,1fr)] md:px-6">
            <div className="flex items-center gap-3 md:block">
              <time dateTime={u.date} className="font-mono text-xs uppercase tracking-wider text-foreground">{formatPulseDate(u.date, "short")}</time>
              <p className="text-xs text-muted-foreground md:mt-1">{u.organisation}</p>
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{categoryBySlug.get(u.category)?.name}</p>
              <h3 className="mt-1 font-semibold leading-snug">{u.headline}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{u.summary}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                <a href={u.source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium underline decoration-foreground/20 underline-offset-4 hover:decoration-foreground">
                  Source: {u.source.publisher} <ExternalLink className="h-3 w-3" aria-hidden />
                </a>
                <span className="inline-flex items-center gap-1 text-muted-foreground" title={`Source confirmed by an editor on ${formatPulseDate(u.verifiedOn)}`}>
                  <BadgeCheck className="h-3.5 w-3.5" aria-hidden /> Verified {formatPulseDate(u.verifiedOn, "short")}
                </span>
                {u.articleSlug && (
                  <Link href={`/digital-pulse/${u.articleSlug}`} className="inline-flex items-center gap-1 font-medium hover:underline">
                    Our analysis <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
