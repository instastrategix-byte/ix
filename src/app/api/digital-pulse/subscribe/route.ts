import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  email: z.string().trim().email().max(254),
  /** Honeypot: real people leave this empty. */
  company: z.string().max(0).optional().or(z.literal("")),
});

/**
 * Digital Pulse newsletter sign-up.
 *
 * Forwards the address to the email platform configured in
 * PULSE_NEWSLETTER_WEBHOOK_URL (any endpoint that accepts JSON `{ email, source }`,
 * e.g. an ESP form endpoint, Zapier/Make hook or a Supabase edge function).
 * Without it, the route answers 503 so the form can tell readers honestly
 * that sign-up is not open yet, instead of pretending to subscribe them.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 422 });
  if (parsed.data.company) return NextResponse.json({ ok: true }); // silently drop bots

  const hook = process.env.PULSE_NEWSLETTER_WEBHOOK_URL;
  if (!hook) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: parsed.data.email, source: "digital-pulse" }),
      cache: "no-store",
    });
    if (!res.ok) return NextResponse.json({ ok: false, error: "upstream_error" }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "upstream_error" }, { status: 502 });
  }
}
