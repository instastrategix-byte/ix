"use client";

import { useState } from "react";
import { TrendingUp } from "lucide-react";
import { calculateRoi } from "@/lib/tools/calculators";
import { CurrencySelect, fmtMoney, fmtPct, NumberField, useNumberInputs } from "./calc-fields";
import { CopyButton, EmptyState, Formula, Panel, ResetButton, Stat, Workspace } from "./tool-ui";

export function RoiRoasCalculatorTool() {
  const [currency, setCurrency] = useState("USD");
  const f = useNumberInputs({ adSpend: "", revenue: "", additionalCosts: "" }, { adSpend: { min: 0 }, revenue: { min: 0 }, additionalCosts: { min: 0 } });
  const { adSpend, revenue, additionalCosts } = f.values;
  const ready = adSpend !== null && revenue !== null;
  const r = ready ? calculateRoi({ adSpend: adSpend!, revenue: revenue!, additionalCosts: additionalCosts ?? 0 }) : null;
  const m = (n: number | null) => fmtMoney(n, currency);

  const summary = r
    ? [
        `Ad spend: ${m(adSpend)}`,
        `Additional costs: ${m(additionalCosts ?? 0)}`,
        `Revenue: ${m(revenue)}`,
        `Total cost: ${m(r.totalCost)}`,
        `Profit: ${m(r.profit)}`,
        `ROAS: ${r.roas === null ? "—" : `${r.roas.toFixed(2)}x`}`,
        `ROI: ${fmtPct(r.roi)}`,
        `Break-even ROAS: ${r.breakEvenRoas === null ? "—" : `${r.breakEvenRoas.toFixed(2)}x`}`,
      ].join("\n")
    : "";

  return (
    <Workspace
      input={
        <Panel title="Campaign numbers" actions={<ResetButton onReset={f.reset} disabled={f.isEmpty} />}>
          <div className="space-y-5">
            <CurrencySelect value={currency} onChange={setCurrency} />
            <NumberField label="Ad spend" required placeholder="e.g. 5,000" hint="Media spend on the platform(s)." {...f.bind("adSpend")} />
            <NumberField label="Revenue" required placeholder="e.g. 18,500" hint="Revenue attributed to the campaign." {...f.bind("revenue")} />
            <NumberField label="Additional costs (optional)" placeholder="e.g. 7,200" hint="Cost of goods, fees, agency, creative — anything ROI should account for." {...f.bind("additionalCosts")} />
          </div>
        </Panel>
      }
      output={
        !r ? (
          <EmptyState icon={TrendingUp} title="Enter ad spend and revenue" description="Profit, ROI, ROAS and break-even ROAS are calculated instantly, with every formula shown." />
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Stat label="ROAS" value={r.roas === null ? "—" : `${r.roas.toFixed(2)}x`} hint={r.roasPercent === null ? "Needs ad spend above 0" : `${fmtPct(r.roasPercent, 0)} of spend returned as revenue`} emphasis />
              <Stat label="ROI" value={fmtPct(r.roi, 1)} tone={r.roi === null ? "neutral" : r.roi >= 0 ? "positive" : "negative"} hint="Profit relative to total cost" />
              <Stat label="Profit" value={m(r.profit)} tone={r.profit >= 0 ? "positive" : "negative"} hint={r.profitMargin === null ? undefined : `${fmtPct(r.profitMargin, 1)} margin on revenue`} />
              <Stat label="Break-even ROAS" value={r.breakEvenRoas === null ? "—" : `${r.breakEvenRoas.toFixed(2)}x`} hint={r.roas !== null && r.breakEvenRoas !== null ? (r.roas >= r.breakEvenRoas ? "You are above break-even" : "You are below break-even") : undefined} />
            </div>

            <Panel title="How each number was calculated" actions={<CopyButton text={summary} label="Copy summary" />}>
              <ol className="space-y-4 text-sm">
                <Step n={1} title="Total cost">
                  <Formula>ad spend + additional costs = {m(adSpend)} + {m(additionalCosts ?? 0)} = {m(r.totalCost)}</Formula>
                </Step>
                <Step n={2} title="Profit">
                  <Formula>revenue − total cost = {m(revenue)} − {m(r.totalCost)} = {m(r.profit)}</Formula>
                </Step>
                <Step n={3} title="ROAS (return on ad spend)">
                  <Formula>revenue ÷ ad spend = {m(revenue)} ÷ {m(adSpend)} = {r.roas === null ? "undefined (spend is 0)" : `${r.roas.toFixed(2)}x`}</Formula>
                  <p className="mt-1.5 text-muted-foreground">Counts only ad spend, so it says nothing about other costs.</p>
                </Step>
                <Step n={4} title="ROI (return on investment)">
                  <Formula>profit ÷ total cost × 100 = {m(r.profit)} ÷ {m(r.totalCost)} × 100 = {r.roi === null ? "undefined (cost is 0)" : fmtPct(r.roi)}</Formula>
                </Step>
                <Step n={5} title="Break-even ROAS">
                  <Formula>total cost ÷ ad spend = {m(r.totalCost)} ÷ {m(adSpend)} = {r.breakEvenRoas === null ? "undefined" : `${r.breakEvenRoas.toFixed(2)}x`}</Formula>
                  <p className="mt-1.5 text-muted-foreground">The ROAS at which revenue exactly covers every cost you entered. Above it, the campaign is profitable.</p>
                </Step>
              </ol>
            </Panel>
          </>
        )
      }
    />
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-xs tabular-nums">{n}</span>
      <div className="min-w-0 flex-1">
        <div className="mb-1.5 font-medium">{title}</div>
        {children}
      </div>
    </li>
  );
}
