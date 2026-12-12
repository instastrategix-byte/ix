import type { Metadata } from "next";
import { CalendarRange, Check } from "lucide-react";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import { pricingPlans, pricingFAQ, planIncludes, engagementPhases } from "@/data/pricing";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { FAQ } from "@/components/shared/faq";
import { PricingCard } from "@/components/cards/pricing-card";
import { ComparisonTable } from "@/components/sections/pricing/comparison-table";
import { CTA } from "@/components/sections/cta";
import { HeroTitle } from "@/components/sections/services/hero-title";

const DESCRIPTION =
  "Instastrategix pricing for SEO, paid media, websites and AI automation. Starter $2,500/mo, Growth $6,500/mo, or a custom Scale programme. 90-day start, then monthly.";

export const metadata: Metadata = buildMetadata({
  title: "Pricing | Instastrategix Digital Marketing & AI Automation",
  absoluteTitle: true,
  path: "/pricing",
  description: DESCRIPTION,
});

const HERO_POINTS = ["Prices published up front", "90-day start, then monthly", "Ad spend paid directly by you"];

export default function PricingPage() {
  const crumbs = [{ label: "Pricing", href: "/pricing" }];
  const offerLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Digital marketing and AI automation",
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    url: `${siteConfig.url}/pricing`,
    offers: pricingPlans
      .filter((p) => p.price.startsWith("$"))
      .map((p) => ({
        "@type": "Offer",
        name: p.name,
        description: p.description,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: Number(p.price.replace(/[^0-9.]/g, "")),
          priceCurrency: "USD",
          unitCode: "MON",
        },
      })),
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pricingFAQ.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(offerLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden pb-10 pt-32 md:pb-14 md:pt-40">
        <GradientBackdrop />
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <Badge>Pricing</Badge>
            </Reveal>
            <HeroTitle text="Clear pricing for serious growth" className="mx-auto mt-5 max-w-2xl lg:text-[3rem]" />
            <Reveal delay={0.25}>
              <p className="mx-auto mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base">
                Three ways to work with us, from one channel run well to a full growth programme. Every plan is scoped in writing
                before we start, and you own everything we build.
              </p>
            </Reveal>
            <Reveal delay={0.32}>
              <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
                {HERO_POINTS.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-icon" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- Plans ---------- */}
      <Section className="pb-16 pt-6 md:pb-24">
        <div className="grid items-stretch gap-4 lg:grid-cols-3">
          {pricingPlans.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 0.08} className="h-full">
              <PricingCard plan={plan} />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Prices in USD. Ad spend is paid directly to the platforms. Not sure which plan fits?{" "}
          <a href="/contact?service=not-sure#form" className="font-medium text-foreground underline underline-offset-4">
            Ask us for a recommendation
          </a>
          .
        </p>
      </Section>

      {/* ---------- Every plan includes ---------- */}
      <Section className="bg-muted/30 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading size="compact" eyebrow="Every plan" title="Included whichever plan you choose" />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            The plan sets how much we do. These terms stay the same at every level.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {planIncludes.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05} className="h-full">
              <div className="glass-card flex h-full gap-4 p-6 transition-[border-color,box-shadow] duration-300 hover:border-steel/50 hover:shadow-glow">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl icon-tile text-icon">
                  <item.icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- How an engagement runs ---------- */}
      <Section className="py-16 md:py-24">
        <SectionHeading
          size="compact"
          eyebrow="How it works"
          title="A 90-day start, then month to month"
          description="The first 90 days build the foundations and the first results. After that you continue monthly and can change scope as you grow."
        />
        <ol className="relative mt-10 grid gap-4 md:grid-cols-3">
          <span aria-hidden className="absolute left-0 right-0 top-[1.375rem] hidden h-px bg-gradient-to-r from-transparent via-steel/60 to-transparent md:block" />
          {engagementPhases.map((phase, i) => (
            <li key={phase.title} className="relative">
              <Reveal delay={i * 0.08} className="flex h-full flex-col">
                <span className="relative z-[1] flex h-11 w-11 items-center justify-center rounded-full bg-foreground font-display text-sm font-semibold text-background ring-8 ring-background">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="mt-6 flex-1 rounded-3xl border border-border bg-card/70 p-5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-icon">
                    <CalendarRange className="h-3.5 w-3.5" aria-hidden /> {phase.when}
                  </p>
                  <h3 className="mt-2 font-semibold">{phase.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{phase.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---------- Compare ---------- */}
      <Section className="bg-muted/30 py-16 md:py-24">
        <SectionHeading size="compact" eyebrow="Compare" title="Every plan, side by side" align="center" />
        <Reveal className="mt-10">
          <ComparisonTable />
        </Reveal>
      </Section>

      {/* ---------- FAQ ---------- */}
      <Section id="faq" className="scroll-mt-32 py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <SectionHeading
            size="compact"
            eyebrow="FAQ"
            title="Pricing questions, answered"
            description="Terms, ad spend, and how plans change as you grow."
          />
          <FAQ items={pricingFAQ} />
        </div>
      </Section>

      <CTA
        title="Get a proposal built around your goals"
        description="Tell us where you are and where you want to be. We'll reply within one business day and follow up with a scoped proposal and price."
        primaryLabel="Request a proposal"
        primaryHref="/contact#form"
        secondaryLabel="Explore our services"
        secondaryHref="/services"
      />
    </>
  );
}
