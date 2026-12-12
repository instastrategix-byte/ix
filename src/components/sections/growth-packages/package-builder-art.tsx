"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { growthPackages } from "@/data/growth-packages";
import { services } from "@/data/services";
import { useArt } from "@/components/sections/services/art/stage";
import { cn } from "@/lib/utils";

/** The 12 core services, in the order shown on the capability grid. */
const GRID = [
  "digital-marketing-strategy",
  "seo",
  "local-seo",
  "geo-ai-search",
  "google-ads",
  "meta-ads",
  "content-marketing",
  "social-media",
  "website-development",
  "marketing-funnels",
  "lead-generation",
  "ai-automation",
] as const;

const SHORT: Record<(typeof GRID)[number], string> = {
  "digital-marketing-strategy": "Strategy",
  seo: "SEO",
  "local-seo": "Local SEO",
  "geo-ai-search": "AI search",
  "google-ads": "Google Ads",
  "meta-ads": "Meta Ads",
  "content-marketing": "Content",
  "social-media": "Social",
  "website-development": "Website",
  "marketing-funnels": "Funnels",
  "lead-generation": "Leads",
  "ai-automation": "Automation",
};

const PHASES = ["Audit", "Build & launch", "Optimise"];

const serviceBySlug = new Map(services.map((s) => [s.slug, s]));

/**
 * Hero illustration: a package builder that cycles through the packages,
 * lighting up the services each one combines, above a 90-day timeline.
 * Decorative; it only cycles while on screen.
 */
export function PackageBuilderArt() {
  const { ref, live } = useArt();
  const [index, setIndex] = useState(1);
  const pkg = growthPackages[index];
  const active = new Set<string>(pkg.services);

  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % growthPackages.length), 3200);
    return () => clearInterval(t);
  }, [live]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Illustration: a package builder combining services such as SEO, ads, content and AI automation into one package, with a 90-day timeline"
      className="relative"
    >
      {/* Soft halo */}
      <div aria-hidden className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-tint via-transparent to-steel-soft/30 blur-2xl" />

      <div aria-hidden className="silver-frame relative overflow-hidden rounded-[2rem] bg-card/90 p-5 shadow-soft backdrop-blur-xl md:p-6">
        <div className="absolute inset-0 bg-grid-light bg-[size:28px_28px] opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)] dark:bg-grid-dark" />

        {/* Package tabs */}
        <div className="relative flex items-center justify-between gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-icon">Package builder</p>
          <div className="flex gap-1.5">
            {growthPackages.map((p, i) => (
              <span
                key={p.id}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-xl border transition-colors duration-500",
                  i === index ? "border-btn-border bg-foreground text-background" : "border-border bg-background/70 text-icon"
                )}
              >
                <p.icon className="h-3.5 w-3.5" />
              </span>
            ))}
          </div>
        </div>

        {/* Selected package */}
        <div className="relative mt-5 h-[4.25rem]">
          <motion.div key={pkg.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <p className="font-display text-xl font-semibold tracking-tight">{pkg.name}</p>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{pkg.tagline}</p>
          </motion.div>
        </div>

        {/* Capability grid */}
        <ul className="relative mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {GRID.map((slug) => {
            const on = active.has(slug);
            const Icon = serviceBySlug.get(slug)?.icon;
            return (
              <li
                key={slug}
                className={cn(
                  "flex items-center gap-2 rounded-xl border px-2.5 py-2 text-[11px] font-medium transition-[background-color,border-color,color,opacity] duration-500",
                  on ? "border-btn-border/70 bg-tint text-foreground shadow-soft" : "border-border bg-background/50 text-muted-foreground opacity-60"
                )}
              >
                {Icon && <Icon className={cn("h-3.5 w-3.5 shrink-0", on ? "text-btn-border" : "text-icon")} />}
                <span className="truncate">{SHORT[slug]}</span>
              </li>
            );
          })}
        </ul>

        {/* 90-day timeline */}
        <div className="relative mt-5 rounded-2xl border border-border bg-background/60 p-4">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold">First 90 days</span>
            <span className="text-muted-foreground">then month to month</span>
          </div>
          <div className="relative mt-3">
            <div className="grid grid-cols-3 gap-1.5">
              {PHASES.map((ph, i) => (
                <div key={ph}>
                  <div className={cn("h-1.5 rounded-full bg-gradient-to-r", i === 2 ? "from-btn-border to-steel-soft" : "from-steel to-btn-border")} />
                  <p className="mt-1.5 text-[10px] text-muted-foreground">{ph}</p>
                </div>
              ))}
            </div>
            <motion.span
              className="absolute top-[-3px] block h-3 w-3 rounded-full border-2 border-background bg-foreground shadow-soft"
              initial={{ left: "0%" }}
              animate={live ? { left: ["0%", "97%"] } : undefined}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </div>
      </div>

      {/* Floating chip: services count */}
      <div aria-hidden className="absolute -bottom-4 left-6 hidden sm:block">
        <motion.div
          animate={live ? { y: [0, -5, 0] } : undefined}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-2 rounded-full border border-btn-border/60 bg-background px-3.5 py-2 text-xs font-semibold shadow-soft"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-btn-border" />
          {pkg.plan === "scale" ? "Any mix of 12 services" : `${pkg.services.length} services, one plan`}
        </motion.div>
      </div>
    </div>
  );
}
