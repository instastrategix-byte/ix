import { Container } from "@/components/ui/container";
import { Breadcrumbs, type Crumb } from "@/components/shared/breadcrumbs";
import { formatPulseDate } from "@/content/pulse/utils";

/** ECG-style pulse trace used in the masthead. */
export function PulseTrace({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 60" className={className} aria-hidden fill="none">
      <path
        d="M0 30 H210 L228 30 L240 8 L254 52 L266 18 L276 38 L286 30 H600"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="pulse-trace"
      />
    </svg>
  );
}

/** Digital Pulse masthead: wordmark, edition line and standfirst. */
export function PulseMasthead({
  crumbs,
  lastUpdated,
  stories,
  updates,
}: {
  crumbs: Crumb[];
  lastUpdated?: string;
  stories: number;
  updates: number;
}) {
  return (
    <header className="relative overflow-hidden pb-10 pt-32 md:pb-14 md:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-light bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)] dark:bg-grid-dark" />
      <Container className="relative">
        <Breadcrumbs items={crumbs} />
        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-foreground/80 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          <span>The Instastrategix intelligence desk</span>
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {lastUpdated && (
              <span>
                Updated <time dateTime={lastUpdated}>{formatPulseDate(lastUpdated)}</time>
              </span>
            )}
            <span>{stories} stories</span>
            <span>{updates} verified updates</span>
          </span>
        </div>

        <h1 className="relative mt-8 select-none font-display font-semibold uppercase leading-[0.82] tracking-[-0.045em] md:mt-10">
          <span className="block text-[17vw] text-gradient md:text-[11.5rem] lg:text-[13.5rem]">Digital</span>
          <span className="flex items-end gap-4 text-[17vw] md:text-[11.5rem] lg:text-[13.5rem]">
            <span className="text-gradient">Pulse</span>
            <PulseTrace className="mb-[4%] hidden h-[0.35em] flex-1 text-foreground/70 md:block" />
          </span>
        </h1>

        <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-12">
          <p className="text-balance text-xl leading-relaxed text-foreground md:col-span-7 md:text-2xl">
            What is changing in AI, search, marketing, web and commerce, and what it means for your business.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground md:col-span-5">
            Every story is dated, sourced and checked by an editor against the organisation that made the change. When a story is still moving, we say so. Nothing here is a live feed or auto-generated.
          </p>
        </div>
      </Container>
    </header>
  );
}
