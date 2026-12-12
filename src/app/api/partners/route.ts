import { NextResponse } from "next/server";
import { partnerSchema } from "@/lib/partner";

/**
 * Partner applications.
 *
 * Forwards the application as JSON to PARTNER_WEBHOOK_URL, or to
 * CONTACT_WEBHOOK_URL when no partner-specific endpoint is set. Without either,
 * the route answers 503 so the form tells applicants honestly to email instead.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 400 });
  }

  const parsed = partnerSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 422 });

  const { url, ...application } = parsed.data;
  if (url) return NextResponse.json({ ok: true }); // honeypot filled: silently drop bots

  const hook = process.env.PARTNER_WEBHOOK_URL || process.env.CONTACT_WEBHOOK_URL;
  if (!hook) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...application, source: "partner-application", submittedAt: new Date().toISOString() }),
      cache: "no-store",
    });
    if (!res.ok) return NextResponse.json({ ok: false, error: "upstream_error" }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "upstream_error" }, { status: 502 });
  }
}
