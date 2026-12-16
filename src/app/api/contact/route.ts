import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact";
import { getDb } from "@/lib/db/client";
import { insertSubmission } from "@/lib/leads/repo";
import { allow, clientKey } from "@/lib/chat/rate-limit";

/**
 * Contact form enquiries.
 *
 * 1. Saved to Postgres (contact_submissions) when DATABASE_URL is set; view
 *    them at /admin.
 * 2. Also forwarded as JSON to CONTACT_WEBHOOK_URL when set (CRM, Zapier/Make,
 *    Slack or email relay).
 *
 * Success when at least one destination accepted it. With neither configured
 * the route answers 503 "not_configured", so the form tells visitors honestly
 * to email instead of pretending the message was sent.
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

  // Best-effort flood protection: 5 enquiries per visitor per 10 minutes.
  if (!allow(`contact:${clientKey(req)}`, 5, 10 * 60_000)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const db = getDb();
  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (!db && !hook) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  const submittedAt = new Date().toISOString();
  const [stored, forwarded] = await Promise.all([
    db
      ? insertSubmission(db, { ...enquiry, company: enquiry.company || null, plan: enquiry.plan ?? null, source: "contact-page" }).then(
          () => true,
          (err) => {
            console.error("[contact] database insert failed:", err instanceof Error ? err.message : err);
            return false;
          },
        )
      : Promise.resolve(false),
    hook
      ? fetch(hook, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ ...enquiry, source: "contact-page", submittedAt }),
          cache: "no-store",
          signal: AbortSignal.timeout(8000),
        }).then(
          (r) => r.ok,
          () => false,
        )
      : Promise.resolve(false),
  ]);

  if (stored || forwarded) return NextResponse.json({ ok: true });
  return NextResponse.json({ ok: false, error: "upstream_error" }, { status: 502 });
}
