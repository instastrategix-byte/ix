import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { CTA } from "@/components/sections/cta";
import { CaseStudyCard } from "@/components/cards/case-study-card";
import { Reveal } from "@/components/shared/reveal";
import { caseStudies } from "@/data/case-studies";

export const metadata: Metadata = buildMetadata({
  title: "Case Studies",
  path: "/case-studies",
  description:
    "Client projects by Instastrategix: branding, website design and development, SEO and social media for ELVORA, the Indo-American Business Chamber and Arts Of Finance.",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="Work we have designed, built and grown"
        description="Real client projects, each with the challenge, what we did and what went live. Open any project to see the live site."
      />
      <Section className="pt-4">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study, i) => (
            <Reveal key={study.slug} delay={i * 0.05} className="h-full">
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA title="Have a project like these in mind?" />
    </>
  );
}
