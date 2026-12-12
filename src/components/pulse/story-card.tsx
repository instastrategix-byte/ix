import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PulseCard } from "@/content/pulse/types";
import { PULSE_FORMATS } from "@/content/pulse/taxonomy";
import { formatPulseDate } from "@/content/pulse/utils";
import { cn } from "@/lib/utils";
import { PulseCover } from "./pulse-cover";
import { Kicker, VerificationBadge } from "./pulse-meta";

export type StoryVariant = "lead" | "tile" | "stack" | "text" | "row" | "inverse";

function Meta({ story, className }: { story: PulseCard; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground", className)}>
      <time dateTime={story.dateModified}>{formatPulseDate(story.dateModified, "short")}</time>
      <span aria-hidden>·</span>
      <span>{story.readingTime} min read</span>
      <VerificationBadge status={story.verification} />
    </div>
  );
}

function KickerLine({ story, className }: { story: PulseCard; className?: string }) {
  return (
    <Kicker className={className}>
      {story.categoryName} <span aria-hidden>/</span> {PULSE_FORMATS[story.format]}
    </Kicker>
  );
}

/**
 * Magazine story card. Variants deliberately differ in scale and structure so
 * collections read like an edited page, not a grid of identical tiles.
 */
export function StoryCard({ story, variant = "tile", index, className, headingLevel = "h3" }: {
  story: PulseCard;
  variant?: StoryVariant;
  /** Shown by the "row" variant. */
  index?: number;
  className?: string;
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  const href = `/digital-pulse/${story.slug}`;

  if (variant === "lead") {
    return (
      <article className={cn("group relative", className)}>
        <Link href={href} className="block rounded-xl">
          <PulseCover slug={story.slug} category={story.category} priority className="aspect-[16/10] rounded-4xl transition-transform duration-700 group-hover:scale-[1.01] md:aspect-[16/9]" />
          <div className="mt-6 max-w-3xl">
            <KickerLine story={story} />
            <H className="mt-3 text-balance font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl md:text-5xl">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_2px] group-focus-visible:bg-[length:100%_2px]">
                {story.headline}
              </span>
            </H>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{story.subtitle}</p>
            <Meta story={story} className="mt-5" />
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "inverse") {
    return (
      <article className={cn("group relative overflow-hidden dark rounded-4xl bg-ink text-snow", className)}>
        <PulseCover slug={story.slug} category={story.category} decorative label={false} className="absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-transparent" aria-hidden />
        <Link href={href} className="relative flex h-full min-h-[320px] flex-col justify-end rounded-4xl p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring md:p-8">
          <KickerLine story={story} className="text-white/60" />
          <H className="mt-3 text-balance font-display text-2xl font-semibold leading-tight tracking-tight md:text-[1.75rem]">{story.headline}</H>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/70">{story.subtitle}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
            Read the story <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </article>
    );
  }

  if (variant === "stack") {
    return (
      <article className={cn("group", className)}>
        <Link href={href} className="grid grid-cols-[112px_minmax(0,1fr)] gap-4 rounded-xl sm:grid-cols-[148px_minmax(0,1fr)]">
          <PulseCover slug={story.slug} category={story.category} decorative label={false} className="aspect-[4/3] rounded-2xl" />
          <div className="min-w-0">
            <KickerLine story={story} className="text-[10px]" />
            <H className="mt-1.5 text-balance font-display text-lg font-semibold leading-snug tracking-tight group-hover:underline group-hover:decoration-foreground/30 group-hover:underline-offset-4">{story.headline}</H>
            <Meta story={story} className="mt-2" />
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "text") {
    return (
      <article className={cn("group border-t border-foreground/80 pt-5", className)}>
        <Link href={href} className="block rounded-xl">
          <KickerLine story={story} />
          <H className="mt-2 text-balance font-display text-xl font-semibold leading-snug tracking-tight group-hover:underline group-hover:decoration-foreground/30 group-hover:underline-offset-4 md:text-[1.4rem]">{story.headline}</H>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{story.subtitle}</p>
          <Meta story={story} className="mt-4" />
        </Link>
      </article>
    );
  }

  if (variant === "row") {
    return (
      <article className={cn("group border-b border-border py-5 last:border-b-0", className)}>
        <Link href={href} className="flex gap-5 rounded-xl">
          {index !== undefined && (
            <span className="font-display text-4xl font-semibold leading-none tabular-nums text-foreground/15 transition-colors group-hover:text-foreground/40" aria-hidden>
              {String(index).padStart(2, "0")}
            </span>
          )}
          <div className="min-w-0">
            <KickerLine story={story} className="text-[10px]" />
            <H className="mt-1.5 text-balance font-display text-lg font-semibold leading-snug tracking-tight group-hover:underline group-hover:decoration-foreground/30 group-hover:underline-offset-4">{story.headline}</H>
            <Meta story={story} className="mt-2" />
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className={cn("group flex flex-col", className)}>
      <Link href={href} className="flex h-full flex-col rounded-xl">
        <PulseCover slug={story.slug} category={story.category} decorative className="aspect-[16/10] rounded-3xl transition-transform duration-500 group-hover:-translate-y-1" />
        <div className="mt-5 flex flex-1 flex-col">
          <KickerLine story={story} />
          <H className="mt-2 text-balance font-display text-xl font-semibold leading-snug tracking-tight group-hover:underline group-hover:decoration-foreground/30 group-hover:underline-offset-4">{story.headline}</H>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{story.subtitle}</p>
          <Meta story={story} className="mt-auto pt-4" />
        </div>
      </Link>
    </article>
  );
}
