"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { StaggerGroup, staggerItem } from "@/components/shared/reveal";
import { coreServiceSlugs, services } from "@/data/services";

const core = coreServiceSlugs.map((slug) => services.find((s) => s.slug === slug)!);

export function ServicesGrid() {
  return (
    <Section className="pt-4">
      <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {core.map((service) => (
          <motion.div key={service.slug} variants={staggerItem}>
            <Link
              href={`/services/${service.slug}`}
              className="group glass-card flex h-full flex-col p-7 transition-[border-color,box-shadow] duration-300 hover:border-steel/50 hover:shadow-glow"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl icon-tile text-icon transition-transform duration-500 group-hover:scale-110">
                <service.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 flex items-center gap-1.5 text-lg font-semibold">
                {service.title}
                <ArrowUpRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
              </h3>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                {service.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </Link>
          </motion.div>
        ))}
      </StaggerGroup>
    </Section>
  );
}
