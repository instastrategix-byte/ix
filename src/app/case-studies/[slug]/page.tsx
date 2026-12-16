import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Globe } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { CTA } from "@/components/sections/cta";
import { Reveal } from "@/components/shared/reveal";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const study = caseStudies.find((s) => s.slug === params.slug);
  if (!study) return buildMetadata({ title: "Case Study" });
  return buildMetadata({
    title: `${study.client} case study`,
    path: `/case-studies/${study.slug}`,
    description: study.summary,
  });
}

function hostOf(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function CaseStudyPage({ params }: Params) {
  const study = caseStudies.find((s) => s.slug === params.slug);
  if (!study) notFound();

  const facts = [
    { label: "Client", value: study.client },
    { label: "Industry", value: study.industry },
    { label: "Location", value: study.location },
    { label: "Platform", value: study.tech.join(", ") },
  ];

  return (
    <>
      <PageHero eyebrow={study.category} title={study.title} description={study.summary} />

      <Section className="pt-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> All case studies
          </Link>
          {/* Live address shown as text only: the site links to our own pages, not to other websites. */}
          <p className="inline-flex items-center gap-1.5 rounded-full border border-btn-border/60 px-4 py-2 text-sm">
            <Globe className="h-4 w-4 text-muted-foreground" aria-hidden />
            Live at <span className="font-medium">{hostOf(study.url)}</span>
          </p>
        </div>

        {/* Screenshots: desktop with the mobile view beside it */}
        <Reveal>
          <div className="mt-10 grid items-end gap-5 md:grid-cols-[1fr_auto]">
            <figure className="glass-card overflow-hidden">
              <Image
                src={study.images.desktop}
                alt={`${study.client} website on desktop`}
                width={1440}
                height={900}
                priority
                sizes="(min-width: 1280px) 960px, (min-width: 768px) 75vw, 100vw"
                className="h-auto w-full"
              />
            </figure>
            <figure className="glass-card mx-auto w-[200px] overflow-hidden rounded-[1.75rem] md:w-[220px]">
              <Image
                src={study.images.mobile}
                alt={`${study.client} website on mobile`}
                width={390}
                height={844}
                sizes="220px"
                className="h-auto w-full"
              />
            </figure>
          </div>
        </Reveal>

        {/* Project facts */}
        <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="glass-card p-5">
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">{f.label}</dt>
              <dd className="mt-1.5 text-sm font-medium leading-snug">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6">
          <h2 className="sr-only">What we did</h2>
          <ul className="flex flex-wrap gap-2" aria-label="What we did">
            {study.services.map((s) => (
              <li key={s} className="rounded-full border border-btn-border/60 px-3 py-1 text-xs font-medium">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="pt-4">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div>
              <h2 className="text-2xl font-semibold md:text-3xl">The challenge</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{study.challenge}</p>
            </div>
          </Reveal>
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">Our approach</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {study.approach.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.05} className="h-full">
                  <div className="glass-card h-full p-6">
                    <span className="font-display text-2xl font-semibold text-muted-foreground/40">
                      0{i + 1}
                    </span>
                    <h3 className="mt-2 font-semibold">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section className="pt-4">
        <h2 className="text-2xl font-semibold md:text-3xl">What we delivered</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {study.delivered.map((d) => (
            <li key={d} className="flex items-start gap-3 text-sm leading-relaxed">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-btn-border" aria-hidden />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </Section>

      {study.images.sections.length > 0 && (
        <Section className="pt-4">
          <h2 className="text-2xl font-semibold md:text-3xl">From the live site</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {study.images.sections.map((img, i) => (
              <Reveal key={img.src} delay={i * 0.05}>
                <figure className="glass-card overflow-hidden">
                  <Image
                    src={img.src}
                    alt={`${study.client}: ${img.caption}`}
                    width={1440}
                    height={900}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-auto w-full border-b border-border"
                  />
                  <figcaption className="px-5 py-4 text-sm text-muted-foreground">{img.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <CTA title="Want a website and growth plan built like this?" />
    </>
  );
}
