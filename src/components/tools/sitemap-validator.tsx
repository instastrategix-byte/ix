"use client";

import { useMemo, useState } from "react";
import { FileCode2 } from "lucide-react";
import { validateSitemap } from "@/lib/tools/sitemap";
import { toCsv } from "@/lib/tools/csv";
import {
  ActionButton,
  DownloadButton,
  EmptyState,
  ErrorBox,
  IssueList,
  LevelIcon,
  Panel,
  ResetButton,
  Segmented,
  Stat,
  TextAreaField,
  Workspace,
  useDebounced,
  useFileText,
} from "./tool-ui";
import { Loader } from "@/components/ui/loader";

const SAMPLE = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.example.com/</loc>
    <lastmod>2026-01-15</lastmod>
  </url>
  <url>
    <loc>https://www.example.com/services</loc>
    <lastmod>2026-01-10T09:00:00+00:00</lastmod>
  </url>
  <url>
    <loc>https://www.example.com/services</loc>
  </url>
  <url>
    <loc>/contact</loc>
    <lastmod>15-01-2026</lastmod>
  </url>
</urlset>`;

const PAGE = 100;

export function SitemapValidatorTool() {
  const [xml, setXml] = useState("");
  const [view, setView] = useState<"issues" | "urls">("issues");
  const [page, setPage] = useState(1);
  const [debounced, pending] = useDebounced(xml, 300);
  const { handle, error: fileError } = useFileText((t) => setXml(t), 50 * 1024 * 1024);

  const r = useMemo(() => (debounced.trim() ? validateSitemap(debounced) : null), [debounced]);
  const errors = r?.issues.filter((i) => i.level === "error").length ?? 0;
  const warnings = r?.issues.filter((i) => i.level === "warning").length ?? 0;
  const invalid = r?.entries.filter((e) => !e.valid).length ?? 0;
  const pages = r ? Math.max(1, Math.ceil(r.entries.length / PAGE)) : 1;

  const issuesCsv = () =>
    toCsv([["level", "line", "url", "message"], ...(r?.issues ?? []).map((i) => [i.level, i.line ?? "", i.url ?? "", i.message])]);
  const urlsCsv = () =>
    toCsv([["loc", "line", "lastmod", "changefreq", "priority", "valid"], ...(r?.entries ?? []).map((e) => [e.loc, e.line, e.lastmod ?? "", e.changefreq ?? "", e.priority ?? "", e.valid ? "yes" : "no"])]);

  return (
    <Workspace
      input={
        <Panel
          title="Sitemap XML"
          actions={
            <>
              <ActionButton onClick={() => setXml(SAMPLE)}>Load example</ActionButton>
              <ResetButton onReset={() => { setXml(""); setPage(1); }} disabled={!xml} />
            </>
          }
        >
          <div className="space-y-4">
            <TextAreaField
              label="Paste sitemap or sitemap index XML"
              mono
              rows={18}
              value={xml}
              onChange={(e) => { setXml(e.target.value); setPage(1); }}
              placeholder={'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">…'}
              hint="URLs are checked for format only — they are not fetched."
            />
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-muted-foreground hover:text-foreground">
              <input type="file" accept=".xml,text/xml,application/xml" className="sr-only" onChange={(e) => handle(e.target.files?.[0])} />
              <span className="rounded-full border border-border px-3 py-1.5 font-medium">Upload an .xml file</span>
            </label>
            {fileError && <p role="alert" className="text-xs text-danger">{fileError}</p>}
          </div>
        </Panel>
      }
      output={
        !r ? (
          pending && xml.trim() ? (
            <div className="flex justify-center py-20"><Loader /></div>
          ) : (
            <EmptyState icon={FileCode2} title="Paste or upload a sitemap" description="Checks well-formed XML, the sitemaps.org namespace, required <loc> tags, URL format, lastmod dates, duplicates and file limits." action={<ActionButton onClick={() => setXml(SAMPLE)}>Try an example</ActionButton>} />
          )
        ) : r.parseError ? (
          <ErrorBox title="The XML is not well-formed">
            <p>{r.parseError.message}</p>
            <p className="mt-2 font-mono text-xs">Line {r.parseError.line}, column {r.parseError.column}</p>
            <pre className="mt-3 overflow-auto rounded-xl bg-background/60 p-3 font-mono text-xs leading-relaxed">
              {debounced.split("\n").slice(Math.max(0, r.parseError.line - 3), r.parseError.line + 1).map((l, i, arr) => {
                const n = Math.max(0, r.parseError!.line - 3) + i + 1;
                return (
                  <div key={n + arr.length} className={n === r.parseError!.line ? "bg-danger/15" : undefined}>
                    <span className="mr-3 inline-block w-8 select-none text-right text-muted-foreground">{n}</span>
                    {l}
                  </div>
                );
              })}
            </pre>
            <p className="mt-3 text-xs text-muted-foreground">Search engines cannot read a sitemap that isn&apos;t well-formed XML. Fix this first, then the entries will be checked.</p>
          </ErrorBox>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Stat label={r.kind === "sitemapindex" ? "Sitemaps" : "URLs"} value={r.entries.length.toLocaleString()} emphasis hint={r.kind === "sitemapindex" ? "Sitemap index" : "URL set"} />
              <Stat label="Errors" value={errors} tone={errors ? "negative" : "positive"} />
              <Stat label="Warnings" value={warnings} tone={warnings ? "negative" : "positive"} />
              <Stat label="Duplicates" value={r.duplicates.length} tone={r.duplicates.length ? "negative" : "positive"} />
            </div>
            <div className={`flex items-center gap-3 rounded-3xl border p-4 text-sm ${errors ? "border-danger/30 bg-danger/5" : "border-success/30 bg-success/5"}`}>
              <LevelIcon level={errors ? "fail" : "pass"} />
              {errors
                ? `${errors} error${errors > 1 ? "s" : ""} found${invalid ? `; ${invalid} entr${invalid > 1 ? "ies have" : "y has"} an invalid or missing <loc>` : ""}.`
                : `Valid ${r.kind === "sitemapindex" ? "sitemap index" : "sitemap"} structure. ${(r.byteSize / 1024).toFixed(1)} KB.`}
            </div>

            <Panel
              actions={
                <DownloadButton
                  filename={view === "issues" ? "sitemap-issues.csv" : "sitemap-urls.csv"}
                  content={view === "issues" ? issuesCsv : urlsCsv}
                  mime="text/csv"
                  label="Export CSV"
                />
              }
              title={view === "issues" ? "Issues" : "Entries"}
            >
              <Segmented
                label="Result view"
                value={view}
                onChange={setView}
                options={[
                  { value: "issues", label: `Issues (${r.issues.length})` },
                  { value: "urls", label: `Entries (${r.entries.length})` },
                ]}
                className="mb-5"
              />
              {view === "issues" ? (
                <IssueList
                  items={r.issues.slice(0, 500).map((i, idx) => ({
                    level: i.level,
                    key: `${idx}`,
                    message: i.message,
                    meta: [i.line ? `Line ${i.line}` : "", i.url ?? ""].filter(Boolean).join(" · ") || undefined,
                  }))}
                  empty="No issues found."
                />
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="text-muted-foreground">
                        <tr>
                          <th scope="col" className="pb-2 pr-3 font-medium">Line</th>
                          <th scope="col" className="pb-2 pr-3 font-medium">URL</th>
                          <th scope="col" className="pb-2 pr-3 font-medium">Last modified</th>
                          <th scope="col" className="pb-2 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {r.entries.slice((page - 1) * PAGE, page * PAGE).map((e, i) => (
                          <tr key={`${e.line}-${i}`}>
                            <td className="py-2 pr-3 tabular-nums text-muted-foreground">{e.line}</td>
                            <td className="max-w-[320px] break-all py-2 pr-3 font-mono">{e.loc || <em className="text-muted-foreground">missing</em>}</td>
                            <td className="py-2 pr-3 tabular-nums">{e.lastmod ?? "—"}</td>
                            <td className="py-2"><LevelIcon level={e.valid ? "pass" : "fail"} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {pages > 1 && (
                    <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                      <ActionButton onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>Previous</ActionButton>
                      <span>Page {page} of {pages}</span>
                      <ActionButton onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages}>Next</ActionButton>
                    </div>
                  )}
                </>
              )}
              {view === "issues" && r.issues.length > 500 && (
                <p className="mt-3 text-xs text-muted-foreground">Showing the first 500 of {r.issues.length.toLocaleString()} issues. Export CSV for the full list.</p>
              )}
            </Panel>
          </>
        )
      }
    />
  );
}
