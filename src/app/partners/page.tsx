import type { Metadata } from "next";
import { ArrowUpRight, Check, Handshake } from "lucide-react";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import { partnerFAQ, partnerPromises, partnerSteps, partnerTracks } from "@/data/partners";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { FAQ } from "@/components/shared/faq";
import { CTA } from "@/components/sections/cta";
import { HeroTitle } from "@/components/sections/services/hero-title";
import { PartnerArt } from "@/components/sections/partners/partner-art";
import { cn } from "@/lib/utils";

const DESCRIPTION =
  "Partner with Instastrategix: referral, agency and technology partnerships for digital marketing, SEO, paid media and AI automation, with terms agreed in writing.";

export const metadata: Metadata = buildMetadata({
  title: "Partner Programme | Instastrategix",
  absoluteTitle: true,
  path: "/partners",
  description: DESCRIPTION,
});

const HERO_POINTS = ["Referral, agency and technology tracks", "Terms and any fees agreed in writing", "One point of contact", "Remote, across five markets"];
const PROFILES = ["Business consultants", "Accountants", "Web designers", "Creative agencies", "Freelancers", "SaaS and CRM platforms", "AI and analytics tools"];

export default function PartnersPage() {
  const crumbs = [{ label: "Partners", href: "/partners" }];
  const pageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Instastrategix Partner Programme",
    url: `${siteConfig.url}/partners`,
    description: DESCRIPTION,
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: partnerFAQ.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(pageLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />

      {/* ---------- Hero (highlighted, matching the Partners pill in the navbar) ---------- */}
      <section className="relative overflow-hidden pb-14 pt-32 md:pb-20 md:pt-40">
        <GradientBackdrop />
        <div aria-hidden className="absolute inset-0 -z-[1] bg-gradient-to-b from-[#F1F2F3] via-[#F7F7F8]/60 to-transparent dark:from-muted/40 dark:via-muted/10" />
        <div aria-hidden className="absolute -left-40 top-24 -z-[1] h-96 w-96 rounded-full bg-btn-border/15 blur-3xl" />
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-btn-border/60 bg-tint px-3.5 py-1.5 text-xs font-medium text-foreground shadow-soft">
                  <span className="relative flex h-2 w-2" aria-hidden>
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-btn-border opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-btn-border" />
                  </span>
                  <Handshake className="h-3.5 w-3.5 text-icon" aria-hidden />
                  Partner Programme · Applications open
                </span>
              </Reveal>
              <HeroTitle text="Grow together with Instastrategix" className="mt-5 max-w-xl lg:text-[2.75rem]" />
              <Reveal delay={0.25}>
                <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base">
                  We partner with consultants, agencies and technology companies whose clients need marketing, search and AI
                  automation done properly. Every partnership is shaped around your clients and agreed in writing.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
                  {HERO_POINTS.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full icon-tile text-icon">
                        <Check className="h-3 w-3" aria-hidden />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.35}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button href="/partners/apply" size="lg">
                    Apply to partner <ArrowUpRight className="h-4 w-4" />
                  </Button>
                  <Button href="#tracks" variant="outline" size="lg">
                    Ways to partner
                  </Button>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.2} direction="none">
              <div className="relative">
                <div aria-hidden className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-btn-border/25 via-transparent to-steel/20 blur-2xl" />
                <PartnerArt />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- Who we partner with ---------- */}
      <section aria-label="Who we partner with" className="border-y border-border bg-muted/30 py-6">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
            <p className="shrink-0 text-xs font-semibold uppercase tracking-wider text-icon">Who we partner with</p>
            <ul className="flex flex-wrap gap-2">
              {PROFILES.map((p) => (
                <li key={p} className="rounded-full border border-border bg-background/70 px-3.5 py-1.5 text-sm">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ---------- Tracks ---------- */}
      <Section id="tracks" className="scroll-mt-28 bg-muted/30 py-16 md:py-24">
        <SectionHeading size="compact" eyebrow="Ways to partner" title="Choose the partnership that fits how you work" />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {partnerTracks.map((t, i) => {
            const dark = i === 1;
            return (
              <Reveal key={t.type} delay={i * 0.06} className="h-full">
                <article
                  id={t.type}
                  className={cn(
                    "relative flex h-full scroll-mt-32 flex-col overflow-hidden rounded-4xl p-6 md:p-7",
                    dark ? "bg-foreground text-background" : "silver-frame bg-card"
                  )}
                >
                  {dark && <div aria-hidden className="absolute inset-0 bg-grid-dark bg-[size:28px_28px] opacity-20" />}
                  <div className="relative flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl icon-tile text-icon">
                      <t.icon className="h-6 w-6" aria-hidden />
                    </span>
                    <span className="numeral-outline font-display text-4xl font-semibold leading-none opacity-70">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h2 className="relative mt-6 font-display text-xl font-semibold tracking-tight">{t.title}</h2>
                  <p className={cn("relative mt-2 text-sm leading-relaxed", dark ? "text-background/75" : "text-muted-foreground")}>{t.description}</p>
                  <p className={cn("relative mt-4 text-sm leading-relaxed", dark ? "text-background/75" : "text-muted-foreground")}>
                    <span className={cn("font-semibold", dark ? "text-background" : "text-foreground")}>For: </span>
                    {t.who}
                  </p>
                  <ul className="relative mt-5 flex-1 space-y-2.5">
                    {t.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5 text-sm leading-snug">
                        <span className={cn("mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full", dark ? "bg-background text-foreground" : "icon-tile text-icon")}>
                          <Check className="h-2.5 w-2.5" aria-hidden />
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <Button href={`/partners/apply?type=${t.type}`} variant={dark ? "inverse" : "outline"} className="relative mt-7 w-full">
                    {t.cta} <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* ---------- What partners can expect ---------- */}
      <Section className="py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading size="compact" eyebrow="What to expect" title="How we treat partners and their clients" />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">The same commitments we make to clients apply to the people you introduce.</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partnerPromises.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05} className="h-full">
              <div className="glass-card h-full p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl icon-tile text-icon">
                  <p.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- How it works ---------- */}
      <Section className="bg-muted/30 py-16 md:py-24">
        <SectionHeading size="compact" eyebrow="How it works" title="From application to first introduction" />
        <ol className="relative mt-10 grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          <span aria-hidden className="absolute left-0 right-0 top-[1.375rem] hidden h-px bg-gradient-to-r from-transparent via-steel/60 to-transparent lg:block" />
          {partnerSteps.map((s, i) => (
            <li key={s.title} className="relative">
              <Reveal delay={i * 0.08} className="flex h-full flex-col">
                <span className="relative z-[1] flex h-11 w-11 items-center justify-center rounded-full bg-foreground font-display text-sm font-semibold text-background ring-8 ring-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="mt-6 flex-1 rounded-3xl border border-border bg-card/70 p-5">
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---------- Apply band ---------- */}
      <Section className="py-12 md:py-16">
        <Reveal>
          <div className="silver-frame relative overflow-hidden rounded-4xl bg-gradient-to-r from-tint via-background to-tint p-6 md:p-10">
            <span aria-hidden className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-btn-border/20 blur-3xl" />
            <span aria-hidden className="absolute -bottom-20 right-10 h-56 w-56 rounded-full bg-steel/20 blur-3xl" />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl icon-tile text-icon">
                  <Handshake className="h-7 w-7" aria-hidden />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold tracking-tight md:text-2xl">Ready to apply?</h2>
                  <p className="mt-1 text-sm text-muted-foreground">It takes about three minutes. We read every application.</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href="/partners/apply" size="lg">
                  Start your application <ArrowUpRight className="h-4 w-4" />
                </Button>
                <Button href="/contact#form" variant="outline" size="lg">
                  Ask a question first
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* ---------- FAQ ---------- */}
      <Section className="py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <SectionHeading size="compact" eyebrow="FAQ" title="Partner questions, answered" />
          <FAQ items={partnerFAQ} />
        </div>
      </Section>

      <CTA
        title="Let's build something together"
        description="Tell us about your business and your clients. We'll get back to you with questions or a time for an intro call."
        primaryLabel="Apply to partner"
        primaryHref="/partners/apply"
        secondaryLabel="Talk to us first"
        secondaryHref="/contact#form"
      />
    </>
  );
}
