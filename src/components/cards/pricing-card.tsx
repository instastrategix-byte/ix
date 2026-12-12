import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PricingPlan } from "@/types";

/** Plan card. The highlighted plan sits on a dark panel, matching the About page's lead card. */
export function PricingCard({ plan }: { plan: PricingPlan }) {
  const dark = plan.highlighted;
  return (
    <div
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-4xl p-7 md:p-8",
        dark ? "bg-foreground text-background shadow-glow" : "silver-frame bg-card"
      )}
    >
      {dark && <div aria-hidden className="absolute inset-0 bg-grid-dark bg-[size:28px_28px] opacity-20" />}
      {dark && <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-background/10 blur-3xl" />}

      <div className="relative flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">{plan.name}</h3>
        {dark && (
          <span className="rounded-full border border-background/20 bg-background/10 px-3 py-1 text-xs font-medium">Recommended</span>
        )}
      </div>
      <p className={cn("relative mt-1 text-sm", dark ? "text-background/60" : "text-muted-foreground")}>{plan.bestFor}</p>

      <div className="relative mt-6 flex items-baseline gap-1">
        <span className="font-display text-[2.5rem] font-semibold leading-none tracking-tight">{plan.price}</span>
        {plan.cadence && <span className={cn("text-sm", dark ? "text-background/60" : "text-muted-foreground")}>{plan.cadence}</span>}
      </div>
      <p className={cn("relative mt-2 text-xs", dark ? "text-background/50" : "text-muted-foreground")}>
        {plan.price === "Custom" ? "Scoped to your goals" : "90-day start, then monthly"}
      </p>

      <p className={cn("relative mt-5 text-sm leading-relaxed", dark ? "text-background/75" : "text-muted-foreground")}>{plan.description}</p>

      <div className={cn("relative my-6 h-px", dark ? "bg-background/15" : "bg-border")} />

      <ul className="relative flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm">
            <span
              className={cn(
                "mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                dark ? "bg-background text-foreground" : "icon-tile text-icon"
              )}
            >
              <Check className="h-3 w-3" aria-hidden />
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <Button
        href={`/contact?plan=${plan.id}#form`}
        variant={dark ? "inverse" : "outline"}
        size="lg"
        className="relative mt-8 w-full"
      >
        {plan.cta} <ArrowUpRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
