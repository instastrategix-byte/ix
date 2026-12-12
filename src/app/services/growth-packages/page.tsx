import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Layers, Minus } from "lucide-react";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import { services } from "@/data/services";
import { pricingPlans } from "@/data/pricing";
import { comparisonGroups, growthPackages, packageFAQ, packagePlaybooks, packageProcess, packageReasons, type GrowthPackage } from "@/data/growth-packages";
import { industries } from "@/data/industries";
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
import { HeroTitle } from "@/components/sections/services/hero-title";
import { PackageBuilderArt } from "@/components/sections/growth-packages/package-builder-art";
import { PackageFinder } from "@/components/sections/growth-packages/package-finder";
import { cn } from "@/lib/utils";

const DESCRIPTION =
  "Growth packages from Instastrategix: ready-made combinations of SEO, paid ads, social, websites and AI automation for local growth, leads, visibility and launches.";

export const metadata: Metadata = buildMetadata({
  title: "Growth Packages | SEO, Ads & AI Automation Bundles",
  absoluteTitle: true,
  path: "/services/growth-packages",
  description: DESCRIPTION,
});

const serviceBySlug = new Map(services.map((s) => [s.slug, s]));
const planById = new Map(pricingPlans.map((p) => [p.id, p]));

const industryBySlug = new Map(industries.map((i) => [i.slug, i]));
const packageById = new Map(growthPackages.map((p) => [p.id, p]));

const HERO_POINTS = ["90-day start, then month to month", "Scope and price agreed in writing", "Accounts and data stay in your name"];

/** One comparison cell: a service row checks the package's services; other rows compute a value. */
function cellValue(p: GrowthPackage, row: (typeof comparisonGroups)[number]["rows"][number]): string | boolean {
  if (row.service) return p.plan === "scale" ? true : p.services.includes(row.service);
  return row.value ? row.value(p) : false;
}

function Cell({ value, dark }: { value: string | boolean; dark?: boolean }) {
  if (value === true)
    return (
      <span className={cn("mx-auto flex h-6 w-6 items-center justify-center rounded-full", dark ? "bg-background text-foreground" : "icon-tile text-icon")}>
        <Check className="h-3.5 w-3.5" aria-label="Included" />
      </span>
    );
  if (value === false) return <Minus className={cn("mx-auto h-4 w-4", dark ? "text-background/35" : "text-muted-foreground/50")} aria-label="Not included" />;
  return <span className="text-sm font-medium">{value}</span>;
}

export default function GrowthPackagesPage() {
  const crumbs = [
    { label: "Services", href: "/services" },
    { label: "Growth Packages", href: "/services/growth-packages" },
  ];
  const catalogLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Instastrategix growth packages",
    url: `${siteConfig.url}/services/growth-packages`,
    itemListElement: growthPackages.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.tagline,
      url: `${siteConfig.url}/services/growth-packages#${p.id}`,
      seller: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      itemOffered: p.services.map((s) => ({ "@type": "Service", name: serviceBySlug.get(s)?.title, url: `${siteConfig.url}/services/${s}` })),
    })),
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: packageFAQ.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(catalogLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden pb-14 pt-32 md:pb-20 md:pt-40">
        <GradientBackdrop />
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <Reveal>
                <Badge>
                  <Layers className="h-3.5 w-3.5 text-icon" aria-hidden /> Growth Packages
                </Badge>
              </Reveal>
              <HeroTitle text="Growth packages built around the outcome you want" className="mt-5 max-w-xl lg:text-[3rem]" />
              <Reveal delay={0.25}>
                <p className="mt-5 max-w-lg text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base">
                  Ready-made combinations of our services for the goals businesses bring to us most often. Each package is a starting
                  point: we tailor the mix to you in a scoped proposal before any work begins.
                </p>
                <ul className="mt-6 space-y-2.5">
                  {HERO_POINTS.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 text-sm font-medium">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full icon-tile text-icon">
                        <Check className="h-3 w-3" aria-hidden />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button href="/contact?service=not-sure#form" size="lg">
                    Get a package proposal <ArrowUpRight className="h-4 w-4" />
                  </Button>
                  <Button href="#compare" variant="outline" size="lg">
                    Compare packages
                  </Button>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.2}>
              <PackageBuilderArt />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- Packages ---------- */}
      <Section className="pb-16 pt-4 md:pb-24 md:pt-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading size="compact" eyebrow="Packages" title="Six starting points, chosen by goal" />
          <nav aria-label="Packages" className="flex flex-wrap gap-2 md:max-w-md md:justify-end">
            {growthPackages.map((p) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium transition-[border-color,background-color] hover:border-steel/50 hover:bg-tint"
              >
                <p.icon className="h-3.5 w-3.5 text-icon" aria-hidden />
                {p.want}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {growthPackages.map((p, i) => {
            const plan = planById.get(p.plan)!;
            const dark = p.plan === "scale";
            return (
              <Reveal key={p.id} delay={(i % 2) * 0.06} className="h-full">
                <article
                  id={p.id}
                  className={cn(
                    "relative flex h-full scroll-mt-32 flex-col overflow-hidden rounded-4xl p-6 md:p-8",
                    dark ? "bg-foreground text-background" : "silver-frame bg-card"
                  )}
                >
                  {dark && <div aria-hidden className="absolute inset-0 bg-grid-dark bg-[size:28px_28px] opacity-20" />}
                  <span aria-hidden className="numeral-outline absolute right-6 top-5 font-display text-5xl font-semibold leading-none opacity-60">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="relative flex items-center gap-4 pr-16">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl icon-tile text-icon">
                      <p.icon className="h-6 w-6" aria-hidden />
                    </span>
                    <div>
                      <h2 className="font-display text-xl font-semibold tracking-tight">{p.name}</h2>
                      <p className={cn("text-sm", dark ? "text-background/70" : "text-muted-foreground")}>{p.tagline}</p>
                    </div>
                  </div>

                  <p className={cn("relative mt-5 text-sm leading-relaxed", dark ? "text-background/75" : "text-muted-foreground")}>
                    <span className={cn("font-semibold", dark ? "text-background" : "text-foreground")}>Best for: </span>
                    {p.bestFor}
                  </p>

                  {/* Included services */}
                  <ul className="relative mt-5 flex flex-wrap gap-2">
                    {p.services.map((slug) => {
                      const s = serviceBySlug.get(slug);
                      if (!s) return null;
                      return (
                        <li key={slug}>
                          <Link
                            href={`/services/${slug}`}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                              dark
                                ? "border-background/20 bg-background/10 hover:bg-background/20"
                                : "border-border bg-background/60 hover:border-steel/50 hover:bg-tint"
                            )}
                          >
                            <s.icon className={cn("h-3.5 w-3.5", dark ? "text-background/70" : "text-icon")} aria-hidden />
                            {s.title}
                          </Link>
                        </li>
                      );
                    })}
                    {dark && (
                      <li className="inline-flex items-center rounded-full border border-dashed border-background/25 px-3 py-1.5 text-xs text-background/70">
                        + any mix of our 12 services
                      </li>
                    )}
                  </ul>

                  <div className="relative mt-6 grid flex-1 gap-6 sm:grid-cols-[1.4fr_1fr]">
                    <div>
                      <h3 className={cn("text-xs font-semibold uppercase tracking-wider", dark ? "text-background/60" : "text-icon")}>
                        In the first 90 days
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {p.first90.map((item) => (
                          <li key={item} className="flex gap-2.5 text-sm leading-snug">
                            <span
                              className={cn(
                                "mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                                dark ? "bg-background text-foreground" : "icon-tile text-icon"
                              )}
                            >
                              <Check className="h-2.5 w-2.5" aria-hidden />
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className={cn("text-xs font-semibold uppercase tracking-wider", dark ? "text-background/60" : "text-icon")}>
                        What we measure
                      </h3>
                      <ul className={cn("mt-3 space-y-2 text-sm", dark ? "text-background/75" : "text-muted-foreground")}>
                        {p.measures.map((m) => (
                          <li key={m}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "relative mt-7 flex flex-wrap items-center justify-between gap-4 border-t pt-5",
                      dark ? "border-background/15" : "border-border"
                    )}
                  >
                    <p className="text-sm">
                      <span className={dark ? "text-background/60" : "text-muted-foreground"}>Runs on the {plan.name} plan · </span>
                      <span className="font-semibold">
                        {plan.price}
                        {plan.cadence}
                      </span>
                    </p>
                    <Button
                      href={`/contact?plan=${plan.id}&service=${p.services[0]}#form`}
                      variant={dark ? "inverse" : "primary"}
                    >
                      Start with {p.name} <ArrowUpRight className="h-4 w-4" />
                    </Button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Prefer a single service? The{" "}
          <Link href="/pricing" className="font-medium text-foreground underline underline-offset-4">
            Starter plan
          </Link>{" "}
          covers one core service. Ad spend is paid directly to the platforms.
        </p>
      </Section>

      {/* ---------- Finder ---------- */}
      <Section className="bg-muted/30 py-16 md:py-24">
        <SectionHeading
          size="compact"
          align="center"
          eyebrow="Package finder"
          title="Not sure where to start? Answer two questions"
          description="A quick way to find the closest package. We confirm the right mix with you on a call."
        />
        <Reveal delay={0.1} className="mt-10">
          <PackageFinder />
        </Reveal>
      </Section>

      {/* ---------- Comparison ---------- */}
      <Section id="compare" className="scroll-mt-24 py-16 md:py-24">
        <SectionHeading
          size="compact"
          eyebrow="Compare"
          title="What each package includes"
          description="Every package can be tailored. This is the starting mix we propose."
        />

        {/* Desktop table */}
        <Reveal delay={0.1} className="mt-10 hidden md:block">
          <div className="silver-frame overflow-x-auto rounded-[2rem] bg-card">
            <table className="w-full min-w-[56rem] border-collapse text-left">
              <caption className="sr-only">Services and engagement details included in each growth package</caption>
              <thead>
                <tr>
                  <th scope="col" className="sticky left-0 z-[1] w-[15rem] bg-card p-5 align-bottom text-xs font-semibold uppercase tracking-wider text-icon">
                    Package
                  </th>
                  {growthPackages.map((p) => {
                    const dark = p.plan === "scale";
                    return (
                      <th key={p.id} scope="col" className={cn("p-4 text-center align-bottom", dark && "bg-foreground text-background")}>
                        <span className={cn("mx-auto flex h-9 w-9 items-center justify-center rounded-xl", dark ? "bg-background text-foreground" : "icon-tile text-icon")}>
                          <p.icon className="h-4 w-4" aria-hidden />
                        </span>
                        <a href={`#${p.id}`} className="mt-2 block text-sm font-semibold leading-tight hover:underline hover:underline-offset-4">
                          {p.name}
                        </a>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              {comparisonGroups.map((g) => (
                <tbody key={g.title}>
                  <tr>
                    <th
                      scope="colgroup"
                      colSpan={growthPackages.length + 1}
                      className="border-t border-border bg-muted/50 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-icon"
                    >
                      {g.title}
                    </th>
                  </tr>
                  {g.rows.map((row) => (
                    <tr key={row.label} className="border-t border-border/70">
                      <th scope="row" className="sticky left-0 z-[1] bg-card px-5 py-3 text-sm font-medium">
                        {row.service ? (
                          <Link href={`/services/${row.service}`} className="hover:underline hover:underline-offset-4">
                            {row.label}
                          </Link>
                        ) : (
                          row.label
                        )}
                      </th>
                      {growthPackages.map((p) => {
                        const dark = p.plan === "scale";
                        return (
                          <td key={p.id} className={cn("px-3 py-3 text-center", dark && "bg-foreground text-background")}>
                            <Cell value={cellValue(p, row)} dark={dark} />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              ))}
              <tfoot>
                <tr className="border-t border-border">
                  <td className="sticky left-0 z-[1] bg-card p-5 text-xs text-muted-foreground">Ad spend is paid directly to the platforms.</td>
                  {growthPackages.map((p) => {
                    const dark = p.plan === "scale";
                    const plan = planById.get(p.plan)!;
                    return (
                      <td key={p.id} className={cn("p-4 text-center", dark && "bg-foreground text-background")}>
                        <Link
                          href={`/contact?plan=${plan.id}&service=${p.services[0]}#form`}
                          className={cn(
                            "inline-flex items-center gap-1 text-xs font-semibold underline-offset-4 hover:underline",
                            dark ? "text-background" : "text-foreground"
                          )}
                        >
                          Start <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                        </Link>
                      </td>
                    );
                  })}
                </tr>
              </tfoot>
            </table>
          </div>
        </Reveal>

        {/* Mobile: one expandable card per package */}
        <div className="mt-8 space-y-3 md:hidden">
          {growthPackages.map((p) => {
            const dark = p.plan === "scale";
            return (
              <details key={p.id} className={cn("group overflow-hidden rounded-3xl", dark ? "bg-foreground text-background" : "silver-frame bg-card")}>
                <summary className="flex cursor-pointer list-none items-center gap-3 p-5 [&::-webkit-details-marker]:hidden">
                  <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", dark ? "bg-background text-foreground" : "icon-tile text-icon")}>
                    <p.icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="font-semibold">{p.name}</span>
                  <span
                    aria-hidden
                    className={cn(
                      "ml-auto flex h-7 w-7 items-center justify-center rounded-full border text-lg leading-none transition-transform group-open:rotate-45",
                      dark ? "border-background/25" : "border-border"
                    )}
                  >
                    +
                  </span>
                </summary>
                <dl className={cn("border-t px-5 pb-5", dark ? "border-background/15" : "border-border")}>
                  {comparisonGroups.flatMap((g) => g.rows).map((row) => {
                    const v = cellValue(p, row);
                    if (v === false && row.service) return null;
                    return (
                      <div key={row.label} className={cn("flex items-center justify-between gap-4 border-b py-2.5 last:border-b-0", dark ? "border-background/10" : "border-border/70")}>
                        <dt className={cn("text-sm", dark ? "text-background/70" : "text-muted-foreground")}>{row.label}</dt>
                        <dd>
                          <Cell value={v} dark={dark} />
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </details>
            );
          })}
        </div>
      </Section>

      {/* ---------- Why packages ---------- */}
      <Section className="bg-muted/30 py-16 md:py-24">
        <SectionHeading size="compact" eyebrow="Why packages" title="One plan instead of separate services" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {packageReasons.map((r, i) => (
            <li key={r.title}>
              <Reveal delay={i * 0.05} className="h-full">
                <div className="silver-frame flex h-full flex-col rounded-3xl bg-card p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl icon-tile text-icon">
                    <r.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-semibold leading-snug">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------- Process ---------- */}
      <Section className="py-16 md:py-24">
        <SectionHeading size="compact" eyebrow="How it works" title="From first call to month-to-month growth" />
        <ol className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          <span aria-hidden className="absolute left-0 right-0 top-[1.375rem] hidden h-px bg-gradient-to-r from-transparent via-steel/60 to-transparent lg:block" />
          {packageProcess.map((s, i) => (
            <li key={s.title} className="relative">
              <Reveal delay={i * 0.06}>
                <span className="relative z-[1] flex h-11 w-11 items-center justify-center rounded-full bg-foreground font-display text-sm font-semibold text-background ring-8 ring-background">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---------- Playbooks by business type ---------- */}
      <Section className="bg-muted/30 py-16 md:py-24">
        <SectionHeading
          size="compact"
          eyebrow="By business type"
          title="Where businesses like yours often start"
          description="A typical first package for each sector. Your proposal is based on your own goals and numbers."
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {packagePlaybooks.map((pb, i) => {
            const ind = industryBySlug.get(pb.industry);
            const pkg = packageById.get(pb.packageId);
            if (!ind || !pkg) return null;
            return (
              <li key={pb.industry}>
                <Reveal delay={(i % 3) * 0.05} className="h-full">
                  <article className="silver-frame flex h-full flex-col rounded-3xl bg-card p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl icon-tile text-icon">
                        <ind.icon className="h-5 w-5" aria-hidden />
                      </span>
                      <h3 className="font-semibold">{ind.name}</h3>
                    </div>
                    <p className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-btn-border/50 bg-tint px-3 py-1 text-xs font-semibold">
                      <pkg.icon className="h-3.5 w-3.5 text-icon" aria-hidden /> {pkg.name}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{pb.why}</p>
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4 text-sm font-medium">
                      <a href={`#${pkg.id}`} className="inline-flex items-center gap-1 hover:underline hover:underline-offset-4">
                        See package <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                      </a>
                      <Link href={`/industries/${ind.slug}`} className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground">
                        {ind.name} marketing <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* ---------- FAQ ---------- */}
      <Section className="py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <SectionHeading size="compact" eyebrow="FAQ" title="Growth package questions" description="Scope, pricing and how packages change over time." />
          <FAQ items={packageFAQ} />
        </div>
      </Section>

      <CTA
        title="Not sure which package fits?"
        description="Tell us what you want more of. We'll reply within one business day and recommend a starting point."
        primaryLabel="Get a recommendation"
        primaryHref="/contact?service=not-sure#form"
        secondaryLabel="View pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
