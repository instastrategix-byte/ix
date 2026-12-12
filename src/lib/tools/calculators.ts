/**
 * Marketing calculators. Every function is pure; a value that cannot be
 * computed (e.g. division by zero) is returned as `null` rather than a
 * misleading 0 or Infinity.
 */

export type Maybe = number | null;

/** Parse a user-typed number, accepting thousands separators and currency symbols. */
export function parseAmount(raw: string): number | null {
  const cleaned = raw.replace(/[\s,]/g, "").replace(/^[$€£¥₹]/, "").replace(/%$/, "");
  if (cleaned === "" || cleaned === "-" || cleaned === ".") return null;
  if (!/^-?\d*\.?\d+$|^-?\d+\.$/.test(cleaned)) return NaN;
  return Number(cleaned);
}

const div = (a: number, b: number): Maybe => (b === 0 || !Number.isFinite(a) || !Number.isFinite(b) ? null : a / b);

// ── ROI & ROAS ────────────────────────────────────────────────────────────

export type RoiInput = { adSpend: number; revenue: number; additionalCosts?: number };
export type RoiResult = {
  totalCost: number;
  profit: number;
  roi: Maybe; // %
  roas: Maybe; // ratio, e.g. 4 = 4:1
  roasPercent: Maybe;
  breakEvenRoas: Maybe;
  profitMargin: Maybe; // %
};

export function calculateRoi({ adSpend, revenue, additionalCosts = 0 }: RoiInput): RoiResult {
  const totalCost = adSpend + additionalCosts;
  const profit = revenue - totalCost;
  const roas = div(revenue, adSpend);
  const roi = div(profit, totalCost);
  const margin = div(profit, revenue);
  return {
    totalCost,
    profit,
    roi: roi === null ? null : roi * 100,
    roas,
    roasPercent: roas === null ? null : roas * 100,
    // Revenue needed to cover all costs, per unit of ad spend.
    breakEvenRoas: div(totalCost, adSpend),
    profitMargin: margin === null ? null : margin * 100,
  };
}

// ── CPC & CPA ─────────────────────────────────────────────────────────────

export type CostInput = { cost: number; clicks?: number; conversions?: number; impressions?: number; conversionValue?: number };
export type CostResult = {
  cpc: Maybe;
  cpa: Maybe;
  ctr: Maybe; // %
  cpm: Maybe;
  conversionRate: Maybe; // %
  costPerConversionValue: Maybe; // cost ÷ value, e.g. 0.25
  roas: Maybe;
};

export function calculateCosts({ cost, clicks, conversions, impressions, conversionValue }: CostInput): CostResult {
  const c = (n: number | undefined) => (n === undefined ? NaN : n);
  const ctr = div(c(clicks), c(impressions));
  const cr = div(c(conversions), c(clicks));
  return {
    cpc: div(cost, c(clicks)),
    cpa: div(cost, c(conversions)),
    ctr: ctr === null ? null : ctr * 100,
    cpm: (() => {
      const v = div(cost, c(impressions));
      return v === null ? null : v * 1000;
    })(),
    conversionRate: cr === null ? null : cr * 100,
    costPerConversionValue: div(cost, c(conversionValue)),
    roas: div(c(conversionValue), cost),
  };
}

/** Highest CPC you can pay and still hit a target CPA: target CPA × conversion rate. */
export function maxCpcForTargetCpa(targetCpa: number, conversionRatePercent: number): Maybe {
  if (targetCpa < 0 || conversionRatePercent < 0 || !Number.isFinite(targetCpa) || !Number.isFinite(conversionRatePercent)) return null;
  return targetCpa * (conversionRatePercent / 100);
}

/** Forecast clicks, conversions and CPA from a budget, CPC and conversion rate. */
export function forecastFromBudget(budget: number, cpc: number, conversionRatePercent: number) {
  const clicks = div(budget, cpc);
  const conversions = clicks === null ? null : clicks * (conversionRatePercent / 100);
  return { clicks, conversions, cpa: conversions === null ? null : div(budget, conversions) };
}

// ── Conversion rate ───────────────────────────────────────────────────────

export function conversionRate(conversions: number, visitors: number): Maybe {
  const r = div(conversions, visitors);
  return r === null ? null : r * 100;
}

/** Visitors needed to reach `targetConversions` at `ratePercent`. Rounded up. */
export function requiredVisitors(targetConversions: number, ratePercent: number): Maybe {
  if (ratePercent <= 0 || targetConversions < 0) return null;
  return Math.ceil(targetConversions / (ratePercent / 100) - 1e-9);
}

/**
 * Wilson score interval for a binomial proportion — the range the "true"
 * conversion rate plausibly lies in given the sample. z = 1.96 for 95%.
 */
export function wilsonInterval(conversions: number, visitors: number, z = 1.96): { low: number; high: number } | null {
  if (visitors <= 0 || conversions < 0 || conversions > visitors) return null;
  const p = conversions / visitors;
  const z2 = z * z;
  const denom = 1 + z2 / visitors;
  const centre = p + z2 / (2 * visitors);
  const margin = z * Math.sqrt((p * (1 - p)) / visitors + z2 / (4 * visitors * visitors));
  return { low: Math.max(0, ((centre - margin) / denom) * 100), high: Math.min(100, ((centre + margin) / denom) * 100) };
}

/** Relative change between two rates, as a percentage of the first. */
export function relativeLift(from: number, to: number): Maybe {
  const r = div(to - from, from);
  return r === null ? null : r * 100;
}
