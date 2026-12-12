"use client";

import { useState } from "react";
import { parseAmount } from "@/lib/tools/calculators";
import { SelectField, TextField } from "./tool-ui";

export const CURRENCIES = [
  { value: "USD", label: "USD ($)" },
  { value: "EUR", label: "EUR (€)" },
  { value: "GBP", label: "GBP (£)" },
  { value: "INR", label: "INR (₹)" },
  { value: "AUD", label: "AUD (A$)" },
  { value: "CAD", label: "CAD (C$)" },
  { value: "AED", label: "AED" },
];

export function fmtMoney(n: number | null, currency: string): string {
  if (n === null || !Number.isFinite(n)) return "—";
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: Math.abs(n) < 10 ? 2 : 2 }).format(n);
}

export function fmtPct(n: number | null, digits = 2): string {
  if (n === null || !Number.isFinite(n)) return "—";
  return `${n.toLocaleString("en-US", { maximumFractionDigits: digits })}%`;
}

/** Manage a set of raw string inputs and their parsed numeric values + validation. */
export function useNumberInputs<K extends string>(initial: Record<K, string>, rules: Partial<Record<K, { min?: number; max?: number; integer?: boolean }>> = {}) {
  const [raw, setRaw] = useState(initial);
  const values = {} as Record<K, number | null>;
  const errors = {} as Record<K, string | undefined>;
  (Object.keys(raw) as K[]).forEach((k) => {
    const n = parseAmount(raw[k]);
    const rule = rules[k] ?? {};
    if (n === null) {
      values[k] = null;
    } else if (Number.isNaN(n)) {
      values[k] = null;
      errors[k] = "Enter a number.";
    } else if (rule.min !== undefined && n < rule.min) {
      values[k] = null;
      errors[k] = rule.min === 0 ? "Cannot be negative." : `Must be at least ${rule.min}.`;
    } else if (rule.max !== undefined && n > rule.max) {
      values[k] = null;
      errors[k] = `Must be at most ${rule.max}.`;
    } else if (rule.integer && !Number.isInteger(n)) {
      values[k] = null;
      errors[k] = "Must be a whole number.";
    } else {
      values[k] = n;
    }
  });
  const bind = (k: K) => ({
    value: raw[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setRaw((s) => ({ ...s, [k]: e.target.value })),
    error: errors[k],
    inputMode: "decimal" as const,
    autoComplete: "off",
  });
  const reset = () => setRaw(initial);
  const isEmpty = (Object.values(raw) as string[]).every((v) => !v.trim());
  return { raw, setRaw, values, errors, bind, reset, isEmpty };
}

export function CurrencySelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return <SelectField label="Currency" value={value} onChange={(e) => onChange(e.target.value)} options={CURRENCIES} />;
}

export { TextField as NumberField };
