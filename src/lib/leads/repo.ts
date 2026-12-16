import type { Db } from "@/lib/db/types";

/**
 * Contact form submissions, stored in Postgres (table: contact_submissions).
 * Every function takes the Db so it can run against Neon or, in tests, PGlite.
 */

export const LEAD_STATUSES = ["new", "handled", "spam"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export type NewSubmission = {
  name: string;
  email: string;
  company?: string | null;
  service: string;
  budget: string;
  plan?: string | null;
  message: string;
  source?: string;
};

export type Submission = Required<Omit<NewSubmission, "company" | "plan">> & {
  id: number;
  createdAt: string;
  company: string | null;
  plan: string | null;
  status: LeadStatus;
  handledAt: string | null;
};

export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS contact_submissions (
  id          BIGSERIAL PRIMARY KEY,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  company     TEXT,
  service     TEXT NOT NULL,
  budget      TEXT NOT NULL,
  plan        TEXT,
  message     TEXT NOT NULL,
  source      TEXT NOT NULL DEFAULT 'contact-page',
  status      TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'handled', 'spam')),
  handled_at  TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS contact_submissions_created_at_idx ON contact_submissions (created_at DESC);
CREATE INDEX IF NOT EXISTS contact_submissions_status_idx ON contact_submissions (status);
`;

const ready = new WeakMap<Db, Promise<void>>();

/** Creates the table on first use (idempotent), once per Db instance. */
export function ensureSchema(db: Db): Promise<void> {
  let p = ready.get(db);
  if (!p) {
    p = (async () => {
      for (const stmt of SCHEMA_SQL.split(";").map((s) => s.trim()).filter(Boolean)) await db.query(stmt);
    })();
    p.catch(() => ready.delete(db)); // retry next time if it failed
    ready.set(db, p);
  }
  return p;
}

type Row = {
  id: number | string;
  created_at: Date | string;
  name: string;
  email: string;
  company: string | null;
  service: string;
  budget: string;
  plan: string | null;
  message: string;
  source: string;
  status: LeadStatus;
  handled_at: Date | string | null;
};

const iso = (v: Date | string | null) => (v == null ? null : new Date(v).toISOString());

function toSubmission(r: Row): Submission {
  return {
    id: Number(r.id),
    createdAt: iso(r.created_at)!,
    name: r.name,
    email: r.email,
    company: r.company,
    service: r.service,
    budget: r.budget,
    plan: r.plan,
    message: r.message,
    source: r.source,
    status: r.status,
    handledAt: iso(r.handled_at),
  };
}

export async function insertSubmission(db: Db, s: NewSubmission): Promise<number> {
  await ensureSchema(db);
  const rows = await db.query<{ id: number | string }>(
    `INSERT INTO contact_submissions (name, email, company, service, budget, plan, message, source)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id`,
    [s.name, s.email, s.company || null, s.service, s.budget, s.plan || null, s.message, s.source ?? "contact-page"],
  );
  return Number(rows[0].id);
}

export type ListFilter = { q?: string; status?: LeadStatus | "all" };

function where(f: ListFilter): { clause: string; params: unknown[] } {
  const parts: string[] = [];
  const params: unknown[] = [];
  if (f.status && f.status !== "all") {
    params.push(f.status);
    parts.push(`status = $${params.length}`);
  }
  const q = f.q?.trim();
  if (q) {
    params.push(`%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`);
    const n = params.length;
    parts.push(`(name ILIKE $${n} OR email ILIKE $${n} OR company ILIKE $${n} OR message ILIKE $${n})`);
  }
  return { clause: parts.length ? `WHERE ${parts.join(" AND ")}` : "", params };
}

export async function listSubmissions(
  db: Db,
  f: ListFilter & { page?: number; pageSize?: number } = {},
): Promise<{ rows: Submission[]; total: number; counts: Record<LeadStatus, number> }> {
  await ensureSchema(db);
  const pageSize = Math.min(Math.max(f.pageSize ?? 25, 1), 200);
  const page = Math.max(f.page ?? 1, 1);
  const { clause, params } = where(f);
  const [rows, total, counts] = await Promise.all([
    db.query<Row>(
      `SELECT * FROM contact_submissions ${clause} ORDER BY created_at DESC, id DESC LIMIT ${pageSize} OFFSET ${(page - 1) * pageSize}`,
      params,
    ),
    db.query<{ n: number | string }>(`SELECT count(*) AS n FROM contact_submissions ${clause}`, params),
    db.query<{ status: LeadStatus; n: number | string }>(`SELECT status, count(*) AS n FROM contact_submissions GROUP BY status`),
  ]);
  const c = { new: 0, handled: 0, spam: 0 } as Record<LeadStatus, number>;
  for (const r of counts) c[r.status] = Number(r.n);
  return { rows: rows.map(toSubmission), total: Number(total[0]?.n ?? 0), counts: c };
}

/** All matching rows (newest first) for CSV export. */
export async function exportSubmissions(db: Db, f: ListFilter = {}): Promise<Submission[]> {
  await ensureSchema(db);
  const { clause, params } = where(f);
  const rows = await db.query<Row>(`SELECT * FROM contact_submissions ${clause} ORDER BY created_at DESC, id DESC`, params);
  return rows.map(toSubmission);
}

export async function setSubmissionStatus(db: Db, id: number, status: LeadStatus): Promise<boolean> {
  await ensureSchema(db);
  const rows = await db.query<{ id: number }>(
    `UPDATE contact_submissions
     SET status = $2, handled_at = CASE WHEN $2 = 'handled' THEN now() ELSE NULL END
     WHERE id = $1 RETURNING id`,
    [id, status],
  );
  return rows.length === 1;
}
