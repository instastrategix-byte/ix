import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { industries } from "@/data/industries";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { CTA } from "@/components/sections/cta";
import { Reveal } from "@/components/shared/reveal";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const industry = industries.find((i) => i.slug === params.slug);
  if (!industry) return buildMetadata({ title: "Industry" });
  return buildMetadata({
    title: `${industry.name} Marketing`,
    path: `/industries/${industry.slug}`,
    description: industry.description,
  });
}

export default function IndustryPage({ params }: Params) {
  const industry = industries.find((i) => i.slug === params.slug);
  if (!industry) notFound();

  return (
    <>
      <PageHero
        eyebrow="Industry"
        title={`${industry.name} growth, engineered`}
        description={industry.description}
      />
      <Section className="pt-4">
        <Link
          href="/industries"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> All industries
        </Link>
        <h2 className="mt-10 text-2xl font-semibold md:text-3xl">
          What we drive for {industry.name.toLowerCase()} brands
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {industry.outcomes.map((outcome, i) => (
            <Reveal key={outcome} delay={i * 0.05}>
              <div className="glass-card flex items-center gap-4 p-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl icon-tile text-icon">
                  <Check className="h-4 w-4" />
                </span>
                <span className="font-medium">{outcome}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA title={`Ready to grow your ${industry.name.toLowerCase()} brand?`} />
    </>
  );
}
