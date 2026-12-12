import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { CTA } from "@/components/sections/cta";
import { Reveal } from "@/components/shared/reveal";
import { industries } from "@/data/industries";

export const metadata: Metadata = buildMetadata({
  title: "Industries",
  path: "/industries",
  description:
    "Specialized digital marketing and AI automation for healthcare, real estate, legal, SaaS, ecommerce, and more.",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Deep expertise in your world"
        description="We speak your market's language. Nine industries, one obsession: turning attention into measurable revenue."
      />
      <Section className="pt-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, i) => (
            <Reveal key={industry.slug} delay={i * 0.04}>
              <Link
                href={`/industries/${industry.slug}`}
                className="group glass-card flex h-full flex-col p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl icon-tile text-icon transition-transform duration-500 group-hover:scale-110">
                  <industry.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 flex items-center gap-1.5 text-lg font-semibold">
                  {industry.name}
                  <ArrowUpRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {industry.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA title="Don't see your industry? We adapt fast." />
    </>
  );
}
