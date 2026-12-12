"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, staggerItem } from "@/components/shared/reveal";
import { insightTopics } from "@/data/home";

/** 11 — insights & research. */
export function WhatWeShare() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Thinking that moves business forward"
        title="We Share What We're Learning."
        description="Digital technology, search and customer behaviour continue to change. Keeping up with those changes requires more than following headlines. Through our insights and research, we explore the developments that matter to businesses and the practical ways they can be applied."
      />
      <StaggerGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {insightTopics.map((topic) => (
          <motion.div key={topic.title} variants={staggerItem} className="glass-card p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl icon-tile text-icon">
              <topic.icon className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="mt-5 text-base font-semibold">{topic.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{topic.description}</p>
          </motion.div>
        ))}
        <motion.div variants={staggerItem} className="h-full">
          <Link
            href="/blog"
            className="group flex h-full flex-col justify-between rounded-4xl bg-panel p-6 text-snow transition-shadow duration-300 hover:shadow-glow"
          >
            <p className="text-sm leading-relaxed text-snow/70">Articles, guides and research from our team.</p>
            <span className="mt-8 inline-flex items-center gap-1.5 font-display text-xl font-semibold">
              Explore Our Insights
              <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>
        </motion.div>
      </StaggerGroup>
    </Section>
  );
}
