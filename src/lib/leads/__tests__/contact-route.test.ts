import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import type { Db } from "@/lib/db/types";
import { ensureSchema, listSubmissions } from "../repo";

// The route reads its database from getDb(); point it at an in-memory Postgres.
const state: { db: Db | null } = { db: null };
vi.mock("@/lib/db/client", () => ({ getDb: () => state.db }));

const { POST } = await import("@/app/api/contact/route");

let pg: Db;
let ipCounter = 0;

function req(body: unknown, ip = `10.0.0.${++ipCounter}`) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": ip },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const valid = {
  name: "Priya Sharma",
  email: "priya@example.com",
  company: "",
  service: "seo",
  budget: "Not sure yet",
  message: "We would like help with local SEO for two clinics.",
};

describe("POST /api/contact", () => {
  beforeAll(async () => {
    const lite = new PGlite();
    pg = { query: async <T,>(t: string, p: unknown[] = []) => (await lite.query<T>(t, p)).rows };
    await ensureSchema(pg);
  }, 60_000);

  beforeEach(async () => {
    state.db = pg;
    delete process.env.CONTACT_WEBHOOK_URL;
    await pg.query("TRUNCATE contact_submissions RESTART IDENTITY");
  });

  afterEach(() => vi.unstubAllGlobals());

  it("stores a valid enquiry in the database", async () => {
    const res = await POST(req(valid));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    const { rows } = await listSubmissions(pg);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ name: "Priya Sharma", email: "priya@example.com", company: null, service: "seo", status: "new", source: "contact-page" });
  });

  it("rejects invalid fields and bad JSON without storing", async () => {
    expect((await POST(req({ ...valid, email: "nope" }))).status).toBe(422);
    expect((await POST(req("{not json"))).status).toBe(400);
    expect((await listSubmissions(pg)).total).toBe(0);
  });

  it("silently drops honeypot (bot) submissions", async () => {
    const res = await POST(req({ ...valid, website: "http://spam.example" }));
    expect(res.status).toBe(200);
    expect((await listSubmissions(pg)).total).toBe(0);
  });

  it("rate-limits a single visitor after 5 enquiries in 10 minutes", async () => {
    const ip = "203.0.113.7";
    for (let i = 0; i < 5; i++) expect((await POST(req(valid, ip))).status).toBe(200);
    const sixth = await POST(req(valid, ip));
    expect(sixth.status).toBe(429);
    expect((await listSubmissions(pg)).total).toBe(5);
  });

  it("answers 503 not_configured when there is no database or webhook", async () => {
    state.db = null;
    const res = await POST(req(valid));
    expect(res.status).toBe(503);
    expect(await res.json()).toMatchObject({ error: "not_configured" });
  });

  it("still succeeds through the webhook if the database insert fails", async () => {
    state.db = { query: async () => { throw new Error("db down"); } };
    process.env.CONTACT_WEBHOOK_URL = "https://hooks.example/contact";
    const fetchMock = vi.fn(async () => new Response("ok", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await POST(req(valid));
    expect(res.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("returns 502 when every destination fails", async () => {
    state.db = { query: async () => { throw new Error("db down"); } };
    vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await POST(req(valid));
    expect(res.status).toBe(502);
  });

  it("stores and forwards when both are configured", async () => {
    process.env.CONTACT_WEBHOOK_URL = "https://hooks.example/contact";
    const fetchMock = vi.fn(async () => new Response("ok", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    expect((await POST(req(valid))).status).toBe(200);
    expect((await listSubmissions(pg)).total).toBe(1);
    expect(fetchMock).toHaveBeenCalledOnce();
  });
});
