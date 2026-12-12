import { NextResponse } from "next/server";
import { bookingSchema, isOfferedSlot, meetingTypes } from "@/lib/booking";

/**
 * Talk to Sales bookings.
 *
 * Checks the chosen time is still a slot on offer, then forwards the booking
 * as JSON to BOOKING_WEBHOOK_URL (falls back to CONTACT_WEBHOOK_URL): a
 * calendar or CRM automation (Zapier/Make, Google Calendar, HubSpot, Slack
 * relay) that sends the calendar invite. Without a webhook the route answers
 * 503 so the page tells visitors honestly to email instead.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 422 });

  const { fax, ...booking } = parsed.data;
  if (fax) return NextResponse.json({ ok: true }); // honeypot filled: silently drop bots

  if (!isOfferedSlot(booking.start)) {
    return NextResponse.json({ ok: false, error: "slot_unavailable" }, { status: 409 });
  }

  const hook = process.env.BOOKING_WEBHOOK_URL || process.env.CONTACT_WEBHOOK_URL;
  if (!hook) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  const type = meetingTypes.find((m) => m.id === booking.meetingType)!;
  const end = new Date(Date.parse(booking.start) + type.minutes * 60000).toISOString();

  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...booking,
        meetingName: type.name,
        durationMinutes: type.minutes,
        end,
        source: "talk-to-sales",
        submittedAt: new Date().toISOString(),
      }),
      cache: "no-store",
    });
    if (!res.ok) return NextResponse.json({ ok: false, error: "upstream_error" }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "upstream_error" }, { status: 502 });
  }
}
