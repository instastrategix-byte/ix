import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/auth";
import { getDb } from "@/lib/db/client";
import { LEAD_STATUSES, exportSubmissions, type LeadStatus } from "@/lib/leads/repo";
import { submissionsToCsv } from "@/lib/leads/csv";

export const dynamic = "force-dynamic";

/** CSV download of the leads matching the current filter. Admin only. */
export async function GET(req: Request) {
  if (!isAdmin()) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const db = getDb();
  if (!db) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const url = new URL(req.url);
  const s = url.searchParams.get("status") ?? "all";
  const status = (LEAD_STATUSES as readonly string[]).includes(s) ? (s as LeadStatus) : "all";
  const q = (url.searchParams.get("q") ?? "").slice(0, 100);

  const rows = await exportSubmissions(db, { q, status });
  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse(submissionsToCsv(rows), {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="instastrategix-leads-${date}.csv"`,
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
    },
  });
}
