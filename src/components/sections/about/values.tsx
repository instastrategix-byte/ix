"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, staggerItem } from "@/components/shared/reveal";
import { values } from "@/data/about";

/** How we work: six commitments, the first on a dark card for emphasis. */
export function AboutValues() {
  return (
    <Section className="bg-muted/30 py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading size="compact" eyebrow="How we work" title="Commitments you can hold us to" />
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          The same rules apply whether it&apos;s a one-off audit or an ongoing growth programme.
        </p>
      </div>
      <StaggerGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {values.map((value, i) => (
          <motion.div
            key={value.title}
            variants={staggerItem}
            className={
              i === 0
                ? "relative overflow-hidden rounded-4xl bg-foreground p-6 text-background"
                : "glass-card p-6 transition-[border-color,box-shadow] duration-300 hover:border-steel/50 hover:shadow-glow"
            }
          >
            {i === 0 && <div aria-hidden className="absolute inset-0 bg-grid-dark bg-[size:28px_28px] opacity-20" />}
            <div className="relative flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl icon-tile text-icon">
                <value.icon className="h-5 w-5" />
              </span>
              <span className={i === 0 ? "font-display text-sm text-background/40" : "font-display text-sm text-muted-foreground/60"}>
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="relative mt-6 text-lg font-semibold">{value.title}</h3>
            <p className={i === 0 ? "relative mt-2 text-sm leading-relaxed text-background/70" : "relative mt-2 text-sm leading-relaxed text-muted-foreground"}>
              {value.description}
            </p>
          </motion.div>
        ))}
      </StaggerGroup>
    </Section>
  );
}
