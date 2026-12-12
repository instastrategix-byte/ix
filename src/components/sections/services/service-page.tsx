import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, CircleSlash, Minus } from "lucide-react";
import type { Service } from "@/types";
import type { ServiceDetail } from "@/content/services/types";
import { cn } from "@/lib/utils";
import { relatedServiceCards } from "@/lib/services";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { FAQ } from "@/components/shared/faq";
import { CTA } from "@/components/sections/cta";
import { getServiceDesign, type ServiceDesign } from "@/data/service-design";
import { getServiceMedia } from "@/data/service-media";
import { ServiceArt } from "./art";
import { Showcase } from "./showcase";
import { HeroTitle } from "./hero-title";

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "in-practice", label: "In practice" },
  { id: "fit", label: "Who it's for" },
  { id: "included", label: "What's included" },
  { id: "process", label: "Process" },
  { id: "measurement", label: "Measurement" },
  { id: "faq", label: "FAQ" },
];

/** Anchor targets clear the fixed navbar and the sticky section nav. */
const ANCHOR = "scroll-mt-40 py-16 md:py-24";

export function ServicePage({ service, detail }: { service: Service; detail: ServiceDetail }) {
  const related = relatedServiceCards(detail);
  const design = getServiceDesign(detail.slug);
  const media = getServiceMedia(detail.slug);

  return (
    <>
      <ServiceHero service={service} detail={detail} design={design} />

      {/* ---------- Section nav ---------- */}
      <nav aria-label="On this page" className="sticky top-[5.25rem] z-30 border-y border-border bg-background/85 backdrop-blur">
        <Container>
          <ul className="-mx-2 flex gap-1 overflow-x-auto py-2.5 text-sm" style={{ scrollbarWidth: "none" }}>
            {NAV.map((item) => (
              <li key={item.id} className="shrink-0">
                <a href={`#${item.id}`} className="block rounded-full px-3.5 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {/* ---------- Overview ---------- */}
      <Section id="overview" className={ANCHOR}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div>
            <SectionHeading size="compact" eyebrow="Overview" title="The problem we solve" />
            <div className="mt-6 max-w-2xl space-y-4 text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base">
              {detail.overview.map((p, i) => (
                <p key={i} className={cn(i === 0 && "text-foreground")}>
                  {p}
                </p>
              ))}
            </div>
          </div>
          <Reveal>
            <div className="glass-card h-full p-6 md:p-7">
              <h3 className="text-lg font-semibold">You probably need this if…</h3>
              <ul className="mt-6 space-y-4">
                {detail.signals.map((s) => (
                  <li key={s} className="flex gap-3 text-sm leading-relaxed">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---------- Image showcase ---------- */}
      {media && (
        <Section id="in-practice" className={cn(ANCHOR, "overflow-hidden")}>
          {design.gallery !== "stack" && (
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <SectionHeading size="compact" eyebrow="In practice" title={design.showcase} />
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{service.description}</p>
            </div>
          )}
          <Showcase
            slots={media}
            variant={design.gallery}
            aside={
              design.gallery === "stack" ? (
                <>
                  <SectionHeading size="compact" eyebrow="In practice" title={design.showcase} description={service.description} />
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm font-medium">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-tint text-steel-strong">
                          <Check className="h-3.5 w-3.5" aria-hidden />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </>
              ) : design.gallery === "editorial" ? (
                <>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{design.kicker}</p>
                  <p className="mt-2 font-display text-xl font-semibold leading-snug">{service.tagline}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{service.features.join(" · ")}</p>
                </>
              ) : undefined
            }
          />
        </Section>
      )}

      {/* ---------- Fit ---------- */}
      <Section id="fit" className={cn(ANCHOR, "bg-muted/30")}>
        <SectionHeading size="compact" eyebrow="Who it's for" title="Built for teams like yours, and honest about who it isn't for" />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {detail.audience.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05}>
              <div className="glass-card h-full p-6">
                <span className="font-display text-sm font-semibold text-muted-foreground">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.description}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={detail.audience.length * 0.05} className={cn(detail.audience.length === 4 && "md:col-span-2 lg:col-span-2")}>
            <div className="relative h-full overflow-hidden rounded-4xl bg-foreground p-6 text-background">
              <div aria-hidden className="absolute inset-0 bg-grid-dark bg-[size:28px_28px] opacity-20" />
              <div className="relative">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background/10">
                  <CircleSlash className="h-4 w-4" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-semibold">Probably not a fit if…</h3>
                <ul className="mt-4 space-y-3">
                  {detail.notFor.map((n) => (
                    <li key={n} className="flex gap-3 text-sm leading-relaxed text-background/75">
                      <Minus className="mt-1 h-3.5 w-3.5 shrink-0" aria-hidden />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---------- Deliverables ---------- */}
      <Section id="included" className={ANCHOR}>
        <SectionHeading size="compact" eyebrow="What's included" title={`What you get with ${service.title}`} description="Every engagement is scoped to your goals, but these are the building blocks." />
        <Deliverables items={detail.deliverables} variant={design.deliverables} />
      </Section>

      {/* ---------- Process ---------- */}
      <Section id="process" className={cn(ANCHOR, "bg-muted/30")}>
        <Process steps={detail.process} variant={design.process} />
      </Section>

      {/* ---------- Measurement ---------- */}
      <Section id="measurement" className={ANCHOR}>
        <SectionHeading size="compact" eyebrow="Measurement" title="What we measure and report on" />
        <div className="mt-10 grid gap-px overflow-hidden rounded-4xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {detail.metrics.map((m, i) => (
            <div key={m.name} className="bg-background p-6">
              <span className="font-display text-2xl font-semibold text-muted-foreground/30">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-semibold">{m.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{m.why}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          We report each of these against your own baseline. We don&apos;t publish &ldquo;average results&rdquo;, because outcomes depend on your
          market, starting point and budget, and a number from someone else&apos;s business tells you very little about yours.
        </p>
      </Section>

      {/* ---------- Stack ---------- */}
      <section aria-labelledby="stack-heading" className="border-y border-border py-10">
        <Container>
          <h2 id="stack-heading" className="text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Platforms and tools we work with
          </h2>
          <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-x-8 gap-y-3">
            {detail.stack.map((t) => (
              <li key={t} className="font-display text-base font-semibold text-muted-foreground/80">
                {t}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- FAQ ---------- */}
      <Section id="faq" className={cn(ANCHOR, "bg-muted/30")}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
          <SectionHeading size="compact" eyebrow="FAQ" title={`${service.title} questions, answered`} />
          <FAQ items={detail.faqs} />
        </div>
      </Section>

      {/* ---------- Related services ---------- */}
      <Section className="py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold">Works well with</h2>
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" aria-hidden /> All services
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {related.map((r) => {
            const RIcon = r.icon;
            return (
              <li key={r.slug}>
                <Link href={`/services/${r.slug}`} className="group glass-card flex h-full flex-col p-6 transition-[border-color,box-shadow] duration-300 hover:border-steel/50 hover:shadow-glow">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl icon-tile text-icon">
                    <RIcon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="mt-5 flex items-center gap-1.5 font-semibold">
                    {r.title}
                    <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                  </span>
                  <span className="mt-1 text-sm text-muted-foreground">{r.description}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <CTA
        title={`Ready to talk about ${service.title}?`}
        primaryHref={`/contact?service=${service.slug}#form`}
        description="Tell us where you are and what you need. We'll reply within one business day with honest next steps, even if that means we're not the right fit."
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function ServiceHero({ service, detail, design }: { service: Service; detail: ServiceDetail; design: ServiceDesign }) {
  const Icon = service.icon;
  const crumbs = [{ label: "Services", href: "/services" }, { label: service.title, href: `/services/${service.slug}` }];

  const badge = (
    <Reveal>
      <div className="flex flex-wrap items-center gap-3">
        <Badge>
          <Icon className="h-3.5 w-3.5" aria-hidden /> {service.title}
        </Badge>
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{design.kicker}</span>
      </div>
    </Reveal>
  );
  const standfirst = (
    <Reveal delay={0.25}>
      <p className={cn("mt-5 text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base", design.hero === "stacked" ? "mx-auto max-w-2xl" : "max-w-xl")}>
        {detail.standfirst}
      </p>
    </Reveal>
  );
  const ctas = (
    <Reveal delay={0.35}>
      <div className={cn("mt-8 flex flex-wrap items-center gap-4", design.hero === "stacked" && "justify-center")}>
        <Button href={`/contact?service=${service.slug}#form`} size="lg">
          Start a conversation <ArrowUpRight className="h-4 w-4" />
        </Button>
        <Button href="#included" variant="outline" size="lg">
          What&apos;s included
        </Button>
      </div>
    </Reveal>
  );
  const art = (
    <Reveal delay={0.2} direction="none">
      <div className="relative">
        <div aria-hidden className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-steel/20 via-transparent to-silver/20 blur-2xl" />
        <ServiceArt art={design.art} slug={service.slug} />
      </div>
    </Reveal>
  );

  let body: React.ReactNode;
  if (design.hero === "stacked") {
    body = (
      <div className="text-center">
        <div className="flex justify-center">{badge}</div>
        <HeroTitle text={detail.headline} className="mx-auto mt-5 max-w-3xl lg:text-[3rem]" />
        {standfirst}
        {ctas}
        <div className="mx-auto mt-12 max-w-4xl text-left">{art}</div>
      </div>
    );
  } else if (design.hero === "editorial") {
    body = (
      <>
        {badge}
        <HeroTitle text={detail.headline} className="mt-5 max-w-4xl lg:text-[3.25rem]" />
        <div className="mt-8 grid gap-10 border-t border-border pt-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start">
          <div>
            {standfirst}
            {ctas}
          </div>
          {art}
        </div>
      </>
    );
  } else {
    const reverse = design.hero === "split-reverse";
    body = (
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className={cn(reverse && "lg:order-2")}>
          {badge}
          <HeroTitle text={detail.headline} className="mt-5 max-w-xl lg:text-[2.75rem]" />
          {standfirst}
          {ctas}
        </div>
        <div className={cn(reverse && "lg:order-1")}>{art}</div>
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden pb-12 pt-32 md:pb-16 md:pt-40">
      <GradientBackdrop />
      {design.hero === "editorial" && (
        <span
          aria-hidden
          className="numeral-outline pointer-events-none absolute -right-6 bottom-6 -z-10 hidden select-none md:block whitespace-nowrap font-display text-[7rem] font-semibold leading-none tracking-tighter opacity-30 md:text-[12rem]"
        >
          {design.kicker}
        </span>
      )}
      <Container>
        <Breadcrumbs items={crumbs} />
        {body}
        <Reveal delay={0.45}>
          <aside aria-label="At a glance" className="glass-card mt-10 grid gap-6 p-6 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-10 md:p-7">
            <dl className="flex flex-wrap gap-x-8 gap-y-3">
              {detail.engagements.map((e) => (
                <div key={e.name}>
                  <dt className="text-sm font-semibold">{e.name}</dt>
                  <dd className="text-xs text-muted-foreground">{e.timeline}</dd>
                </div>
              ))}
            </dl>
            <ul className="flex flex-wrap gap-2 md:justify-end" aria-label="Core focus">
              {service.features.map((f) => (
                <li key={f} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-medium">
                  <Check className="h-3 w-3 text-steel-strong" aria-hidden /> {f}
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* What's included                                                     */
/* ------------------------------------------------------------------ */

function Deliverables({ items, variant }: { items: ServiceDetail["deliverables"]; variant: ServiceDesign["deliverables"] }) {
  if (variant === "index") {
    return (
      <ol className="mt-10 border-t border-border">
        {items.map((d, i) => (
          <li key={d.title} className="group border-b border-border">
            <Reveal>
              <div className="grid gap-5 py-7 md:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1.1fr)] md:gap-8">
                <span className="numeral-outline font-display text-5xl font-semibold leading-none transition-colors duration-500 group-hover:text-foreground/10">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.description}</p>
                </div>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {d.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm">
                      <span className="mt-2 h-1 w-3 shrink-0 rounded-full bg-steel" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    );
  }

  if (variant === "rail") {
    return (
      <div className="-mx-5 mt-10 overflow-x-auto px-5 pb-4 [scrollbar-width:none] lg:mx-0 lg:overflow-visible lg:px-0">
        <ul className={cn("flex snap-x snap-mandatory gap-4 lg:grid", items.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
          {items.map((d, i) => {
            const dark = i === 0;
            return (
              <li key={d.title} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-auto">
                <Reveal delay={i * 0.06} className="h-full">
                  <div
                    className={cn(
                      "relative flex h-full flex-col overflow-hidden rounded-4xl border p-6",
                      dark ? "border-transparent bg-foreground text-background" : "silver-frame border-transparent bg-card"
                    )}
                  >
                    {dark && <div aria-hidden className="absolute inset-0 bg-grid-dark bg-[size:28px_28px] opacity-20" />}
                    <span className={cn("relative font-display text-4xl font-semibold", dark ? "text-background/25" : "numeral-outline")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="relative mt-6 text-lg font-semibold">{d.title}</h3>
                    <p className={cn("relative mt-2 text-sm leading-relaxed", dark ? "text-background/70" : "text-muted-foreground")}>{d.description}</p>
                    <ul className={cn("relative mt-5 space-y-2 border-t pt-5", dark ? "border-background/15" : "border-border")}>
                      {d.items.map((item) => (
                        <li key={item} className="flex gap-2 text-sm">
                          <Check className={cn("mt-0.5 h-4 w-4 shrink-0", dark ? "text-background/60" : "text-steel-strong")} aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  // bento
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-2">
      {items.map((d, i) => {
        const dark = i === 0;
        const wide = items.length % 2 === 1 && i === items.length - 1;
        return (
          <Reveal key={d.title} delay={i * 0.05} className={cn(wide && "md:col-span-2")}>
            <div
              className={cn(
                "relative h-full overflow-hidden rounded-4xl border p-6 md:p-7",
                dark ? "border-transparent bg-foreground text-background" : "border-border bg-card"
              )}
            >
              {dark && <div aria-hidden className="absolute inset-0 bg-grid-dark bg-[size:28px_28px] opacity-20" />}
              <div className="relative">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold">{d.title}</h3>
                  <span className={cn("font-display text-sm", dark ? "text-background/50" : "text-muted-foreground")}>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className={cn("mt-2 text-sm leading-relaxed", dark ? "text-background/70" : "text-muted-foreground")}>{d.description}</p>
                <ul className={cn("mt-6 grid gap-2.5", wide && "sm:grid-cols-2")}>
                  {d.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm">
                      <Check className={cn("mt-0.5 h-4 w-4 shrink-0", dark ? "text-background/60" : "text-muted-foreground")} aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

const PROCESS_INTRO = "Timings are typical ranges. Your roadmap sets the real dates once we've seen your starting point.";

function Process({ steps, variant }: { steps: ServiceDetail["process"]; variant: ServiceDesign["process"] }) {
  if (variant === "steps") {
    return (
      <>
        <SectionHeading size="compact" eyebrow="Process" title="How the work runs" description={PROCESS_INTRO} />
        <ol
          className={cn(
            "relative mt-10 grid gap-x-4 gap-y-8 sm:grid-cols-2",
            steps.length === 4 ? "lg:grid-cols-4" : steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-3"
          )}
        >
          {steps.length <= 5 && (
            <span aria-hidden className="absolute left-0 right-0 top-[1.375rem] hidden h-px bg-gradient-to-r from-transparent via-steel/60 to-transparent lg:block" />
          )}
          {steps.map((step, i) => (
            <li key={step.title} className="relative flex flex-col">
              <Reveal delay={(i % 5) * 0.08} className="flex h-full flex-col">
                <span className="relative z-[1] flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-foreground font-display text-sm font-semibold text-background ring-8 ring-muted/60">
                  {i + 1}
                </span>
                <div className="mt-6 flex flex-1 flex-col rounded-3xl border border-border bg-background/70 p-5">
                  <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-steel-strong">{step.timing}</span>
                  <h3 className="mt-2 font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-4" aria-label="You receive">
                    {step.outputs.map((o) => (
                      <li key={o} className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium">
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
      <div className="lg:sticky lg:top-44 lg:self-start">
        <SectionHeading size="compact" eyebrow="Process" title="How the work runs" description={PROCESS_INTRO} />
      </div>
      <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-[1.4rem] before:top-6 before:w-px before:bg-gradient-to-b before:from-steel/60 before:via-border before:to-transparent">
        {steps.map((step, i) => (
          <li key={step.title} className="relative pl-16">
            <span className="absolute left-0 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background font-display text-sm font-semibold">{i + 1}</span>
            <Reveal>
              <div className="glass-card p-5 md:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <span className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">{step.timing}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="You receive">
                  {step.outputs.map((o) => (
                    <li key={o} className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
