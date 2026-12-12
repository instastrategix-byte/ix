import type { ChatLeadInput, TranscriptEntry } from "./schema";

/**
 * Where chat data goes. THIS IS THE CMS INTEGRATION POINT.
 *
 * Today two backends are supported, chosen by environment variables:
 *
 *   CMS_API_URL + CMS_API_KEY  (preferred: your CMS console)
 *     POST {CMS_API_URL}/chat/messages   one body per exchange  (ChatExchangeRecord)
 *     POST {CMS_API_URL}/chat/leads      one body per lead      (ChatLeadRecord)
 *     Header: Authorization: Bearer {CMS_API_KEY}
 *
 *   CHAT_WEBHOOK_URL or CONTACT_WEBHOOK_URL  (fallback: leads only)
 *     POST the ChatLeadRecord as JSON, same as the contact form.
 *
 * With neither set, messages are not stored and leads return "not_configured",
 * so the widget offers a prefilled email instead of pretending it was sent.
 *
 * If your CMS console expects different paths or field names, change only this
 * file: the widget and API routes stay the same.
 */

export type ChatExchangeRecord = {
  type: "chat.exchange";
  sessionId: string;
  page?: string;
  visitorMessage: string;
  botReply: string;
  intent: string;
  at: string;
};

export type ChatLeadRecord = {
  type: "chat.lead";
  sessionId: string;
  name: string;
  email: string;
  company?: string;
  message: string;
  page?: string;
  transcript: TranscriptEntry[];
  source: "website-chat";
  submittedAt: string;
};

export type SaveResult = "ok" | "not_configured" | "error";

const TIMEOUT_MS = 6000;

async function post(url: string, body: unknown, apiKey?: string): Promise<SaveResult> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(apiKey ? { authorization: `Bearer ${apiKey}` } : {}),
      },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return res.ok ? "ok" : "error";
  } catch {
    return "error";
  }
}

function cms(): { base: string; key?: string } | null {
  const base = process.env.CMS_API_URL?.replace(/\/+$/, "");
  return base ? { base, key: process.env.CMS_API_KEY } : null;
}

/** Store one visitor message and the assistant's reply. Never throws. */
export async function saveExchange(record: Omit<ChatExchangeRecord, "type" | "at">): Promise<SaveResult> {
  const c = cms();
  if (!c) return "not_configured";
  return post(`${c.base}/chat/messages`, { type: "chat.exchange", at: new Date().toISOString(), ...record }, c.key);
}

/** Store a lead left in the chat. Never throws. */
export async function saveLead(lead: Omit<ChatLeadInput, "fax">): Promise<SaveResult> {
  const record: ChatLeadRecord = {
    type: "chat.lead",
    sessionId: lead.sessionId,
    name: lead.name,
    email: lead.email,
    company: lead.company || undefined,
    message: lead.message,
    page: lead.page,
    transcript: lead.transcript,
    source: "website-chat",
    submittedAt: new Date().toISOString(),
  };
  const c = cms();
  if (c) return post(`${c.base}/chat/leads`, record, c.key);
  const hook = process.env.CHAT_WEBHOOK_URL || process.env.CONTACT_WEBHOOK_URL;
  if (hook) return post(hook, record);
  return "not_configured";
}
