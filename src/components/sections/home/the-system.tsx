"use client";

import { motion } from "framer-motion";
import { Search, MonitorSmartphone, Inbox, BrainCircuit, UserCheck, Send, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/shared/reveal";
import { StaggerGroup, staggerItem } from "@/components/shared/reveal";
import { journeySteps } from "@/data/home";

const ICONS: LucideIcon[] = [Search, MonitorSmartphone, Inbox, BrainCircuit, UserCheck, Send];

/** 04 — one connected digital system, from first search to enquiry. */
export function TheSystem() {
  return (
    <section className="section-pad">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden dark brand-panel rounded-5xl px-6 py-14 text-foreground sm:px-10 md:px-14 md:py-20">
            <div className="absolute inset-0 bg-grid-dark bg-[size:44px_44px] opacity-20" />
            <div aria-hidden className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

            <div className="relative mx-auto max-w-2xl text-center">
              <Badge className="mx-auto border-foreground/20 bg-foreground/10 text-foreground/80">One connected digital system</Badge>
              <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                From the First Search to a Meaningful Business Enquiry.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/70 md:text-lg">
                Your marketing, website, creative content and internal processes should support one another. Here&apos;s an example
                of how a connected digital growth journey can work.
              </p>
            </div>

            <StaggerGroup className="relative mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {journeySteps.map((step, i) => {
                const Icon = ICONS[i] ?? Search;
                return (
                  <motion.div
                    key={step.index}
                    variants={staggerItem}
                    className="rounded-3xl border border-foreground/15 bg-foreground/5 p-5 backdrop-blur"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground/10">
                        <Icon className="h-5 w-5 text-steel-soft" aria-hidden />
                      </span>
                      <span className="font-mono text-xs text-foreground/50">{step.index}</span>
                    </div>
                    <h3 className="mt-4 text-sm font-semibold">{step.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-foreground/65">{step.description}</p>
                  </motion.div>
                );
              })}
            </StaggerGroup>

            <Reveal delay={0.1}>
              <div className="relative mx-auto mt-12 max-w-3xl text-center">
                <p className="text-sm leading-relaxed text-foreground/70 md:text-base">
                  <span className="font-semibold text-foreground">The bigger picture:</span> Better discovery. Stronger
                  communication. More organised operations. A connected experience from first interaction onwards.
                </p>
                <p className="mt-5 text-balance font-display text-lg italic text-foreground/85 md:text-xl">
                  AI supports the process. Your people remain in control.
                </p>
              </div>
            </Reveal>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
