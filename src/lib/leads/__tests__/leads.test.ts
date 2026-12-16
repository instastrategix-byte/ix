import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import type { Db } from "@/lib/db/types";
import { ensureSchema, exportSubmissions, insertSubmission, listSubmissions, setSubmissionStatus } from "../repo";
import { csvCell, submissionsToCsv } from "../csv";
import { adminConfig, createSessionToken, passwordMatches, verifySessionToken } from "@/lib/admin/session";

/** Real Postgres (WASM) behind the same Db interface the app uses with Neon. */
function pgliteDb(): Db {
  const pg = new PGlite();
  return { query: async <T,>(text: string, params: unknown[] = []) => (await pg.query<T>(text, params)).rows };
}

const lead = (over: Partial<Parameters<typeof insertSubmission>[1]> = {}) => ({
  name: "Priya Sharma",
  email: "priya@example.com",
  company: "Acme Ltd",
  service: "seo",
  budget: "$5k – $15k",
  plan: null,
  message: "We need help ranking our clinic pages.",
  ...over,
});

describe("contact submissions (Postgres)", () => {
  // One in-memory Postgres for the suite (start-up is the slow part); emptied before each test.
  let db: Db;
  beforeAll(async () => {
    db = pgliteDb();
    await ensureSchema(db);
  }, 60_000);
  beforeEach(async () => {
    await db.query("TRUNCATE contact_submissions RESTART IDENTITY");
  });

  it("creates the schema idempotently", async () => {
    await ensureSchema(db);
    await ensureSchema(db);
    const t = await db.query<{ n: string }>("SELECT count(*) AS n FROM information_schema.tables WHERE table_name = 'contact_submissions'");
    expect(Number(t[0].n)).toBe(1);
  });

  it("stores every field and defaults status to new", async () => {
    const id = await insertSubmission(db, lead({ plan: "growth" }));
    const { rows, total, counts } = await listSubmissions(db);
    expect(total).toBe(1);
    expect(rows[0]).toMatchObject({ id, name: "Priya Sharma", email: "priya@example.com", company: "Acme Ltd", service: "seo", plan: "growth", status: "new", source: "contact-page", handledAt: null });
    expect(new Date(rows[0].createdAt).getTime()).toBeGreaterThan(0);
    expect(counts).toEqual({ new: 1, handled: 0, spam: 0 });
  });

  it("stores empty company as null", async () => {
    await insertSubmission(db, lead({ company: "" }));
    expect((await listSubmissions(db)).rows[0].company).toBeNull();
  });

  it("lists newest first with pagination", async () => {
    for (let i = 1; i <= 5; i++) await insertSubmission(db, lead({ name: `Person ${i}` }));
    const p1 = await listSubmissions(db, { page: 1, pageSize: 2 });
    const p3 = await listSubmissions(db, { page: 3, pageSize: 2 });
    expect(p1.total).toBe(5);
    expect(p1.rows.map((r) => r.name)).toEqual(["Person 5", "Person 4"]);
    expect(p3.rows.map((r) => r.name)).toEqual(["Person 1"]);
  });

  it("searches name, email, company and message, case-insensitively", async () => {
    await insertSubmission(db, lead({ name: "Alice", email: "alice@a.com", company: "Bakery", message: "Need a new website please" }));
    await insertSubmission(db, lead({ name: "Bob", email: "bob@b.com", company: "Dental Co", message: "Local SEO for our practice" }));
    expect((await listSubmissions(db, { q: "BAKERY" })).rows.map((r) => r.name)).toEqual(["Alice"]);
    expect((await listSubmissions(db, { q: "bob@" })).rows.map((r) => r.name)).toEqual(["Bob"]);
    expect((await listSubmissions(db, { q: "local seo" })).rows.map((r) => r.name)).toEqual(["Bob"]);
  });

  it("treats % and _ in the search as literal characters", async () => {
    await insertSubmission(db, lead({ name: "Percent", message: "We grew 50% last year" }));
    await insertSubmission(db, lead({ name: "Plain", message: "We grew 50 last year" }));
    expect((await listSubmissions(db, { q: "50%" })).rows.map((r) => r.name)).toEqual(["Percent"]);
    expect((await listSubmissions(db, { q: "_" })).total).toBe(0);
  });

  it("is safe against SQL injection in search", async () => {
    await insertSubmission(db, lead());
    const r = await listSubmissions(db, { q: "'; DROP TABLE contact_submissions; --" });
    expect(r.total).toBe(0);
    expect((await listSubmissions(db)).total).toBe(1);
  });

  it("updates status, sets handled_at, filters and counts by status", async () => {
    const a = await insertSubmission(db, lead({ name: "A" }));
    const b = await insertSubmission(db, lead({ name: "B" }));
    expect(await setSubmissionStatus(db, a, "handled")).toBe(true);
    expect(await setSubmissionStatus(db, b, "spam")).toBe(true);
    expect(await setSubmissionStatus(db, 9999, "handled")).toBe(false);

    const handled = await listSubmissions(db, { status: "handled" });
    expect(handled.rows.map((r) => r.name)).toEqual(["A"]);
    expect(handled.rows[0].handledAt).not.toBeNull();
    expect(handled.counts).toEqual({ new: 0, handled: 1, spam: 1 });

    await setSubmissionStatus(db, a, "new");
    expect((await listSubmissions(db, { status: "new" })).rows[0].handledAt).toBeNull();
  });

  it("rejects an unknown status at the database level", async () => {
    const id = await insertSubmission(db, lead());
    await expect(db.query("UPDATE contact_submissions SET status = 'bogus' WHERE id = $1", [id])).rejects.toThrow();
  });

  it("exports all matching rows", async () => {
    await insertSubmission(db, lead({ name: "Keep", company: "Target" }));
    await insertSubmission(db, lead({ name: "Skip", company: "Other" }));
    const rows = await exportSubmissions(db, { q: "target" });
    expect(rows.map((r) => r.name)).toEqual(["Keep"]);
  });
});

describe("CSV export", () => {
  it("quotes commas, quotes and newlines", () => {
    expect(csvCell("a,b")).toBe('"a,b"');
    expect(csvCell('say "hi"')).toBe('"say ""hi"""');
    expect(csvCell("line1\nline2")).toBe('"line1\nline2"');
    expect(csvCell(null)).toBe("");
  });

  it("neutralises spreadsheet formulas", () => {
    for (const v of ["=HYPERLINK(\"x\")", "+1", "-2+3", "@SUM(A1)"]) expect(csvCell(v).replace(/^"/, "").startsWith("'")).toBe(true);
    expect(csvCell("hello")).toBe("hello");
  });

  it("writes a header row, one row per lead and a UTF-8 BOM", () => {
    const csv = submissionsToCsv([
      { id: 1, createdAt: "2026-12-16T10:00:00.000Z", name: "Zoë", email: "z@x.com", company: null, service: "seo", budget: "Not sure yet", plan: null, message: "Hi, there", source: "contact-page", status: "new", handledAt: null },
    ]);
    expect(csv.startsWith("﻿ID,Received (UTC),Status,Name")).toBe(true);
    expect(csv).toContain('1,2026-12-16T10:00:00.000Z,new,Zoë,z@x.com,,seo,Not sure yet,,"Hi, there",contact-page,');
  });
});

describe("admin session", () => {
  const secret = "s".repeat(40);

  it("accepts a fresh token and rejects expired or tampered ones", () => {
    const now = 1_000_000;
    const t = createSessionToken(secret, now, 1000);
    expect(verifySessionToken(t, secret, now + 500)).toBe(true);
    expect(verifySessionToken(t, secret, now + 1001)).toBe(false);
    expect(verifySessionToken(t, "x".repeat(40), now)).toBe(false);
    const [exp, mac] = t.split(".");
    expect(verifySessionToken(`${Number(exp) + 99999}.${mac}`, secret, now)).toBe(false);
    expect(verifySessionToken(undefined, secret, now)).toBe(false);
    expect(verifySessionToken("garbage", secret, now)).toBe(false);
  });

  it("refuses to work with a short secret", () => {
    const short = "short-secret";
    expect(verifySessionToken(createSessionToken(short), short)).toBe(false);
  });

  it("checks the password exactly", () => {
    expect(passwordMatches("correct horse", "correct horse", secret)).toBe(true);
    expect(passwordMatches("correct hors", "correct horse", secret)).toBe(false);
    expect(passwordMatches("", "", secret)).toBe(false);
  });

  it("requires both env vars with safe minimum lengths", () => {
    expect(adminConfig({})).toBeNull();
    expect(adminConfig({ ADMIN_PASSWORD: "longenough", ADMIN_SESSION_SECRET: "short" })).toBeNull();
    expect(adminConfig({ ADMIN_PASSWORD: "short", ADMIN_SESSION_SECRET: secret })).toBeNull();
    expect(adminConfig({ ADMIN_PASSWORD: "longenough", ADMIN_SESSION_SECRET: secret })).toEqual({ password: "longenough", secret });
  });
});
