"use client";

import { ArrowUpRight, Check, Clapperboard, Image as ImageIcon, Megaphone, Radio, Share2 } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { devPrinciples } from "@/data/home";

const CREATIVE_FORMATS = [
  { label: "Social media creatives", icon: Share2 },
  { label: "Branded graphics", icon: ImageIcon },
  { label: "Business videos", icon: Clapperboard },
  { label: "Broadcast media", icon: Radio },
  { label: "Promotional content", icon: Megaphone },
];

/** 07 development philosophy + 08 creative approach, side by side. */
export function BuildAndCreate() {
  return (
    <Section id="build-and-create">
      <div className="grid gap-5 lg:grid-cols-2">
        {/* 07 — Digital products & engineering */}
        <Reveal className="h-full">
          <article className="glass-card flex h-full flex-col p-7 md:p-10">
            <Badge className="w-fit">Digital products &amp; engineering</Badge>
            <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight text-gradient md:text-4xl">
              Technology Should Make Business Simpler.
            </h2>
            <div className="mt-5 space-y-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
              <p>We build digital experiences around the people who use them and the problems they need to solve.</p>
              <p>
                A successful website or digital product should be more than visually appealing. It should be technically sound,
                easy to navigate, accessible and designed to support its intended purpose.
              </p>
              <p>
                Whether we&apos;re developing a business website, an e-commerce experience, a content management system or a more
                advanced digital product, we consider the full experience.
              </p>
            </div>
            <p className="mt-7 text-xs font-semibold uppercase tracking-wider text-icon">What matters to us</p>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {devPrinciples.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm text-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full icon-tile text-icon">
                    <Check className="h-3 w-3" aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-9">
              <Button href="/services/website-development" variant="outline">
                Explore Web Development <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Button>
            </div>
          </article>
        </Reveal>

        {/* 08 — Creative production & communication */}
        <Reveal delay={0.08} className="h-full">
          <article className="dark brand-panel relative isolate flex h-full flex-col overflow-hidden rounded-4xl p-7 text-foreground ring-1 ring-white/10 md:p-10">
            <div aria-hidden className="absolute inset-0 -z-10 bg-grid-dark bg-[size:32px_32px] opacity-30 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_75%)]" />
            <div aria-hidden className="absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
            <Badge className="w-fit border-foreground/20 bg-foreground/10 text-foreground/80">Creative production &amp; communication</Badge>
            <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Content Is More Than Something to Publish.
            </h2>
            <div className="mt-5 space-y-3 text-[0.9375rem] leading-relaxed text-foreground/70">
              <p>The way a business communicates shapes how people understand and remember it.</p>
              <p>
                We bring strategy and creative execution together to produce content that is purposeful, consistent and suited to
                the platform it appears on.
              </p>
              <p>
                From social media creatives and branded graphics to business videos, broadcast media and promotional content, we
                pay attention to the message as much as the presentation.
              </p>
            </div>
            <ul className="mt-7 flex flex-wrap gap-2">
              {CREATIVE_FORMATS.map((f) => (
                <li key={f.label} className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-foreground/5 px-3.5 py-1.5 text-xs font-medium text-foreground/85">
                  <f.icon className="h-3.5 w-3.5 text-steel-soft" aria-hidden />
                  {f.label}
                </li>
              ))}
            </ul>
            <p className="mt-7 font-display text-lg italic leading-relaxed text-foreground/85">
              The objective isn&apos;t to produce more content for the sake of it. It&apos;s to create the right content for the right
              audience and the right purpose.
            </p>
            <div className="mt-auto pt-9">
              <Button href="/contact#form" variant="primary">
                Discuss a Creative Project <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Button>
            </div>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}
