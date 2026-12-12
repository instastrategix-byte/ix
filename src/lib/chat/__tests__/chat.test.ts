import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi, afterEach } from "vitest";
import { reply } from "../engine";
import { INTENTS, WELCOME, FALLBACK } from "../knowledge";
import { chatLeadSchema, chatMessageSchema } from "../schema";
import { saveExchange, saveLead } from "../store";
import { allow } from "../rate-limit";

const APP = join(process.cwd(), "src/app");

/** True when an internal href resolves to a route folder under src/app. */
function routeExists(href: string): boolean {
  const path = href.split(/[?#]/)[0].replace(/^\//, "");
  if (!path) return true;
  const parts = path.split("/");
  let dir = APP;
  for (const part of parts) {
    if (existsSync(join(dir, part))) {
      dir = join(dir, part);
      continue;
    }
    const dynamic = readdirSync(dir).find((d) => d.startsWith("[") && d.endsWith("]"));
    if (!dynamic) return false;
    dir = join(dir, dynamic);
    if (dynamic === "[slug]" && dir.includes(join("services", "[slug]"))) {
      // service slugs are validated by their own tests
    }
  }
  return existsSync(join(dir, "page.tsx"));
}

describe("chat engine", () => {
  it.each([
    ["Hi there", "greeting"],
    ["What services do you offer?", "services"],
    ["How much does a website cost?", "pricing"],
    ["Can you help with SEO for my shop?", "seo"],
    ["Do you do Google Ads?", "ads"],
    ["I need video editing for reels", "video"],
    ["Can you automate our CRM with AI agents?", "automation"],
    ["I want to book a call", "book"],
    ["Where is your office?", "location"],
    ["Can I talk to a real person?", "human"],
    ["What is your email?", "contact"],
    ["Do you guarantee first page rankings?", "results"],
    ["How do you work?", "process"],
  ])("routes %j to %s", (message, intent) => {
    expect(reply(message).intent).toBe(intent);
  });

  it("falls back and offers the details form for unknown questions", () => {
    const r = reply("qwerty zxcv");
    expect(r.intent).toBe("fallback");
    expect(r.action).toBe("lead");
  });

  it("asks for details when a visitor wants a person", () => {
    expect(reply("talk to a person").action).toBe("lead");
  });

  it("never promises results, prices or offices abroad", () => {
    const all = [WELCOME.text, FALLBACK.text, ...INTENTS.map((i) => i.text)].join(" ");
    expect(all).not.toMatch(/\bwe guarantee\b|guaranteed results|\$\s?\d|₹\s?\d|£\s?\d/i);
    expect(all).not.toMatch(/office in (london|dubai|new york|toronto|the uk|the usa|canada|the uae)/i);
  });

  it("links only to pages that exist", () => {
    const hrefs = INTENTS.flatMap((i) => i.links ?? []).map((l) => l.href).filter((h) => h.startsWith("/"));
    const missing = hrefs.filter((h) => !routeExists(h));
    expect(missing).toEqual([]);
  });

  it("every quick reply leads somewhere useful", () => {
    const quick = new Set([...WELCOME.quickReplies, ...INTENTS.flatMap((i) => i.quickReplies ?? [])]);
    quick.delete("Leave my details"); // handled by the widget directly
    for (const q of quick) expect(reply(q).intent, q).not.toBe("fallback");
  });
});

describe("chat schemas", () => {
  it("accepts a normal message and rejects empty or oversized ones", () => {
    expect(chatMessageSchema.safeParse({ sessionId: "abc12345-xyz", message: "hello" }).success).toBe(true);
    expect(chatMessageSchema.safeParse({ sessionId: "abc12345-xyz", message: "   " }).success).toBe(false);
    expect(chatMessageSchema.safeParse({ sessionId: "abc12345-xyz", message: "x".repeat(1001) }).success).toBe(false);
    expect(chatMessageSchema.safeParse({ sessionId: "bad id!", message: "hi" }).success).toBe(false);
  });

  it("validates leads", () => {
    const base = { sessionId: "abc12345-xyz", name: "Asha", email: "asha@example.com", message: "Need SEO help" };
    expect(chatLeadSchema.safeParse(base).success).toBe(true);
    expect(chatLeadSchema.safeParse({ ...base, email: "nope" }).success).toBe(false);
    expect(chatLeadSchema.safeParse({ ...base, fax: "spam" }).success).toBe(false);
  });
});

describe("chat store", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  const lead = { sessionId: "abc12345-xyz", name: "Asha", email: "asha@example.com", company: "", message: "Hi", transcript: [] };

  it("reports not_configured without a CMS or webhook", async () => {
    vi.stubEnv("CMS_API_URL", "");
    vi.stubEnv("CHAT_WEBHOOK_URL", "");
    vi.stubEnv("CONTACT_WEBHOOK_URL", "");
    expect(await saveLead(lead)).toBe("not_configured");
    expect(await saveExchange({ sessionId: "abc12345-xyz", visitorMessage: "hi", botReply: "hello", intent: "greeting" })).toBe("not_configured");
  });

  it("posts to the CMS console with the API key", async () => {
    vi.stubEnv("CMS_API_URL", "https://cms.example.com/api/");
    vi.stubEnv("CMS_API_KEY", "secret");
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);
    expect(await saveLead(lead)).toBe("ok");
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://cms.example.com/api/chat/leads");
    expect(init.headers.authorization).toBe("Bearer secret");
    expect(JSON.parse(init.body)).toMatchObject({ type: "chat.lead", source: "website-chat", email: "asha@example.com" });
  });

  it("returns error when the CMS rejects the request", async () => {
    vi.stubEnv("CMS_API_URL", "https://cms.example.com");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 500 })));
    expect(await saveExchange({ sessionId: "abc12345-xyz", visitorMessage: "hi", botReply: "hello", intent: "greeting" })).toBe("error");
  });
});

describe("rate limit", () => {
  it("blocks after the limit within the window", () => {
    const key = `t-${Math.random()}`;
    for (let i = 0; i < 3; i++) expect(allow(key, 3, 1000, 1000 + i)).toBe(true);
    expect(allow(key, 3, 1000, 1005)).toBe(false);
    expect(allow(key, 3, 1000, 2500)).toBe(true);
  });
});
