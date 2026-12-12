"use client";

import { useMemo, useState } from "react";
import { Bot, FlaskConical, Plus, X } from "lucide-react";
import { parseRobots, testUrl } from "@/lib/tools/robots";
import { toCsv } from "@/lib/tools/csv";
import {
  ActionButton,
  DownloadButton,
  EmptyState,
  IssueList,
  LevelIcon,
  Panel,
  ResetButton,
  Stat,
  TextAreaField,
  TextField,
  Workspace,
  useDebounced,
  useFileText,
} from "./tool-ui";

const SAMPLE = `User-agent: *
Disallow: /admin/
Disallow: /cart
Allow: /admin/help/
Disallow: /*?sessionid=

User-agent: Googlebot-Image
Disallow: /private-images/

Sitemap: https://www.example.com/sitemap.xml`;

const DIRECTIVES = [
  { name: "User-agent", body: "Starts a group and names the crawler it applies to (e.g. Googlebot, Bingbot) or * for all. Consecutive User-agent lines share the rules that follow." },
  { name: "Disallow", body: "A path prefix the crawler should not fetch. Disallow: / blocks everything; an empty value blocks nothing." },
  { name: "Allow", body: "A path the crawler may fetch even inside a disallowed folder. The longest matching rule wins." },
  { name: "Sitemap", body: "The absolute URL of an XML sitemap. Not tied to any group; you can list several." },
  { name: "* and $", body: "* matches any sequence of characters. $ at the end anchors the match to the end of the URL, e.g. /*.pdf$." },
  { name: "Crawl-delay", body: "Non-standard. Ignored by Google; honoured by some other crawlers as seconds between requests." },
];

export function RobotsTxtValidatorTool() {
  const [content, setContent] = useState("");
  const [agent, setAgent] = useState("Googlebot");
  const [urls, setUrls] = useState<string[]>([""]);
  const [debounced] = useDebounced(content, 150);
  const { handle, error: fileError } = useFileText((t) => setContent(t), 2 * 1024 * 1024);

  const parsed = useMemo(() => parseRobots(debounced), [debounced]);
  const tests = useMemo(
    () => urls.map((u) => (u.trim() ? { input: u, result: testUrl(parsed, u, agent || "*") } : null)),
    [urls, parsed, agent]
  );
  const errors = parsed.issues.filter((i) => i.level === "error").length;
  const warnings = parsed.issues.filter((i) => i.level === "warning").length;
  const lines = content.split(/\r?\n/);

  const csv = () =>
    toCsv([["line", "level", "message"], ...parsed.issues.map((i) => [i.line || "", i.level, i.message])]);

  return (
    <div className="space-y-5">
      <Workspace
        input={
          <Panel
            title="robots.txt content"
            actions={
              <>
                <ActionButton onClick={() => setContent(SAMPLE)}>Load example</ActionButton>
                <ResetButton onReset={() => { setContent(""); setUrls([""]); }} disabled={!content} />
              </>
            }
          >
            <div className="space-y-4">
              <TextAreaField
                label="Paste your robots.txt"
                mono
                rows={16}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={"User-agent: *\nDisallow: /private/"}
                aside={`${lines.length} lines`}
                hint="This tool checks the text you provide — it does not fetch files from websites."
              />
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-muted-foreground hover:text-foreground">
                <input type="file" accept=".txt,text/plain" className="sr-only" onChange={(e) => handle(e.target.files?.[0])} />
                <span className="rounded-full border border-border px-3 py-1.5 font-medium">Upload a .txt file</span>
              </label>
              {fileError && <p role="alert" className="text-xs text-danger">{fileError}</p>}
            </div>
          </Panel>
        }
        output={
          !content.trim() ? (
            <EmptyState icon={Bot} title="Paste a robots.txt to validate" description="You'll get line-by-line syntax checks, a summary of each user-agent group, and a tester to see whether specific URLs are allowed." action={<ActionButton onClick={() => setContent(SAMPLE)}>Try an example</ActionButton>} />
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Stat label="Groups" value={parsed.groups.length} />
                <Stat label="Sitemaps" value={parsed.sitemaps.length} />
                <Stat label="Errors" value={errors} tone={errors ? "negative" : "positive"} />
                <Stat label="Warnings" value={warnings} tone={warnings ? "negative" : "positive"} />
              </div>

              <Panel title="Test URLs" description="Check whether a crawler may fetch a URL under these rules.">
                <div className="space-y-4">
                  <TextField label="User-agent token" value={agent} onChange={(e) => setAgent(e.target.value)} placeholder="Googlebot" hint="e.g. Googlebot, Bingbot, GPTBot or * for the default group." />
                  {urls.map((u, i) => {
                    const t = tests[i];
                    const res = t?.result;
                    return (
                      <div key={i} className="space-y-2">
                        <div className="flex items-end gap-2">
                          <TextField
                            className="flex-1"
                            label={`URL or path ${urls.length > 1 ? i + 1 : ""}`}
                            value={u}
                            onChange={(e) => setUrls(urls.map((x, idx) => (idx === i ? e.target.value : x)))}
                            placeholder="/admin/settings or https://example.com/page"
                          />
                          {urls.length > 1 && (
                            <button
                              type="button"
                              onClick={() => setUrls(urls.filter((_, idx) => idx !== i))}
                              aria-label={`Remove URL ${i + 1}`}
                              className="mb-1 rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                        {res && ("error" in res ? (
                          <p className="text-xs text-danger">{res.error}</p>
                        ) : (
                          <div className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm ${res.allowed ? "border-success/30 bg-success/5" : "border-danger/30 bg-danger/5"}`}>
                            <LevelIcon level={res.allowed ? "pass" : "fail"} className="mt-0.5" />
                            <div>
                              <div className="font-semibold">{res.allowed ? "Allowed" : "Blocked"} <span className="font-mono text-xs font-normal text-muted-foreground">{res.path}</span></div>
                              <div className="mt-0.5 text-xs text-muted-foreground">{res.reason}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                  <ActionButton icon={Plus} onClick={() => setUrls([...urls, ""])} disabled={urls.length >= 20}>
                    Add URL
                  </ActionButton>
                </div>
              </Panel>

              <Panel title="Issues" actions={<DownloadButton filename="robots-txt-issues.csv" content={csv} mime="text/csv" label="Export" disabled={parsed.issues.length === 0} />}>
                <IssueList
                  items={parsed.issues.map((i, idx) => ({
                    level: i.level,
                    key: `${i.line}-${idx}`,
                    message: i.message,
                    meta: i.line ? (
                      <span className="font-mono">
                        Line {i.line}: {lines[i.line - 1]?.trim().slice(0, 80)}
                      </span>
                    ) : undefined,
                  }))}
                  empty="No syntax issues found."
                />
              </Panel>

              <Panel title="Groups">
                {parsed.groups.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No user-agent groups.</p>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {parsed.groups.map((g) => (
                      <div key={g.line} className="rounded-3xl border border-border bg-muted/20 p-4">
                        <div className="flex flex-wrap gap-1.5">
                          {g.userAgents.map((ua) => (
                            <span key={ua} className="rounded-full bg-foreground px-2.5 py-0.5 font-mono text-[11px] text-background">{ua}</span>
                          ))}
                        </div>
                        <ul className="mt-3 space-y-1 font-mono text-xs">
                          {g.rules.length === 0 && <li className="text-muted-foreground">No rules — everything allowed</li>}
                          {g.rules.map((r) => (
                            <li key={r.line} className="flex gap-2">
                              <span className={r.type === "allow" ? "text-success" : "text-danger"}>{r.type === "allow" ? "Allow" : "Disallow"}</span>
                              <span className="break-all">{r.path}</span>
                            </li>
                          ))}
                        </ul>
                        {g.crawlDelay !== undefined && <p className="mt-2 text-xs text-muted-foreground">Crawl-delay: {g.crawlDelay}s</p>}
                      </div>
                    ))}
                  </div>
                )}
                {parsed.sitemaps.length > 0 && (
                  <div className="mt-4 space-y-1 text-xs">
                    <div className="font-medium text-muted-foreground">Sitemaps</div>
                    {parsed.sitemaps.map((s) => (
                      <div key={s.line} className="break-all font-mono">{s.url}</div>
                    ))}
                  </div>
                )}
              </Panel>
            </>
          )
        }
      />
      <Panel title="Directive reference">
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DIRECTIVES.map((d) => (
            <div key={d.name} className="rounded-3xl border border-border p-4">
              <dt className="flex items-center gap-2 font-mono text-sm font-semibold">
                <FlaskConical className="h-3.5 w-3.5 text-icon" />
                {d.name}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{d.body}</dd>
            </div>
          ))}
        </dl>
      </Panel>
    </div>
  );
}
