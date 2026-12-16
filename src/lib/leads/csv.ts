import type { Submission } from "./repo";

const COLUMNS: [keyof Submission, string][] = [
  ["id", "ID"],
  ["createdAt", "Received (UTC)"],
  ["status", "Status"],
  ["name", "Name"],
  ["email", "Email"],
  ["company", "Company"],
  ["service", "Service"],
  ["budget", "Budget"],
  ["plan", "Plan"],
  ["message", "Message"],
  ["source", "Source"],
  ["handledAt", "Handled (UTC)"],
];

/**
 * One CSV cell. Quotes when needed, and neutralises spreadsheet formulas
 * (cells starting with = + - @ or a tab/CR) so opening the export in Excel or
 * Google Sheets can't run anything a visitor typed into the form.
 */
export function csvCell(value: unknown): string {
  let s = value == null ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function submissionsToCsv(rows: Submission[]): string {
  const lines = [COLUMNS.map(([, h]) => csvCell(h)).join(",")];
  for (const r of rows) lines.push(COLUMNS.map(([k]) => csvCell(r[k])).join(","));
  return "﻿" + lines.join("\r\n") + "\r\n"; // BOM so Excel reads UTF-8
}
