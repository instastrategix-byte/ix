"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { additionalCapabilities, homeCapabilities, type HomeCapability } from "@/data/home-services";
import { cn } from "@/lib/utils";

/** Frosted glass surface shared by the list and the detail card. */
const GLASS =
  "relative overflow-hidden rounded-4xl border border-btn-border/70 bg-white/55 shadow-[inset_0_1px_0_rgb(255_255_255/0.95),inset_0_0_0_1px_rgb(255_255_255/0.35),0_18px_40px_-22px_rgb(20_50_70/0.35)] backdrop-blur-2xl backdrop-saturate-150";

function Detail({ item }: { item: HomeCapability }) {
  return (
    <>
      <p className="text-lg font-semibold leading-snug text-foreground md:text-xl">{item.tagline}</p>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground md:text-[0.9375rem]">
        {item.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-icon">Core capabilities</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {item.capabilities.map((c) => (
          <li key={c} className="rounded-full border border-btn-border/40 bg-white/70 px-3 py-1 text-xs font-medium text-foreground">
            {c}
          </li>
        ))}
      </ul>
      <Link
        href={item.href}
        className="group mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline-offset-4 hover:underline"
      >
        {item.cta}
        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      </Link>
    </>
  );
}

export function WhatWeDeliver() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const current = homeCapabilities[active];

  return (
    <Section id="what-we-build" className="overflow-hidden bg-background">
      <SectionHeading
        eyebrow="Our capabilities"
        title="Everything Connected. Every Detail Considered."
        description="We combine strategy, marketing, creative services and technology to help businesses strengthen their digital operations and reach the right audience."
      />

      <div className="relative mt-14">
        {/* Soft white-silver light behind the cards: the frosted glass blurs it */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-16 -top-10 h-[26rem] w-[26rem] rounded-full bg-[#C7C9CC]/70 blur-3xl" />
          <div className="absolute left-[30%] top-[20%] h-[22rem] w-[30rem] rounded-full bg-white blur-3xl" />
          <div className="absolute right-[18%] -top-6 h-80 w-80 rounded-full bg-[#DADCDF] blur-3xl" />
          <div className="absolute -right-16 bottom-[-4rem] h-[26rem] w-[26rem] rounded-full bg-[#C7C9CC]/80 blur-3xl" />
          <div className="absolute bottom-[-3rem] left-[8%] h-72 w-96 rounded-full bg-[#E4E5E7] blur-3xl" />
        </div>

        {/* Desktop: list + detail */}
        <Reveal className="relative hidden gap-5 lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div role="tablist" aria-label="Our capabilities" aria-orientation="vertical" className={cn(GLASS, "p-3")}>
            {homeCapabilities.map((item, i) => {
              const on = i === active;
              return (
                <button
                  key={item.index}
                  type="button"
                  role="tab"
                  id={`cap-tab-${item.index}`}
                  aria-selected={on}
                  aria-controls="cap-panel"
                  onClick={() => setActive(i)}
                  className={cn(
                    "flex w-full items-center gap-4 rounded-3xl px-4 py-3 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    on ? "bg-white shadow-soft ring-1 ring-btn-border/60" : "hover:bg-white/60"
                  )}
                >
                  <span className={cn("w-6 font-mono text-xs", on ? "text-steel-strong" : "text-subtle")}>{item.index}</span>
                  <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", on ? "bg-foreground text-background" : "icon-tile text-icon")}>
                    <item.icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className={cn("text-sm font-semibold leading-snug", on ? "text-foreground" : "text-muted-foreground")}>{item.title}</span>
                </button>
              );
            })}
          </div>

          <div id="cap-panel" role="tabpanel" aria-labelledby={`cap-tab-${current.index}`} className={cn(GLASS, "p-8 xl:p-10")}>
            <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/50 to-transparent" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.index}
                className="relative"
                initial={{ opacity: 0, y: reduce ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -6 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl icon-tile text-icon">
                    <current.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-subtle">{current.index} / {String(homeCapabilities.length).padStart(2, "0")}</p>
                    <h3 className="font-display text-2xl font-semibold leading-tight">{current.title}</h3>
                  </div>
                </div>
                <div className="mt-6">
                  <Detail item={current} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Mobile and tablet: accordion */}
        <div className="relative space-y-3 lg:hidden">
          {homeCapabilities.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.index} className={GLASS}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`cap-acc-${item.index}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-3 p-5 text-left"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl icon-tile text-icon">
                    <item.icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[11px] text-subtle">{item.index}</span>
                    <span className="block text-sm font-semibold leading-snug">{item.title}</span>
                  </span>
                  <ChevronDown className={cn("h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300", isOpen && "rotate-180")} aria-hidden />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`cap-acc-${item.index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6">
                        <Detail item={item} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
        <span className="font-semibold text-foreground">Additional capabilities:</span>{" "}
        {additionalCapabilities.map((c, i) => (
          <span key={c.label}>
            {c.href ? (
              <Link href={c.href} className="font-medium text-foreground underline-offset-4 hover:underline">
                {c.label}
              </Link>
            ) : (
              c.label
            )}
            {i < additionalCapabilities.length - 1 && <span aria-hidden> · </span>}
          </span>
        ))}
        .{" "}
        <Link href="/services" className="font-medium text-foreground underline-offset-4 hover:underline">
          See all services
        </Link>
      </p>
    </Section>
  );
}
