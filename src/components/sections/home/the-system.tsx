"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/shared/reveal";
import { StaggerGroup, staggerItem } from "@/components/shared/reveal";
import { systemLayers } from "@/data/home";

export function TheSystem() {
  return (
    <section className="section-pad">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden dark brand-panel rounded-5xl px-6 py-14 text-foreground sm:px-10 md:px-14 md:py-20">
            <div className="absolute inset-0 bg-grid-dark bg-[size:44px_44px] opacity-20" />
            <div
              aria-hidden
              className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-btn-border/20 blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl text-center">
              <Badge className="mx-auto border-foreground/20 bg-foreground/10 text-foreground/80">
                How we think about AI systems
              </Badge>
              <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                Intelligence needs an environment to become useful.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/70 md:text-lg">
                A reliable AI capability is rarely just a model. It may
                require:
              </p>
            </div>

            <StaggerGroup className="relative mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {systemLayers.map((layer) => (
                <motion.div
                  key={layer.title}
                  variants={staggerItem}
                  className="rounded-3xl border border-foreground/15 bg-foreground/5 p-5 backdrop-blur"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground/10">
                    <layer.icon className="h-5 w-5 text-steel-soft" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold">{layer.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-foreground/60">
                    {layer.description}
                  </p>
                </motion.div>
              ))}
            </StaggerGroup>

            <Reveal delay={0.1}>
              <p className="relative mt-12 text-balance text-center font-display text-lg italic text-foreground/80 md:text-xl">
                We build the system around the intelligence — not just the
                intelligence itself.
              </p>
            </Reveal>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
