import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact";

/**
 * Contact form enquiries.
 *
 * Forwards the enquiry as JSON to CONTACT_WEBHOOK_URL (any endpoint that accepts
 * a POST body: a CRM form endpoint, Zapier/Make hook, Slack/email relay or a
 * Supabase edge function). Without it the route answers 503, so the form can
 * tell visitors honestly to email instead of pretending the message was sent.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 422 });

  const { website, ...enquiry } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // honeypot filled: silently drop bots

  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (!hook) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...enquiry, source: "contact-page", submittedAt: new Date().toISOString() }),
      cache: "no-store",
    });
    if (!res.ok) return NextResponse.json({ ok: false, error: "upstream_error" }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "upstream_error" }, { status: 502 });
  }
}
