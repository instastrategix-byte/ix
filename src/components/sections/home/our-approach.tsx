"use client";

import { Search, Lightbulb, Blocks, Rocket, ShieldCheck, LineChart, ArrowDownRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/shared/reveal";
import { homeProcessSteps } from "@/data/home";
import { cn } from "@/lib/utils";

const icons: LucideIcon[] = [Search, Lightbulb, Blocks, Rocket, ShieldCheck, LineChart];

export function OurApproach() {
  return (
    <Section id="our-approach" className="overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-grid-light bg-[size:44px_44px] opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)] dark:bg-grid-dark"
      />

      <div className="relative max-w-2xl">
        <Reveal>
          <Badge>A clear process. Shared direction.</Badge>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight text-gradient sm:text-4xl md:text-5xl">
            From Understanding the Problem to Making Progress.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Good work starts with understanding. We keep our process
            structured so that priorities, responsibilities and progress
            remain clear.
          </p>
        </Reveal>
        <ArrowDownRight
          aria-hidden
          className="absolute -right-2 top-2 hidden h-10 w-10 text-muted-foreground/40 lg:block"
        />
      </div>

      <div className="relative mx-auto mt-16 max-w-5xl">
        <span
          aria-hidden
          className="absolute top-3 h-[calc(100%-3rem)] border-l border-dashed border-btn-border/40 left-[10px] md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-8 md:space-y-4">
          {homeProcessSteps.map((step, i) => {
            const onRight = i % 2 === 0;
            const Icon = icons[i] ?? Search;
            return (
              <div key={step.index} className="relative md:grid md:grid-cols-2 md:gap-16">
                <span
                  aria-hidden
                  className="absolute top-6 z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 border-background bg-btn-border shadow-[0_0_0_4px_hsl(var(--tint))] left-[1px] md:left-1/2 md:-translate-x-1/2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-background" />
                </span>

                <Reveal
                  direction={onRight ? "left" : "right"}
                  className={cn(
                    "pl-9 md:pl-0",
                    onRight ? "md:col-start-2 md:pl-16" : "md:col-start-1 md:pr-16"
                  )}
                >
                  <div
                    className={cn(
                      "glass-card group relative p-6 sm:p-7",
                      onRight ? "md:mr-auto" : "md:ml-auto",
                      "md:max-w-md"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl icon-tile text-icon">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          Step {step.index}
                        </p>
                        <h3 className="font-display text-xl font-semibold leading-tight">
                          {step.title}
                        </h3>
                      </div>
                    </div>
                    <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {step.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
      <Reveal>
        <div className="relative mx-auto mt-14 max-w-3xl rounded-4xl border border-btn-border/50 bg-card/80 p-6 text-center md:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-icon">Our principle</p>
          <p className="mt-3 text-balance font-display text-lg font-medium leading-relaxed md:text-xl">
            Clear thinking before execution. Consistent communication throughout. Continuous improvement as the work develops.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
