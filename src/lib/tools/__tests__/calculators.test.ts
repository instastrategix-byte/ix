import { describe, expect, it } from "vitest";
import {
  calculateCosts,
  calculateRoi,
  conversionRate,
  forecastFromBudget,
  maxCpcForTargetCpa,
  parseAmount,
  relativeLift,
  requiredVisitors,
  wilsonInterval,
} from "../calculators";

describe("parseAmount", () => {
  it("parses plain, currency-prefixed and comma-grouped numbers", () => {
    expect(parseAmount("1200")).toBe(1200);
    expect(parseAmount("$1,200.50")).toBe(1200.5);
    expect(parseAmount("€ 99")).toBe(99);
    expect(parseAmount("2.5%")).toBe(2.5);
    expect(parseAmount(".5")).toBe(0.5);
  });
  it("returns null for empty and NaN for garbage", () => {
    expect(parseAmount("")).toBeNull();
    expect(parseAmount("   ")).toBeNull();
    expect(parseAmount("abc")).toBeNaN();
    expect(parseAmount("12abc")).toBeNaN();
  });
});

describe("calculateRoi", () => {
  it("computes ROI, ROAS and profit", () => {
    const r = calculateRoi({ adSpend: 1000, revenue: 5000, additionalCosts: 1500 });
    expect(r.totalCost).toBe(2500);
    expect(r.profit).toBe(2500);
    expect(r.roi).toBeCloseTo(100);
    expect(r.roas).toBeCloseTo(5);
    expect(r.roasPercent).toBeCloseTo(500);
    expect(r.breakEvenRoas).toBeCloseTo(2.5);
    expect(r.profitMargin).toBeCloseTo(50);
  });
  it("handles losses", () => {
    const r = calculateRoi({ adSpend: 2000, revenue: 1500 });
    expect(r.profit).toBe(-500);
    expect(r.roi).toBeCloseTo(-25);
    expect(r.roas).toBeCloseTo(0.75);
  });
  it("returns null instead of Infinity on zero spend / revenue", () => {
    const r = calculateRoi({ adSpend: 0, revenue: 0 });
    expect(r.roas).toBeNull();
    expect(r.roi).toBeNull();
    expect(r.profitMargin).toBeNull();
  });
});

describe("calculateCosts", () => {
  it("computes CPC, CPA, CTR, CPM and CVR", () => {
    const r = calculateCosts({ cost: 500, clicks: 250, conversions: 10, impressions: 10000, conversionValue: 2000 });
    expect(r.cpc).toBeCloseTo(2);
    expect(r.cpa).toBeCloseTo(50);
    expect(r.ctr).toBeCloseTo(2.5);
    expect(r.cpm).toBeCloseTo(50);
    expect(r.conversionRate).toBeCloseTo(4);
    expect(r.roas).toBeCloseTo(4);
    expect(r.costPerConversionValue).toBeCloseTo(0.25);
  });
  it("leaves metrics null when inputs are missing or zero", () => {
    const r = calculateCosts({ cost: 100, clicks: 0 });
    expect(r.cpc).toBeNull();
    expect(r.cpa).toBeNull();
    expect(r.ctr).toBeNull();
  });
  it("derives max CPC and budget forecasts", () => {
    expect(maxCpcForTargetCpa(50, 4)).toBeCloseTo(2);
    const f = forecastFromBudget(1000, 2, 5);
    expect(f.clicks).toBe(500);
    expect(f.conversions).toBe(25);
    expect(f.cpa).toBe(40);
  });
});

describe("conversion rate", () => {
  it("computes the rate", () => {
    expect(conversionRate(30, 1000)).toBeCloseTo(3);
    expect(conversionRate(5, 0)).toBeNull();
  });
  it("computes required visitors, rounded up", () => {
    expect(requiredVisitors(100, 2)).toBe(5000);
    expect(requiredVisitors(10, 3)).toBe(334);
    expect(requiredVisitors(10, 0)).toBeNull();
  });
  it("computes a Wilson interval that contains the observed rate", () => {
    const ci = wilsonInterval(30, 1000)!;
    expect(ci.low).toBeLessThan(3);
    expect(ci.high).toBeGreaterThan(3);
    expect(ci.low).toBeCloseTo(2.11, 1);
    expect(ci.high).toBeCloseTo(4.25, 1);
    expect(wilsonInterval(5, 3)).toBeNull();
  });
  it("computes relative lift", () => {
    expect(relativeLift(2, 3)).toBeCloseTo(50);
    expect(relativeLift(0, 3)).toBeNull();
  });
});
