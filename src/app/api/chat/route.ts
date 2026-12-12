import { NextResponse } from "next/server";
import { reply } from "@/lib/chat/engine";
import { chatMessageSchema } from "@/lib/chat/schema";
import { saveExchange } from "@/lib/chat/store";
import { allow, clientKey } from "@/lib/chat/rate-limit";

/**
 * Site assistant: one visitor message in, one reply out.
 * The exchange is stored through lib/chat/store.ts (your CMS console) when
 * CMS_API_URL is set; a storage failure never blocks the reply.
 */
export async function POST(req: Request) {
  if (!allow(`chat:${clientKey(req)}`, 30, 60_000)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 400 });
  }

  const parsed = chatMessageSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 422 });

  const { sessionId, message, page } = parsed.data;
  const answer = reply(message);

  await saveExchange({ sessionId, page, visitorMessage: message, botReply: answer.text, intent: answer.intent });

  return NextResponse.json({ ok: true, reply: answer });
}
