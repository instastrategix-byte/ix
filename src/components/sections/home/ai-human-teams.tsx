"use client";

import { Users, Bot } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

const PEOPLE_BRING = ["Judgement", "Experience", "Creativity", "Accountability", "Relationships"];

const AI_BRINGS = [
  "Scale",
  "Speed",
  "Pattern recognition",
  "Continuous analysis",
  "Information processing",
  "Execution across defined workflows",
];

export function AIHumanTeams() {
  return (
    <Section className="bg-muted/30">
      <SectionHeading
        title="The future of work isn't simply human or AI."
        description="It's both."
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <Reveal className="glass-card p-7">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl icon-tile text-icon">
            <Users className="h-5 w-5" />
          </span>
          <h3 className="mt-5 text-lg font-semibold">People bring</h3>
          <ul className="mt-3 space-y-2">
            {PEOPLE_BRING.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-muted-foreground">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="glass-card p-7">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl icon-tile text-icon">
            <Bot className="h-5 w-5" />
          </span>
          <h3 className="mt-5 text-lg font-semibold">AI can bring</h3>
          <ul className="mt-3 space-y-2">
            {AI_BRINGS.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-muted-foreground">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <p className="mt-10 max-w-2xl text-balance text-lg font-medium leading-relaxed md:text-xl">
          The most interesting systems are created when these capabilities
          are designed to work together.
        </p>
      </Reveal>
    </Section>
  );
}
