"use client";

import { useState } from "react";
import { calculateCosts, forecastFromBudget, maxCpcForTargetCpa } from "@/lib/tools/calculators";
import { CurrencySelect, fmtMoney, fmtPct, NumberField, useNumberInputs } from "./calc-fields";
import { Explain, Formula, Panel, ResetButton, Segmented, Stat, Workspace, fmtNumber } from "./tool-ui";

export function CpcCpaCalculatorTool() {
  const [mode, setMode] = useState<"analyse" | "plan">("analyse");
  const [currency, setCurrency] = useState("USD");
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Segmented
          label="Calculator mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: "analyse", label: "Analyse results" },
            { value: "plan", label: "Plan bids & budget" },
          ]}
        />
        <div className="w-48">
          <CurrencySelect value={currency} onChange={setCurrency} />
        </div>
      </div>
      {mode === "analyse" ? <Analyse currency={currency} /> : <Plan currency={currency} />}
    </div>
  );
}

function Analyse({ currency }: { currency: string }) {
  const f = useNumberInputs(
    { cost: "", clicks: "", conversions: "", impressions: "", conversionValue: "" },
    { cost: { min: 0 }, clicks: { min: 0 }, conversions: { min: 0 }, impressions: { min: 0 }, conversionValue: { min: 0 } }
  );
  const v = f.values;
  const r = v.cost !== null
    ? calculateCosts({ cost: v.cost, clicks: v.clicks ?? undefined, conversions: v.conversions ?? undefined, impressions: v.impressions ?? undefined, conversionValue: v.conversionValue ?? undefined })
    : null;
  const m = (n: number | null) => fmtMoney(n, currency);
  const clickErr = v.clicks !== null && v.impressions !== null && v.clicks > v.impressions ? "Clicks exceed impressions — check the numbers." : undefined;
  const convErr = v.conversions !== null && v.clicks !== null && v.conversions > v.clicks ? "More conversions than clicks is possible (e.g. multiple conversions per click), but check this is intended." : undefined;

  return (
    <Workspace
      input={
        <Panel title="Campaign data" actions={<ResetButton onReset={f.reset} disabled={f.isEmpty} />}>
          <div className="space-y-5">
            <NumberField label="Total cost" required placeholder="e.g. 2,500" {...f.bind("cost")} />
            <div className="grid gap-5 sm:grid-cols-2">
              <NumberField label="Clicks" placeholder="e.g. 1,250" {...f.bind("clicks")} error={f.errors.clicks ?? clickErr} />
              <NumberField label="Impressions" placeholder="e.g. 48,000" {...f.bind("impressions")} />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <NumberField label="Conversions" placeholder="e.g. 42" {...f.bind("conversions")} hint={convErr} />
              <NumberField label="Conversion value" placeholder="e.g. 9,800" hint={convErr ? undefined : "Optional, for ROAS"} {...f.bind("conversionValue")} />
            </div>
          </div>
        </Panel>
      }
      output={
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Stat label="CPC" value={r ? m(r.cpc) : "—"} hint="Cost per click" emphasis />
            <Stat label="CPA" value={r ? m(r.cpa) : "—"} hint="Cost per acquisition" emphasis />
            <Stat label="Conversion rate" value={r ? fmtPct(r.conversionRate) : "—"} hint="Conversions ÷ clicks" />
            <Stat label="CTR" value={r ? fmtPct(r.ctr) : "—"} hint="Clicks ÷ impressions" />
            <Stat label="CPM" value={r ? m(r.cpm) : "—"} hint="Cost per 1,000 impressions" />
            <Stat label="ROAS" value={r && r.roas !== null ? `${r.roas.toFixed(2)}x` : "—"} hint="Conversion value ÷ cost" />
          </div>
          {!r && <p className="text-sm text-muted-foreground">Enter total cost plus any of clicks, impressions or conversions. Metrics that need a missing input show “—”.</p>}
          {r && (
            <Panel title="Working">
              <div className="space-y-2 text-sm">
                {r.cpc !== null && <Formula>CPC = {m(v.cost)} ÷ {fmtNumber(v.clicks)} clicks = {m(r.cpc)}</Formula>}
                {r.cpa !== null && <Formula>CPA = {m(v.cost)} ÷ {fmtNumber(v.conversions)} conversions = {m(r.cpa)}</Formula>}
                {r.conversionRate !== null && <Formula>Conversion rate = {fmtNumber(v.conversions)} ÷ {fmtNumber(v.clicks)} × 100 = {fmtPct(r.conversionRate)}</Formula>}
                {r.ctr !== null && <Formula>CTR = {fmtNumber(v.clicks)} ÷ {fmtNumber(v.impressions)} × 100 = {fmtPct(r.ctr)}</Formula>}
                {r.cpm !== null && <Formula>CPM = {m(v.cost)} ÷ {fmtNumber(v.impressions)} × 1,000 = {m(r.cpm)}</Formula>}
                {r.roas !== null && <Formula>ROAS = {m(v.conversionValue)} ÷ {m(v.cost)} = {r.roas.toFixed(2)}x</Formula>}
                {[r.cpc, r.cpa, r.ctr, r.cpm, r.conversionRate, r.roas].every((x) => x === null) && (
                  <p className="text-muted-foreground">Add clicks, impressions or conversions above zero to calculate metrics.</p>
                )}
              </div>
            </Panel>
          )}
        </>
      }
    />
  );
}

function Plan({ currency }: { currency: string }) {
  const f = useNumberInputs({ targetCpa: "", cvr: "", budget: "", cpc: "" }, { targetCpa: { min: 0 }, cvr: { min: 0, max: 100 }, budget: { min: 0 }, cpc: { min: 0 } });
  const v = f.values;
  const maxCpc = v.targetCpa !== null && v.cvr !== null ? maxCpcForTargetCpa(v.targetCpa, v.cvr) : null;
  const forecast = v.budget !== null && v.cpc !== null && v.cvr !== null ? forecastFromBudget(v.budget, v.cpc, v.cvr) : null;
  const m = (n: number | null) => fmtMoney(n, currency);

  return (
    <Workspace
      input={
        <Panel title="Targets & assumptions" actions={<ResetButton onReset={f.reset} disabled={f.isEmpty} />}>
          <div className="space-y-5">
            <NumberField label="Expected conversion rate (%)" placeholder="e.g. 3.5" hint="Your historical click-to-conversion rate." {...f.bind("cvr")} />
            <NumberField label="Target CPA" placeholder="e.g. 60" hint="The most you want to pay per conversion." {...f.bind("targetCpa")} />
            <div className="border-t border-border pt-5" />
            <NumberField label="Budget" placeholder="e.g. 3,000" {...f.bind("budget")} />
            <NumberField label="Expected CPC" placeholder="e.g. 1.80" {...f.bind("cpc")} />
          </div>
        </Panel>
      }
      output={
        <>
          <Panel title="Maximum CPC for your target CPA">
            <Stat label="Max CPC" value={m(maxCpc)} emphasis hint={maxCpc === null ? "Enter conversion rate and target CPA" : "Bid at or below this to stay within target CPA"} />
            <Explain>
              <Formula>max CPC = target CPA × conversion rate</Formula>
              {maxCpc !== null && <Formula>{m(v.targetCpa)} × {fmtPct(v.cvr)} = {m(maxCpc)}</Formula>}
              <p>Every click converts with probability equal to your conversion rate, so the cost of one conversion is CPC ÷ conversion rate. Setting that equal to the target CPA gives the formula above.</p>
            </Explain>
          </Panel>
          <Panel title="Budget forecast">
            <div className="grid grid-cols-3 gap-3">
              <Stat label="Clicks" value={forecast ? fmtNumber(forecast.clicks, 0) : "—"} />
              <Stat label="Conversions" value={forecast ? fmtNumber(forecast.conversions, 1) : "—"} />
              <Stat label="Implied CPA" value={forecast ? m(forecast.cpa) : "—"} tone={forecast && forecast.cpa !== null && v.targetCpa !== null ? (forecast.cpa <= v.targetCpa ? "positive" : "negative") : undefined} />
            </div>
            <div className="mt-4">
              <Explain>
                <Formula>clicks = budget ÷ CPC · conversions = clicks × conversion rate · CPA = budget ÷ conversions</Formula>
                <p>A straight-line projection. Real CPCs rise as you buy more of the same traffic, so treat large budgets with caution.</p>
              </Explain>
            </div>
          </Panel>
        </>
      }
    />
  );
}
