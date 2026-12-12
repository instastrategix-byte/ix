"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { finderIcons, finderScopes, growthPackages, type FinderScope } from "@/data/growth-packages";
import { pricingPlans } from "@/data/pricing";
import { services } from "@/data/services";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FULL = growthPackages.find((p) => p.plan === "scale")!;
/** Goals map one-to-one to the Growth-plan packages. */
const GOALS = growthPackages.filter((p) => p.plan !== "scale");
const planById = new Map(pricingPlans.map((p) => [p.id, p]));
const serviceBySlug = new Map(services.map((s) => [s.slug, s]));

/**
 * Package finder: two questions (goal, how many channels) and a
 * recommendation. "One channel" points to the Starter plan with the
 * package's lead service; "four or more" points to the Full Growth Programme.
 */
export function PackageFinder() {
  const [goal, setGoal] = useState<string>(GOALS[0].id);
  const [scope, setScope] = useState<FinderScope>("few");

  const base = GOALS.find((g) => g.id === goal)!;
  const pkg = scope === "many" ? FULL : base;
  const starter = scope === "one";
  const plan = planById.get(starter ? "starter" : pkg.plan)!;
  const lead = serviceBySlug.get(base.services[0]);
  const shown = starter ? base.services.slice(0, 1) : pkg.services;
  const href = `/contact?plan=${plan.id}&service=${base.services[0]}#form`;

  return (
    <div className="silver-frame grid overflow-hidden rounded-[2rem] bg-card lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      {/* Questions */}
      <div className="p-6 md:p-8">
        <fieldset>
          <legend className="flex items-center gap-2.5 text-sm font-semibold">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-[11px] text-background">1</span>
            What do you want more of?
          </legend>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {GOALS.map((g) => (
              <label
                key={g.id}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition-[border-color,background-color]",
                  goal === g.id ? "border-btn-border bg-tint" : "border-border hover:border-steel/50 hover:bg-muted/60"
                )}
              >
                <input type="radio" name="finder-goal" value={g.id} checked={goal === g.id} onChange={() => setGoal(g.id)} className="sr-only" />
                <g.icon className="h-4 w-4 shrink-0 text-icon" aria-hidden />
                {g.want}
                {goal === g.id && <Check className="ml-auto h-4 w-4 text-btn-border" aria-hidden />}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-7">
          <legend className="flex items-center gap-2.5 text-sm font-semibold">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-[11px] text-background">2</span>
            How many channels should we run?
          </legend>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {finderScopes.map((s) => {
              const Icon = finderIcons[s.id];
              return (
                <label
                  key={s.id}
                  className={cn(
                    "flex cursor-pointer flex-col gap-2 rounded-2xl border px-4 py-3 text-sm font-medium transition-[border-color,background-color]",
                    scope === s.id ? "border-btn-border bg-tint" : "border-border hover:border-steel/50 hover:bg-muted/60"
                  )}
                >
                  <input type="radio" name="finder-scope" value={s.id} checked={scope === s.id} onChange={() => setScope(s.id)} className="sr-only" />
                  <Icon className="h-4 w-4 text-icon" aria-hidden />
                  {s.label}
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* Recommendation */}
      <div className="relative overflow-hidden bg-foreground p-6 text-background md:p-8" aria-live="polite">
        <div aria-hidden className="absolute inset-0 bg-grid-dark bg-[size:28px_28px] opacity-20" />
        <AnimatePresence mode="wait">
          <motion.div
            key={`${pkg.id}-${scope}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="relative flex h-full flex-col"
          >
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-background/60">
              <Sparkles className="h-3.5 w-3.5" aria-hidden /> Suggested starting point
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl icon-tile text-icon">
                {starter && lead ? <lead.icon className="h-5 w-5" aria-hidden /> : <pkg.icon className="h-5 w-5" aria-hidden />}
              </span>
              <div>
                <p className="font-display text-xl font-semibold tracking-tight">
                  {starter && lead ? `${lead.title} on Starter` : pkg.name}
                </p>
                <p className="text-sm text-background/65">
                  {plan.name} plan · {plan.price}
                  {plan.cadence}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-background/75">
              {starter
                ? `Start with the service that matters most for ${base.want.toLowerCase()}, then add channels from the ${base.name} package when you are ready.`
                : pkg.tagline}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {shown.map((slug) => {
                const s = serviceBySlug.get(slug);
                return s ? (
                  <li key={slug} className="rounded-full border border-background/20 bg-background/10 px-3 py-1.5 text-xs font-medium">
                    {s.title}
                  </li>
                ) : null;
              })}
            </ul>
            {!starter && (
              <div className="mt-6 border-t border-background/15 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-background/55">In the first 90 days</p>
                <ul className="mt-3 space-y-2">
                  {pkg.first90.slice(0, 3).map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-snug text-background/80">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-steel-soft" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="mt-auto flex flex-wrap gap-3 pt-7">
              <Button href={href} variant="inverse">
                Start with this <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button href={`#${starter ? base.id : pkg.id}`} variant="outline-inverse">
                See the package
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
