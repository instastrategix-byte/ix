import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { getDb } from "@/lib/db/client";
import { LEAD_STATUSES, listSubmissions, type LeadStatus } from "@/lib/leads/repo";
import { services } from "@/data/services";
import { logout, updateStatus } from "../actions";

const PAGE_SIZE = 25;
const serviceName = new Map<string, string>([...services.map((s) => [s.slug, s.title] as [string, string]), ["not-sure", "Not sure yet"]]);

type Search = { q?: string; status?: string; page?: string };

function hrefWith(base: Search, patch: Search): string {
  const p = new URLSearchParams();
  const merged = { ...base, ...patch };
  if (merged.q) p.set("q", merged.q);
  if (merged.status && merged.status !== "all") p.set("status", merged.status);
  if (merged.page && merged.page !== "1") p.set("page", merged.page);
  const s = p.toString();
  return s ? `?${s}` : "?";
}

const fmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

const badge: Record<LeadStatus, string> = {
  new: "bg-btn-border/15 text-foreground",
  handled: "bg-emerald-100 text-emerald-800",
  spam: "bg-zinc-200 text-zinc-600",
};

export default async function LeadsPage({ searchParams }: { searchParams: Search }) {
  requireAdmin();
  const db = getDb();

  const status = (LEAD_STATUSES as readonly string[]).includes(searchParams.status ?? "") ? (searchParams.status as LeadStatus) : "all";
  const q = (searchParams.q ?? "").slice(0, 100);
  const page = Math.max(1, Number.parseInt(searchParams.page ?? "1", 10) || 1);
  const current: Search = { q, status, page: String(page) };

  const header = (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Admin</p>
        <h1 className="font-display text-2xl font-semibold">Contact form leads</h1>
      </div>
      <form action={logout}>
        <button className="rounded-full border border-border px-4 py-2 text-sm hover:bg-background">Sign out</button>
      </form>
    </div>
  );

  if (!db) {
    return (
      <div className="mx-auto max-w-6xl px-4">
        {header}
        <p className="mt-8 rounded-2xl border border-border bg-background p-6 text-sm text-muted-foreground">
          No database connected. Add Neon in Vercel → Storage (it sets <code>DATABASE_URL</code>), then redeploy.
        </p>
      </div>
    );
  }

  let data: Awaited<ReturnType<typeof listSubmissions>>;
  try {
    data = await listSubmissions(db, { q, status, page, pageSize: PAGE_SIZE });
  } catch (err) {
    return (
      <div className="mx-auto max-w-6xl px-4">
        {header}
        <p className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          Could not read from the database: {err instanceof Error ? err.message : "unknown error"}
        </p>
      </div>
    );
  }

  const { rows, total, counts } = data;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const all = counts.new + counts.handled + counts.spam;
  const tabs: { key: LeadStatus | "all"; label: string; n: number }[] = [
    { key: "all", label: "All", n: all },
    { key: "new", label: "New", n: counts.new },
    { key: "handled", label: "Handled", n: counts.handled },
    { key: "spam", label: "Spam", n: counts.spam },
  ];
  const exportHref = `/admin/leads/export${hrefWith({ q, status }, {}).replace(/^\?$/, "")}`;

  return (
    <div className="mx-auto max-w-6xl px-4">
      {header}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <nav className="flex flex-wrap gap-2" aria-label="Filter by status">
          {tabs.map((t) => (
            <Link
              key={t.key}
              href={hrefWith(current, { status: t.key, page: "1" })}
              className={`rounded-full border px-3.5 py-1.5 text-sm ${status === t.key ? "border-foreground bg-foreground text-background" : "border-border bg-background"}`}
            >
              {t.label} <span className="opacity-60">{t.n}</span>
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap items-center gap-2">
          <form className="flex gap-2" action="/admin/leads">
            {status !== "all" && <input type="hidden" name="status" value={status} />}
            <input
              name="q"
              defaultValue={q}
              placeholder="Search name, email, company, message"
              className="w-64 rounded-full border border-border bg-background px-4 py-1.5 text-sm outline-none focus:border-btn-border"
            />
            <button className="rounded-full border border-border bg-background px-4 py-1.5 text-sm">Search</button>
          </form>
          <a href={exportHref} className="rounded-full bg-foreground px-4 py-1.5 text-sm font-medium text-background">
            Export CSV
          </a>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        {total} {total === 1 ? "lead" : "leads"}
        {q && <> matching “{q}”</>}. Times shown in IST.
      </p>

      {rows.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-border bg-background p-10 text-center text-sm text-muted-foreground">
          No leads yet{q || status !== "all" ? " for this filter" : ""}.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {rows.map((r) => (
            <li key={r.id} className="rounded-2xl border border-border bg-background p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold">
                    {r.name}
                    {r.company && <span className="font-normal text-muted-foreground"> · {r.company}</span>}
                  </p>
                  <a href={`mailto:${r.email}`} className="text-sm underline underline-offset-2">
                    {r.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className={`rounded-full px-2.5 py-1 font-medium ${badge[r.status]}`}>{r.status}</span>
                  <time dateTime={r.createdAt} className="text-muted-foreground">
                    {fmt.format(new Date(r.createdAt))}
                  </time>
                </div>
              </div>
              <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                <div><dt className="inline text-muted-foreground">Service: </dt><dd className="inline">{serviceName.get(r.service) ?? r.service}</dd></div>
                <div><dt className="inline text-muted-foreground">Budget: </dt><dd className="inline">{r.budget}</dd></div>
                {r.plan && <div><dt className="inline text-muted-foreground">Plan: </dt><dd className="inline capitalize">{r.plan}</dd></div>}
                <div><dt className="inline text-muted-foreground">#</dt><dd className="inline">{r.id}</dd></div>
              </dl>
              <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed">{r.message}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {LEAD_STATUSES.filter((s) => s !== r.status).map((s) => (
                  <form key={s} action={updateStatus}>
                    <input type="hidden" name="id" value={r.id} />
                    <input type="hidden" name="status" value={s} />
                    <button className="rounded-full border border-border px-3 py-1 text-xs hover:bg-muted">
                      Mark as {s}
                    </button>
                  </form>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}

      {pages > 1 && (
        <nav className="mt-6 flex items-center justify-between text-sm" aria-label="Pagination">
          {page > 1 ? <Link href={hrefWith(current, { page: String(page - 1) })} className="underline">← Newer</Link> : <span />}
          <span className="text-muted-foreground">Page {page} of {pages}</span>
          {page < pages ? <Link href={hrefWith(current, { page: String(page + 1) })} className="underline">Older →</Link> : <span />}
        </nav>
      )}
    </div>
  );
}
