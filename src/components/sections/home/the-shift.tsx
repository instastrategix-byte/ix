"use client";

import { Search, Lightbulb, ShieldCheck, MousePointerClick, Globe, Palette, Gauge, Workflow } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { FlowChain } from "@/components/shared/flow-chain";

/** What your audience needs, in order. */
const AUDIENCE = [
  { label: "Discover you", icon: Search },
  { label: "Understand you", icon: Lightbulb },
  { label: "Trust you", icon: ShieldCheck },
  { label: "Take the next step", icon: MousePointerClick },
];

/** The bigger picture we look at. */
const BIGGER_PICTURE = [
  { label: "How people find your business", icon: Globe },
  { label: "How your brand communicates", icon: Palette },
  { label: "How your website performs", icon: Gauge },
  { label: "How your processes support the customer journey", icon: Workflow },
];

export function TheShift() {
  return (
    <Section id="the-shift">
      <SectionHeading
        eyebrow="The way we think about growth"
        title="Marketing Should Do More Than Generate Attention."
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div className="max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          <Reveal>
            <p>
              A successful digital presence isn&apos;t built through disconnected campaigns, occasional posts or a website that
              simply looks good.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="font-medium text-foreground">It takes a connected approach.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              Your audience needs to discover you, understand what makes your business different, trust what you offer and have a
              clear reason to take the next step.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p>That&apos;s where strategy, creative communication and technology work together.</p>
          </Reveal>
        </div>

        <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          <Reveal delay={0.1}>
            <p>
              At Instastrategix, we look at the bigger picture: how people find your business, how your brand communicates, how
              your website performs and how your internal processes support the customer journey.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="font-medium text-foreground">
              The result is a more considered digital ecosystem, built around your business rather than another collection of
              marketing activities.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        <Reveal className="glass-card p-7">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">What your audience needs</p>
          <div className="mt-5">
            <FlowChain items={AUDIENCE} size="sm" />
          </div>
        </Reveal>
        <Reveal delay={0.08} className="glass-card p-7">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">The bigger picture we look at</p>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {BIGGER_PICTURE.map((item) => (
              <li key={item.label} className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl icon-tile text-icon">
                  <item.icon className="h-4 w-4" aria-hidden />
                </span>
                {item.label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
