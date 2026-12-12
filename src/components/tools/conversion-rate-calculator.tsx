"use client";

import { conversionRate, relativeLift, requiredVisitors, wilsonInterval } from "@/lib/tools/calculators";
import { fmtPct, NumberField, useNumberInputs } from "./calc-fields";
import { Explain, Formula, Panel, ResetButton, Stat, Workspace, fmtNumber } from "./tool-ui";

export function ConversionRateCalculatorTool() {
  const f = useNumberInputs(
    { visitors: "", conversions: "", target: "", targetRate: "" },
    { visitors: { min: 0, integer: true }, conversions: { min: 0, integer: true }, target: { min: 0 }, targetRate: { min: 0, max: 100 } }
  );
  const v = f.values;
  const overflow = v.visitors !== null && v.conversions !== null && v.conversions > v.visitors;
  const rate = v.visitors !== null && v.conversions !== null && !overflow ? conversionRate(v.conversions, v.visitors) : null;
  const ci = rate !== null ? wilsonInterval(v.conversions!, v.visitors!) : null;
  const needAtCurrent = rate !== null && v.target !== null ? requiredVisitors(v.target, rate) : null;
  const needAtTarget = v.target !== null && v.targetRate !== null ? requiredVisitors(v.target, v.targetRate) : null;
  const lift = rate !== null && v.targetRate !== null ? relativeLift(rate, v.targetRate) : null;
  const perThousand = rate !== null ? rate * 10 : null;

  return (
    <Workspace
      input={
        <Panel title="Your numbers" actions={<ResetButton onReset={f.reset} disabled={f.isEmpty} />}>
          <div className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <NumberField label="Visitors" placeholder="e.g. 12,400" hint="Sessions or users — be consistent." {...f.bind("visitors")} />
              <NumberField label="Conversions" placeholder="e.g. 310" {...f.bind("conversions")} error={f.errors.conversions ?? (overflow ? "Conversions can't exceed visitors for a conversion rate." : undefined)} />
            </div>
            <div className="border-t border-border pt-5">
              <p className="mb-4 text-sm font-medium">Plan a goal</p>
              <div className="grid gap-5 sm:grid-cols-2">
                <NumberField label="Target conversions" placeholder="e.g. 500" {...f.bind("target")} />
                <NumberField label="Target conversion rate (%)" placeholder="e.g. 3.2" hint="Optional — what-if after optimisation." {...f.bind("targetRate")} />
              </div>
            </div>
          </div>
        </Panel>
      }
      output={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Conversion rate" value={fmtPct(rate)} emphasis hint={perThousand !== null ? `≈ ${fmtNumber(perThousand, 1)} conversions per 1,000 visitors` : "Enter visitors and conversions"} />
            <Stat label="95% range" value={ci ? `${fmtNumber(ci.low, 2)}–${fmtNumber(ci.high, 2)}%` : "—"} hint="Plausible true rate given sample size" />
            <Stat label="Visitors per conversion" value={rate ? fmtNumber(100 / rate, 1) : "—"} />
          </div>

          {ci && rate !== null && (
            <Panel title="Rate and uncertainty">
              <RangeBar rate={rate} low={ci.low} high={ci.high} />
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {v.visitors! < 1000
                  ? "With fewer than 1,000 visitors the range is wide. Collect more data before comparing variants."
                  : ci.high - ci.low < 1
                  ? "The range is narrow, so this rate is a reliable baseline."
                  : "Small differences between pages or periods may fall within this range and not be real."}
              </p>
            </Panel>
          )}

          <Panel title="Traffic needed">
            <div className="grid gap-3 sm:grid-cols-2">
              <Stat label="At your current rate" value={needAtCurrent !== null ? fmtNumber(needAtCurrent, 0) : "—"} hint={v.target !== null && rate !== null ? `to reach ${fmtNumber(v.target, 0)} conversions at ${fmtPct(rate)}` : "Needs current rate and target conversions"} />
              <Stat label="At your target rate" value={needAtTarget !== null ? fmtNumber(needAtTarget, 0) : "—"} hint={lift !== null ? `${lift >= 0 ? "+" : ""}${fmtNumber(lift, 1)}% relative change in rate` : "Optional"} />
            </div>
            {needAtCurrent !== null && needAtTarget !== null && (
              <p className="mt-4 text-sm text-muted-foreground">
                Reaching the target rate would change the traffic needed by <strong className="text-foreground">{fmtNumber(needAtTarget - needAtCurrent, 0)}</strong> visitors.
              </p>
            )}
          </Panel>

          <Explain>
            <Formula>conversion rate = conversions ÷ visitors × 100</Formula>
            <Formula>required visitors = ⌈ target conversions ÷ (rate ÷ 100) ⌉</Formula>
            <p>The 95% range is a Wilson score interval: p̂ ± z·√(p̂(1−p̂)/n + z²/4n²), centred and scaled by 1 + z²/n, with z = 1.96. It is reliable for small samples and low rates.</p>
          </Explain>
        </>
      }
    />
  );
}

function RangeBar({ rate, low, high }: { rate: number; low: number; high: number }) {
  const max = Math.min(100, Math.max(high * 1.5, rate * 2, 1));
  const pos = (x: number) => `${(x / max) * 100}%`;
  return (
    <div>
      <div className="relative h-10" role="img" aria-label={`Conversion rate ${rate.toFixed(2)}%, 95% range ${low.toFixed(2)}% to ${high.toFixed(2)}%`}>
        <div className="absolute inset-x-0 top-1/2 h-px bg-border" />
        <div className="absolute top-1/2 h-3 -translate-y-1/2 rounded-full bg-foreground/15" style={{ left: pos(low), width: `calc(${pos(high)} - ${pos(low)})` }} />
        <div className="absolute top-1/2 h-5 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground" style={{ left: pos(rate) }} />
      </div>
      <div className="flex justify-between text-[11px] tabular-nums text-muted-foreground">
        <span>0%</span>
        <span>{max.toFixed(max < 10 ? 1 : 0)}%</span>
      </div>
    </div>
  );
}
