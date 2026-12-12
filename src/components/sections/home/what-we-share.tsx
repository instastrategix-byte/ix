"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, staggerItem } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { shareTopics } from "@/data/home";

export function WhatWeShare() {
  return (
    <Section>
      <SectionHeading
        title="We share what we learn."
        description="We don't want the company to be another brand publishing generic AI news. We share practical thinking from the systems we study and build."
      />
      <StaggerGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shareTopics.map((topic) => (
          <motion.div key={topic.title} variants={staggerItem} className="glass-card p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl icon-tile text-icon">
              <topic.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-base font-semibold">{topic.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {topic.description}
            </p>
          </motion.div>
        ))}
      </StaggerGroup>
      <div className="mt-10">
        <Button href="/blog" variant="outline" size="lg">
          Read Our Thinking <ArrowUpRight className="h-4 w-4" />
        </Button>
      </div>
    </Section>
  );
}
