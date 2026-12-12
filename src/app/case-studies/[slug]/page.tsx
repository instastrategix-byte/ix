import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { CTA } from "@/components/sections/cta";
import { Reveal } from "@/components/shared/reveal";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const study = caseStudies.find((s) => s.slug === params.slug);
  if (!study) return buildMetadata({ title: "Case Study" });
  return buildMetadata({
    title: study.title,
    path: `/case-studies/${study.slug}`,
    description: study.summary,
  });
}

export default function CaseStudyPage({ params }: Params) {
  const study = caseStudies.find((s) => s.slug === params.slug);
  if (!study) notFound();

  return (
    <>
      <PageHero eyebrow={study.client} title={study.title} description={study.summary} />

      <Section className="pt-4">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> All case studies
        </Link>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {study.results.map((r) => (
            <Reveal key={r.label}>
              <div className="glass-card p-6 text-center">
                <p className="font-display text-3xl font-semibold text-gradient md:text-4xl">
                  {r.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{r.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <Reveal>
            <div>
              <h2 className="text-2xl font-semibold">The problem</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{study.problem}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <h2 className="text-2xl font-semibold">The solution</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{study.solution}</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-muted/30 pt-4">
        <h2 className="text-2xl font-semibold md:text-3xl">Our process</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {study.process.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.05}>
              <div className="glass-card h-full p-6">
                <span className="font-display text-3xl font-semibold text-muted-foreground/30">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="pt-4">
        <h2 className="text-2xl font-semibold md:text-3xl">Gallery</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {study.gallery.map((label, i) => (
            <Reveal key={label} delay={i * 0.05}>
              <div className="glass-card relative flex aspect-video items-end overflow-hidden p-6">
                <div className="absolute inset-0 bg-gradient-to-br from-silver-100 to-silver-300 dark:from-silver-800 dark:to-silver-950" />
                <div className="absolute inset-0 bg-grid-light bg-[size:28px_28px] opacity-40 dark:bg-grid-dark" />
                <span className="relative rounded-full bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur">
                  {label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTA title={`Ready to write your own success story?`} />
    </>
  );
}
