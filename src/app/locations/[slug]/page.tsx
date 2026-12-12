import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CalendarCheck, LayoutDashboard, MessagesSquare, Scale, MapPin } from "lucide-react";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import { services } from "@/data/services";
import { locations, locationBySlug, locationsByMarket } from "@/content/locations";
import { marketById, markets } from "@/content/locations/markets";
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
import { LocationCard } from "@/components/sections/locations/location-card";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const page = locationBySlug.get(params.slug);
  if (!page) return buildMetadata({ title: "Locations" });
  return buildMetadata({
    title: page.metaTitle,
    absoluteTitle: true,
    path: `/locations/${page.slug}`,
    description: page.metaDescription,
  });
}

const serviceBySlug = new Map(services.map((s) => [s.slug, s]));

export default function LocationPage({ params }: Params) {
  const page = locationBySlug.get(params.slug);
  if (!page) notFound();
  const market = marketById.get(page.market)!;
  const nearby = locationsByMarket(page.market).filter((l) => l.slug !== page.slug);
  const otherMarkets = markets.filter((m) => m.id !== page.market);
  const firstService = page.services[0]?.slug;

  const workNote = market.teamBased ? "Team based in India" : "Remote, from our team in India";
  const howWeWork = [
    {
      icon: CalendarCheck,
      title: market.teamBased ? `Calls in ${page.city} hours` : "Meeting times agreed at kick-off",
      description: market.teamBased
        ? "We work on Indian Standard Time, so calls fit around your day."
        : "We agree regular meeting times that work for both time zones at kick-off, and keep to them.",
    },
    {
      icon: LayoutDashboard,
      title: "One shared plan and dashboard",
      description: "A written scope, a live dashboard and plain-English updates, so you always know what is happening and why.",
    },
    {
      icon: MessagesSquare,
      title: "Direct access to the people doing the work",
      description: market.teamBased
        ? "Our team is based in India. You speak directly to the strategists and specialists working on your account."
        : `Our only office is in India, and we work with ${page.city} businesses remotely. You speak directly to the strategists and specialists working on your account.`,
    },
  ];

  const crumbs = [
    { label: "Locations", href: "/locations" },
    { label: page.city, href: `/locations/${page.slug}` },
  ];
  const url = `${siteConfig.url}/locations/${page.slug}`;
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: `Digital marketing in ${page.city}`,
    serviceType: "Digital marketing",
    url,
    description: page.metaDescription,
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    areaServed: {
      "@type": "City",
      name: page.city,
      containedInPlace: { "@type": "Country", name: market.name },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Digital marketing services in ${page.city}`,
      itemListElement: page.services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: serviceBySlug.get(s.slug)?.title, url: `${siteConfig.url}/services/${s.slug}` },
      })),
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden pb-12 pt-32 md:pb-16 md:pt-40">
        <GradientBackdrop />
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14">
            <div>
              <Reveal>
                <Badge>
                  <MapPin className="h-3.5 w-3.5 text-icon" aria-hidden />
                  {page.city}, {market.short}
                </Badge>
              </Reveal>
              <HeroTitle text={page.headline} className="mt-5 max-w-xl lg:text-[2.75rem]" />
              <Reveal delay={0.25}>
                <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base">{page.intro}</p>
              </Reveal>
              <Reveal delay={0.35}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button href={`/contact${firstService ? `?service=${firstService}` : ""}#form`} size="lg">
                    Book a Strategy Call <ArrowUpRight className="h-4 w-4" />
                  </Button>
                  <Button href="#services" variant="outline" size="lg">
                    Where we&apos;d start
                  </Button>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.2}>
              <LocationCard
                city={page.city}
                region={page.region}
                country={market.name}
                timeZone={page.timeZone}
                currency={market.currency}
                languages={page.languages}
                workNote={workNote}
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- Local market ---------- */}
      <Section className="py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <SectionHeading size="compact" eyebrow={`Marketing in ${page.city}`} title={page.context.heading} />
            <div className="mt-6 max-w-2xl space-y-4 text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base">
              {page.context.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "text-foreground" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </div>
          <Reveal>
            <div className="glass-card p-6 md:p-7">
              <h2 className="text-lg font-semibold">Sectors that shape {page.city}</h2>
              <ul className="mt-5 space-y-4">
                {page.sectors.map((s, i) => (
                  <li key={s.name} className="flex gap-4">
                    <span className="numeral-outline w-8 shrink-0 font-display text-xl font-semibold leading-tight">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-sm font-semibold">{s.name}</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{s.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---------- Services ---------- */}
      <Section id="services" className="scroll-mt-32 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading size="compact" eyebrow="Where we'd start" title={`Services for ${page.city} businesses`} />
          <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline">
            All 12 services <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {page.services.map((s, i) => {
            const svc = serviceBySlug.get(s.slug);
            if (!svc) return null;
            const Icon = svc.icon;
            return (
              <Reveal key={s.slug} delay={i * 0.05} className="h-full">
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-4xl border border-border bg-card p-6 transition-[border-color,box-shadow] duration-300 hover:border-steel/50 hover:shadow-glow"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl icon-tile text-icon">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-icon opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                  </div>
                  <h3 className="mt-5 font-semibold">{svc.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.why}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* ---------- What to plan for ---------- */}
      <Section className="py-16 md:py-24">
        <SectionHeading size="compact" eyebrow="What to plan for" title={`Local factors that shape results in ${page.city}`} />
        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="grid gap-4 sm:grid-cols-2">
            {page.considerations.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.05} className="h-full">
                <div className="glass-card h-full p-6">
                  <h3 className="font-semibold">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-4xl bg-panel p-6 text-background md:p-7">
              <div aria-hidden className="absolute inset-0 bg-grid-dark bg-[size:28px_28px] opacity-20" />
              <div className="relative flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl icon-tile text-icon">
                  <Scale className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="font-semibold">Rules across {market.inText}</h3>
              </div>
              <ul className="relative mt-5 space-y-4">
                {market.regulations.map((r) => (
                  <li key={r.name}>
                    <p className="text-sm font-semibold">{r.name}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-background/70">{r.note}</p>
                  </li>
                ))}
              </ul>
              <p className="relative mt-6 border-t border-background/15 pt-4 text-xs leading-relaxed text-background/55">
                General information, not legal advice. We build campaigns to respect these rules and work alongside your own legal
                or compliance advisers.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---------- How we work together ---------- */}
      <Section className="py-16 md:py-24">
        <SectionHeading size="compact" eyebrow="Working together" title={`How we work with ${page.city} teams`} />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {howWeWork.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.06} className="h-full">
              <div className="glass-card h-full p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl icon-tile text-icon">
                  <h.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 font-semibold">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- FAQ ---------- */}
      <Section className="py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <SectionHeading size="compact" eyebrow="FAQ" title={`Digital marketing in ${page.city}: your questions`} />
          <FAQ items={page.faqs} />
        </div>
      </Section>

      {/* ---------- Other locations ---------- */}
      <Section className="py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-semibold tracking-tight">Elsewhere in {market.inText}</h2>
            <ul className="mt-5 grid gap-2 sm:grid-cols-3">
              {nearby.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/locations/${l.slug}`}
                    className="group flex items-center justify-between gap-2 rounded-2xl border border-border bg-background/60 px-4 py-3 text-sm font-medium transition-[border-color,background-color] hover:border-steel/50 hover:bg-tint"
                  >
                    {l.city}
                    <ArrowUpRight className="h-3.5 w-3.5 text-icon" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold tracking-tight">Other markets</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {otherMarkets.map((m) => (
                <li key={m.id}>
                  <Link
                    href={`/locations#${m.id}`}
                    className="inline-flex rounded-full border border-border bg-background/60 px-4 py-2 text-sm transition-[border-color,background-color] hover:border-steel/50 hover:bg-tint"
                  >
                    {m.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CTA
        title={`Ready to grow in ${page.city}?`}
        description="Tell us where you are and where you want to be. We'll reply within one business day with honest next steps."
        primaryLabel="Book a Strategy Call"
        primaryHref={`/contact${firstService ? `?service=${firstService}` : ""}#form`}
      />
    </>
  );
}
