"use client";

import { motion } from "framer-motion";
import { Database, Workflow, Cpu, Scale, Handshake, Users, ShieldAlert, BookOpen } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { StaggerGroup, staggerItem } from "@/components/shared/reveal";

const DIMENSIONS = [
  { label: "Data", icon: Database },
  { label: "Processes", icon: Workflow },
  { label: "Systems", icon: Cpu },
  { label: "Rules", icon: Scale },
  { label: "Customers", icon: Handshake },
  { label: "People", icon: Users },
  { label: "Risk boundaries", icon: ShieldAlert },
  { label: "Knowledge", icon: BookOpen },
];

export function ForEnterprises() {
  return (
    <Section className="bg-muted/30">
      <SectionHeading
        title="Built around your organisation — not a generic template."
        description="Every business has different:"
      />

      <StaggerGroup className="mt-8 flex flex-wrap gap-2.5">
        {DIMENSIONS.map((item) => (
          <motion.span
            key={item.label}
            variants={staggerItem}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-sm font-medium"
          >
            <item.icon className="h-4 w-4 text-muted-foreground" />
            {item.label}
          </motion.span>
        ))}
      </StaggerGroup>

      <Reveal delay={0.1} className="mt-8 max-w-2xl space-y-2 text-base leading-relaxed text-muted-foreground md:text-lg">
        <p>
          We therefore don&apos;t believe in forcing every organisation into
          the same AI solution.
        </p>
        <p className="font-medium text-foreground">
          We design systems around the actual environment in which they need
          to operate.
        </p>
      </Reveal>
    </Section>
  );
}
