import { NextResponse } from "next/server";
import { chatLeadSchema } from "@/lib/chat/schema";
import { saveLead } from "@/lib/chat/store";
import { allow, clientKey } from "@/lib/chat/rate-limit";

/** Details left in the chat, stored via lib/chat/store.ts. */
export async function POST(req: Request) {
  if (!allow(`chat-lead:${clientKey(req)}`, 5, 10 * 60_000)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 400 });
  }

  const parsed = chatLeadSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 422 });

  const { fax, ...lead } = parsed.data;
  if (fax) return NextResponse.json({ ok: true }); // honeypot filled: silently drop bots

  const result = await saveLead(lead);
  if (result === "ok") return NextResponse.json({ ok: true });
  if (result === "not_configured") return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  return NextResponse.json({ ok: false, error: "upstream_error" }, { status: 502 });
}
