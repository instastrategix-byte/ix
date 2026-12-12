import type { Metadata } from "next";
import { MapPin, Briefcase } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { ApplicationForm } from "@/components/forms/application-form";
import { jobs, benefits } from "@/data/careers";

export const metadata: Metadata = buildMetadata({
  title: "Careers",
  path: "/careers",
  description:
    "Join Instastrategix — a remote, senior-only team building premium marketing and AI automation. See open roles.",
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Do the best work of your career"
        description="We're a small, senior, fully remote team that ships premium work fast. If that sounds like your kind of place, we'd love to meet you."
      />

      <Section className="pt-4">
        <SectionHeading eyebrow="Benefits" title="Why you'll love it here" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, i) => (
            <Reveal key={benefit.title} delay={i * 0.04}>
              <div className="glass-card h-full p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl icon-tile text-icon">
                  <benefit.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-muted/30" id="openings">
        <SectionHeading eyebrow="Open positions" title="Roles we're hiring for" />
        <div className="mt-12 space-y-4">
          {jobs.map((job, i) => (
            <Reveal key={job.slug} delay={i * 0.05}>
              <a
                href="#apply"
                className="glass-card flex flex-col gap-4 p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <h3 className="text-lg font-semibold">{job.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{job.description}</p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4" /> {job.department}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" /> {job.location}
                  </span>
                  <span className="rounded-full border border-border px-3 py-1">{job.type}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="apply">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <SectionHeading
            eyebrow="Apply"
            title="Tell us who you are"
            description="One short form. No cover-letter theatre — just show us how you think and what you've shipped."
          />
          <ApplicationForm />
        </div>
      </Section>
    </>
  );
}
