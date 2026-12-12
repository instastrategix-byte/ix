import { Check, Minus } from "lucide-react";
import { comparisonRows, pricingPlans } from "@/data/pricing";
import { cn } from "@/lib/utils";

const KEYS = ["starter", "growth", "scale"] as const;

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === "boolean") {
    return value ? (
      <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full icon-tile text-icon">
        <Check className="h-3.5 w-3.5" aria-label="Included" />
      </span>
    ) : (
      <Minus className="mx-auto h-4 w-4 text-muted-foreground/40" aria-label="Not included" />
    );
  }
  return <span className="text-sm font-medium">{value}</span>;
}

/** Side-by-side plan comparison. The recommended plan's column is tinted. */
export function ComparisonTable() {
  const highlight = KEYS.findIndex((k) => pricingPlans.find((p) => p.id === k)?.highlighted);

  return (
    <div className="silver-frame overflow-x-auto rounded-4xl bg-card" data-lenis-prevent>
      <table className="w-full min-w-[620px] border-collapse text-center">
        <caption className="sr-only">Plan comparison</caption>
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="p-5 text-left text-sm font-semibold">
              What&apos;s included
            </th>
            {KEYS.map((k, i) => {
              const plan = pricingPlans.find((p) => p.id === k)!;
              return (
                <th key={k} scope="col" className={cn("p-5 align-bottom", i === highlight && "bg-tint")}>
                  <span className="block text-sm font-semibold">{plan.name}</span>
                  <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                    {plan.price}
                    {plan.cadence}
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map((row) => (
            <tr key={row.feature} className="border-b border-border/60 last:border-0">
              <th scope="row" className="p-4 pl-5 text-left text-sm font-medium">
                {row.feature}
              </th>
              {KEYS.map((k, i) => (
                <td key={k} className={cn("p-4", i === highlight && "bg-tint")}>
                  <Cell value={row[k]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
