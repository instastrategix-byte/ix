"use client";

import Link from "next/link";
import { Inbox, Copy, Database, Bot, Users, CheckCircle2, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { FlowChain } from "@/components/shared/flow-chain";

const OLD_MODEL = [
  { label: "Enquiry", icon: Inbox },
  { label: "Copied by hand", icon: Copy },
  { label: "CRM", icon: Database },
];

const NEW_MODEL = [
  { label: "Enquiry", icon: Inbox },
  { label: "AI Agent", icon: Bot },
  { label: "Your Team", icon: Users },
  { label: "Follow-up Sent", icon: CheckCircle2 },
];

export function TheShift() {
  return (
    <Section id="the-shift">
      <SectionHeading
        eyebrow="AI automation for business"
        title="Make Your Business Work Smarter with AI."
      />

      <div className="mt-10 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
        <Reveal>
          <p>
            Most teams lose hours every week to work that follows the same
            pattern: copying enquiries into the CRM, answering the same
            questions, chasing follow-ups and building reports by hand.
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="font-medium text-foreground">
            AI automation takes that repetitive work off their plate.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p>
            We build AI agents and intelligent workflows that qualify leads,
            route requests, keep systems in sync and draft responses for your
            team to approve. People stay in charge of the decisions that
            matter; the routine work simply gets done.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p>
            The result is faster response times, cleaner data and more of your
            team&apos;s time spent on customers and growth.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <Link
            href="/services/ai-automation"
            className="group inline-flex items-center gap-1.5 font-semibold text-foreground underline-offset-4 hover:underline"
          >
            Explore AI automation services
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        <Reveal className="glass-card p-7">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Without automation
          </p>
          <div className="mt-5">
            <FlowChain items={OLD_MODEL} size="sm" />
          </div>
        </Reveal>
        <Reveal delay={0.08} className="glass-card p-7">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            With an AI workflow
          </p>
          <div className="mt-5">
            <FlowChain items={NEW_MODEL} size="sm" />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
