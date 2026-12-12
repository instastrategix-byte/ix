import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import { services } from "@/data/services";
import { pillars, aboutMedia } from "@/data/about";
import { approachSteps } from "@/data/home";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CTA } from "@/components/sections/cta";
import { AboutValues } from "@/components/sections/about/values";
import { AboutArt } from "@/components/sections/about/about-art";
import { HeroTitle } from "@/components/sections/services/hero-title";
import { Showcase } from "@/components/sections/services/showcase";

const DESCRIPTION =
  "Instastrategix is a digital marketing and AI automation agency. We join strategy, search, paid media, websites and AI workflows into one growth system.";

export const metadata: Metadata = buildMetadata({
  title: "About Instastrategix | Digital Marketing & AI Automation",
  absoluteTitle: true,
  path: "/about",
  description: DESCRIPTION,
});

const serviceBySlug = new Map(services.map((s) => [s.slug, s]));

const BELIEFS = [
  "Marketing and operations work better as one system than as separate suppliers.",
  "AI should remove repetitive work, not judgement.",
  "Every channel earns its budget with numbers you can check.",
];

export default function AboutPage() {
  const crumbs = [{ label: "About", href: "/about" }];
  const aboutLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${siteConfig.name}`,
    url: `${siteConfig.url}/about`,
    description: DESCRIPTION,
    mainEntity: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      knowsAbout: ["Digital marketing", "Search engine optimisation", "AI search optimisation", "Pay-per-click advertising", "Paid social", "Content marketing", "Website development", "AI automation", "Lead generation", "Conversion rate optimisation"],
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(aboutLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden pb-12 pt-32 md:pb-16 md:pt-40">
        <GradientBackdrop />
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <Badge>About Instastrategix</Badge>
              </Reveal>
              <HeroTitle text="One growth team for marketing, technology and AI" className="mt-5 max-w-xl lg:text-[2.75rem]" />
              <Reveal delay={0.25}>
                <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base">
                  Instastrategix is a digital marketing and AI automation agency. We help businesses get found, win more of the right
                  enquiries and run leaner operations, by joining strategy, search, paid media, websites and AI workflows into one system
                  instead of a stack of separate suppliers.
                </p>
              </Reveal>
              <Reveal delay={0.35}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button href="/contact" size="lg">
                    Book a Strategy Call <ArrowUpRight className="h-4 w-4" />
                  </Button>
                  <Button href="/services" variant="outline" size="lg">
                    Explore Our Services
                  </Button>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.2} direction="none">
              <div className="relative">
                <div aria-hidden className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-steel/20 via-transparent to-silver/20 blur-2xl" />
                <AboutArt />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- Who we are ---------- */}
      <Section className="py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div>
            <SectionHeading size="compact" eyebrow="Who we are" title="Strategy, creativity and technology, working together" />
            <div className="mt-6 max-w-2xl space-y-4 text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base">
              <p className="text-foreground">
                Most businesses buy marketing in pieces: an SEO agency, an ads freelancer, a web developer and, lately, an AI tool
                or two. Each part reports its own numbers, and nobody owns the whole journey from first search to signed customer.
              </p>
              <p>
                We work the other way round. We start with how you win customers today, decide where effort and budget should go
                first, then build and run the pieces that matter, from search visibility and campaigns to the website and the
                automations behind it, so every part is measured against the same goal.
              </p>
            </div>
          </div>
          <Reveal>
            <div className="glass-card h-full p-6 md:p-7">
              <h3 className="text-lg font-semibold">What we believe</h3>
              <ul className="mt-5 space-y-4">
                {BELIEFS.map((b) => (
                  <li key={b} className="flex gap-3 text-sm leading-relaxed">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---------- What we do ---------- */}
      <Section className="bg-muted/30 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading size="compact" eyebrow="What we do" title="Twelve services, four jobs" />
          <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline">
            All services <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="h-full">
              <div className="silver-frame relative flex h-full flex-col rounded-4xl bg-card p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <span className="numeral-outline font-display text-3xl font-semibold leading-none">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">{p.description}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {p.slugs.map((slug) => {
                    const s = serviceBySlug.get(slug);
                    if (!s) return null;
                    const Icon = s.icon;
                    return (
                      <li key={slug}>
                        <Link
                          href={`/services/${slug}`}
                          className="group flex items-center gap-3 rounded-2xl border border-border bg-background/60 p-2.5 transition-[border-color,background-color] duration-200 hover:border-steel/50 hover:bg-tint"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl icon-tile text-icon">
                            <Icon className="h-4 w-4" aria-hidden />
                          </span>
                          <span className="min-w-0 flex-1 text-sm font-medium leading-snug">{s.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-icon opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- Approach ---------- */}
      <Section className="py-16 md:py-24">
        <SectionHeading size="compact" eyebrow="Our approach" title="From strategy to measurable progress" description="The same four steps run through every engagement, from a one-off audit to an ongoing programme." />
        <ol className="relative mt-10 grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          <span aria-hidden className="absolute left-0 right-0 top-[1.375rem] hidden h-px bg-gradient-to-r from-transparent via-steel/60 to-transparent lg:block" />
          {approachSteps.map((step, i) => (
            <li key={step.title} className="relative flex flex-col">
              <Reveal delay={i * 0.08} className="flex h-full flex-col">
                <span className="relative z-[1] flex h-11 w-11 items-center justify-center rounded-full bg-foreground font-display text-sm font-semibold text-background ring-8 ring-background">
                  {step.index}
                </span>
                <div className="mt-6 flex-1 rounded-3xl border border-border bg-card/70 p-5">
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <AboutValues />

      {/* ---------- Inside the studio ---------- */}
      <Section className="overflow-hidden py-16 md:py-24">
        <Showcase
          slots={aboutMedia}
          variant="stack"
          aside={
            <SectionHeading
              size="compact"
              eyebrow="Inside the studio"
              title="Close to the work, start to finish"
              description="You work directly with the people planning and building your work, in short cycles you can review, with reporting in plain English."
            />
          }
        />
      </Section>

      <CTA title="Ready to Build What's Next?" description="Let's turn your business goals into a smarter digital growth strategy." primaryLabel="Let's Talk" />
    </>
  );
}
