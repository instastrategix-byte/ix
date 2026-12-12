import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import { services } from "@/data/services";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { CTA } from "@/components/sections/cta";
import { ServicesGrid } from "@/components/sections/services/services-grid";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  path: "/services",
  description:
    "SEO, website development, AI automation, Google Ads, ecommerce, local SEO, branding and email marketing: what each includes, how we work and where to start.",
  keywords: ["digital marketing", "SEO", "AI automation", "web development"],
});

/** Goal-first routing for visitors who don't yet know which service they need. */
const STARTING_POINTS: { goal: string; detail: string; slugs: string[] }[] = [
  { goal: "More enquiries from Google", detail: "Rank for the services you sell, nationally or in the places you work.", slugs: ["seo", "local-seo"] },
  { goal: "Leads this month, not next year", detail: "Paid search reaches buyers who are searching right now.", slugs: ["google-ads"] },
  { goal: "A website that converts", detail: "Fast, accessible pages built around one clear next step.", slugs: ["website-development"] },
  { goal: "More online sales", detail: "Storefront, conversion and retention working together.", slugs: ["ecommerce", "email-marketing"] },
  { goal: "Less manual admin", detail: "Automate qualification, follow-up and data entry, with people still in charge.", slugs: ["ai-automation"] },
  { goal: "A brand that looks the part", detail: "Positioning and identity that justify a premium price.", slugs: ["branding"] },
];

const PRINCIPLES = [
  { title: "Scoped before we start", body: "You see the plan, the deliverables and the timeline before you commit." },
  { title: "Measured against your baseline", body: "We report on your numbers, not on industry averages or someone else's case study." },
  { title: "Honest about fit", body: "If a service is the wrong lever for your goal, we'll tell you, even if that means a smaller project." },
  { title: "You own your accounts", body: "Ad accounts, analytics, code and content stay in your name." },
];

const titleOf = new Map(services.map((s) => [s.slug, s.title]));

export default function ServicesPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} services`,
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.title,
      url: `${siteConfig.url}/services/${s.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(itemList)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema([{ label: "Services", href: "/services" }]))} />
      <PageHero
        eyebrow="Services"
        title="Everything you need to grow, in one place"
        description="Strategy, creative, engineering and AI working as one system. Pick a service below, or start from the outcome you want."
      />
      <ServicesGrid />

      <Section className="bg-muted/30">
        <SectionHeading eyebrow="Where to start" title="Start from the outcome, not the service" description="Not sure what you need? Find the goal closest to yours." />
        <ul className="mt-12 divide-y divide-border border-y border-border">
          {STARTING_POINTS.map((p, i) => (
            <li key={p.goal}>
              <Reveal delay={i * 0.03} className="grid gap-3 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto] md:items-center md:gap-8">
                <h3 className="text-lg font-semibold">{p.goal}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.detail}</p>
                <div className="flex flex-wrap gap-2">
                  {p.slugs.map((slug) => (
                    <Link
                      key={slug}
                      href={`/services/${slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
                    >
                      {titleOf.get(slug)} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  ))}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading eyebrow="How we work" title="The same principles, whichever service you choose" />
        <div className="mt-12 grid gap-px overflow-hidden rounded-4xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p, i) => (
            <div key={p.title} className="bg-background p-7">
              <span className="font-display text-3xl font-semibold text-muted-foreground/30">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-semibold">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTA title="Not sure which service you need? Let's map it out together." />
    </>
  );
}
