import type { Metadata } from "next";
import { Handshake } from "lucide-react";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { partnerSteps, partnerTracks } from "@/data/partners";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/reveal";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { HeroTitle } from "@/components/sections/services/hero-title";
import { PartnerForm } from "@/components/forms/partner-form";

export const metadata: Metadata = buildMetadata({
  title: "Apply to Partner | Instastrategix Partner Programme",
  absoluteTitle: true,
  path: "/partners/apply",
  description:
    "Apply to the Instastrategix partner programme as a referral, agency or technology partner. Tell us about your clients and the partnership you have in mind.",
});

export default function PartnerApplyPage() {
  const crumbs = [
    { label: "Partners", href: "/partners" },
    { label: "Apply", href: "/partners/apply" },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />

      <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
        <GradientBackdrop />
        <div aria-hidden className="absolute inset-0 -z-[1] bg-gradient-to-b from-[#F1F2F3] via-[#F7F7F8]/60 to-transparent dark:from-muted/40 dark:via-muted/10" />
        <div aria-hidden className="absolute -left-40 top-24 -z-[1] h-96 w-96 rounded-full bg-btn-border/15 blur-3xl" />
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-btn-border/60 bg-tint px-3.5 py-1.5 text-xs font-medium text-foreground shadow-soft">
                  <span className="relative flex h-2 w-2" aria-hidden>
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-btn-border opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-btn-border" />
                  </span>
                  <Handshake className="h-3.5 w-3.5 text-icon" aria-hidden />
                  Partner application
                </span>
              </Reveal>
              <HeroTitle text="Apply to partner with us" className="mt-5 max-w-md lg:text-[2.5rem]" />
              <Reveal delay={0.25}>
                <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base">
                  Tell us who you are and who you work with. We read every application and follow up with questions or a time for
                  an intro call.
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <ul className="mt-8 space-y-3">
                  {partnerTracks.map((t) => (
                    <li key={t.type} className="flex gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl icon-tile text-icon">
                        <t.icon className="h-4 w-4" aria-hidden />
                      </span>
                      <div>
                        <p className="text-sm font-semibold">{t.title}</p>
                        <p className="text-xs leading-relaxed text-muted-foreground">{t.who}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.35}>
                <div className="mt-8 rounded-3xl border border-border bg-card/70 p-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-icon">What happens next</p>
                  <ol className="mt-3 space-y-2">
                    {partnerSteps.map((s, i) => (
                      <li key={s.title} className="flex gap-3 text-sm">
                        <span className="font-display text-xs font-semibold text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                        <span>
                          <span className="font-medium">{s.title}.</span> <span className="text-muted-foreground">{s.description}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              <PartnerForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
