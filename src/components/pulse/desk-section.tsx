import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PulseCard } from "@/content/pulse/types";
import { Reveal } from "@/components/shared/reveal";
import { StoryCard } from "./story-card";

export type DeskLayout = "bento" | "feature-list" | "columns" | "split" | "stack";

/**
 * A desk on the front page. Each desk uses a different composition so the
 * page reads like an edited magazine rather than a repeated card grid.
 */
export function DeskSection({
  id,
  kicker,
  title,
  description,
  stories,
  layout,
  links,
}: {
  id: string;
  kicker: string;
  title: string;
  description: string;
  stories: PulseCard[];
  layout: DeskLayout;
  links: { label: string; href: string }[];
}) {
  if (!stories.length) return null;
  const [first, ...rest] = stories;

  return (
    <section aria-labelledby={`desk-${id}`} className="border-t border-border py-16 md:py-24">
      <Reveal>
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{kicker}</p>
            <h2 id={`desk-${id}`} className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="group inline-flex items-center gap-1.5 text-sm font-medium">
                  {l.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.05} className="mt-10 md:mt-14">
        {layout === "bento" && (
          <div className="grid gap-6 md:grid-cols-12">
            <StoryCard story={first} variant="inverse" className="md:col-span-7 md:row-span-2 md:min-h-[520px]" />
            {rest.slice(0, 2).map((s) => (
              <div key={s.slug} className="rounded-4xl border border-border p-6 md:col-span-5">
                <StoryCard story={s} variant="text" className="border-t-0 pt-0" />
              </div>
            ))}
            {rest.slice(2, 5).map((s) => (
              <StoryCard key={s.slug} story={s} variant="stack" className="md:col-span-4" />
            ))}
          </div>
        )}

        {layout === "feature-list" && (
          <div className="grid gap-10 lg:grid-cols-12">
            <StoryCard story={first} variant="tile" className="lg:col-span-7" />
            <div className="lg:col-span-5">
              {rest.slice(0, 5).map((s, i) => (
                <StoryCard key={s.slug} story={s} variant="row" index={i + 1} />
              ))}
            </div>
          </div>
        )}

        {layout === "columns" && (
          <div className="grid gap-10 md:grid-cols-3">
            {stories.slice(0, 6).map((s) => (
              <StoryCard key={s.slug} story={s} variant="text" />
            ))}
          </div>
        )}

        {layout === "split" && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
            {stories.slice(0, 2).map((s) => (
              <StoryCard key={s.slug} story={s} variant="tile" className="lg:col-span-4" />
            ))}
            {stories[2] && <StoryCard story={stories[2]} variant="inverse" className="md:col-span-2 lg:col-span-4" />}
            {stories.slice(3, 6).map((s) => (
              <StoryCard key={s.slug} story={s} variant="stack" className="lg:col-span-4" />
            ))}
          </div>
        )}

        {layout === "stack" && (
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-5">
              {rest.slice(0, 4).map((s) => (
                <StoryCard key={s.slug} story={s} variant="stack" />
              ))}
            </div>
            <StoryCard story={first} variant="tile" className="lg:order-first lg:col-span-7" />
          </div>
        )}
      </Reveal>
    </section>
  );
}
