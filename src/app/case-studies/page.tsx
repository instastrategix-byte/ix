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
    "Deep dives into how Instastrategix drove measurable growth — the problem, the solution, and the results.",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="Real problems, measurable results"
        description="No vanity metrics. Each story walks through the challenge, what we built, and the numbers that moved."
      />
      <Section className="pt-4">
        <div className="grid gap-4 md:grid-cols-2">
          {caseStudies.map((study, i) => (
            <Reveal key={study.slug} delay={i * 0.05}>
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA title="Want results like these for your brand?" />
    </>
  );
}
