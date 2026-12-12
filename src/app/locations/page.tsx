import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Globe2 } from "lucide-react";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import { locationsByMarket } from "@/content/locations";
import { markets } from "@/content/locations/markets";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/shared/reveal";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CTA } from "@/components/sections/cta";
import { HeroTitle } from "@/components/sections/services/hero-title";

const DESCRIPTION =
  "Digital marketing, SEO, paid ads and AI automation for businesses in the UK, USA, India, Canada and the UAE, with local search, language and compliance built in.";

export const metadata: Metadata = buildMetadata({
  title: "Locations | Digital Marketing in the UK, USA, India, Canada & UAE",
  absoluteTitle: true,
  path: "/locations",
  description: DESCRIPTION,
});

export default function LocationsPage() {
  const crumbs = [{ label: "Locations", href: "/locations" }];
  const listLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Instastrategix locations",
    itemListElement: markets
      .flatMap((m) => locationsByMarket(m.id))
      .map((l, i) => ({ "@type": "ListItem", position: i + 1, name: `Digital marketing in ${l.city}`, url: `${siteConfig.url}/locations/${l.slug}` })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(listLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />

      <section className="relative overflow-hidden pb-10 pt-32 md:pb-14 md:pt-40">
        <GradientBackdrop />
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="max-w-3xl">
            <Reveal>
              <Badge>
                <Globe2 className="h-3.5 w-3.5 text-icon" aria-hidden /> Locations
              </Badge>
            </Reveal>
            <HeroTitle text="Digital marketing for five markets, planned locally" className="mt-5 max-w-2xl lg:text-[2.75rem]" />
            <Reveal delay={0.25}>
              <p className="mt-5 max-w-2xl text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base">
                Our only office is in Bhopal, India. We work remotely with businesses across India, the UK, the USA, Canada and the UAE. Each city page covers how
                buyers there search, the languages and rules that shape campaigns, and where we would start.
              </p>
            </Reveal>
            <Reveal delay={0.32}>
              <nav aria-label="Markets" className="mt-7 flex flex-wrap gap-2">
                {markets.map((m) => (
                  <a
                    key={m.id}
                    href={`#${m.id}`}
                    className="inline-flex rounded-full border border-border bg-background/60 px-4 py-2 text-sm font-medium transition-[border-color,background-color] hover:border-steel/50 hover:bg-tint"
                  >
                    {m.name}
                  </a>
                ))}
              </nav>
            </Reveal>
          </div>
        </Container>
      </section>

      {markets.map((m, mi) => (
        <Section key={m.id} id={m.id} className={`scroll-mt-28 py-12 md:py-16 ${mi % 2 === 0 ? "" : ""}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div className="flex items-baseline gap-4">
              <span className="numeral-outline font-display text-3xl font-semibold leading-none">{String(mi + 1).padStart(2, "0")}</span>
              <h2 className="font-display text-[1.625rem] font-semibold tracking-tight sm:text-[1.875rem]">{m.name}</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              {m.currency} · {m.teamBased ? "Our team is based here" : "Served remotely"}
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {locationsByMarket(m.id).map((l, i) => (
              <Reveal key={l.slug} delay={i * 0.05} className="h-full">
                <Link
                  href={`/locations/${l.slug}`}
                  className="group flex h-full flex-col rounded-4xl border border-border bg-card p-6 transition-[border-color,box-shadow] duration-300 hover:border-steel/50 hover:shadow-glow"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold">{l.city}</h3>
                      <p className="text-xs text-muted-foreground">{l.region}</p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl icon-tile text-icon">
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </span>
                  </div>
                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{l.context.heading}</p>
                  <p className="mt-auto pt-5 text-xs font-medium text-icon">{l.sectors.slice(0, 3).map((s) => s.name).join(" · ")}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>
      ))}

      <CTA
        title="Not in one of these cities?"
        description="We work remotely, so location is rarely a barrier. Tell us where you are and what you want to grow."
        primaryLabel="Book a Strategy Call"
        primaryHref="/contact#form"
        secondaryLabel="Explore our services"
        secondaryHref="/services"
      />
    </>
  );
}
