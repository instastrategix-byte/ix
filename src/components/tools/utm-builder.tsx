"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2, Link2 } from "lucide-react";
import { buildUtmUrl, type UtmInput, type UtmOptions } from "@/lib/tools/utm";
import { toCsv } from "@/lib/tools/csv";
import {
  ActionButton,
  CopyButton,
  DownloadButton,
  IssueList,
  Panel,
  ResetButton,
  SelectField,
  TextField,
  Toggle,
  Workspace,
} from "./tool-ui";

const EMPTY: UtmInput = { url: "", source: "", medium: "", campaign: "", term: "", content: "", id: "" };
type Saved = UtmInput & { result: string; label: string };

export function UtmBuilderTool() {
  const [v, setV] = useState<UtmInput>(EMPTY);
  const [opts, setOpts] = useState<Required<UtmOptions>>({ lowercase: true, spaces: "underscore" });
  const [saved, setSaved] = useState<Saved[]>([]);
  const [touched, setTouched] = useState(false);
  const set = (k: keyof UtmInput) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setTouched(true);
    setV((s) => ({ ...s, [k]: e.target.value }));
  };

  const r = useMemo(() => buildUtmUrl(v, opts), [v, opts]);
  const err = (k: keyof UtmInput) => (r.ok ? undefined : r.errors[k]);
  const showErrors = touched && !!(v.url || v.source || v.medium || v.campaign);

  const addToList = () => {
    if (!r.ok) return;
    setSaved((s) => [...s, { ...v, result: r.url, label: v.content || v.campaign }]);
  };

  const csv = () =>
    toCsv([
      ["landing_page", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id", "tagged_url"],
      ...saved.map((s) => [s.url, s.source, s.medium, s.campaign, s.term ?? "", s.content ?? "", s.id ?? "", s.result]),
    ]);

  return (
    <Workspace
      input={
        <Panel title="Campaign details" actions={<ResetButton onReset={() => { setV(EMPTY); setTouched(false); }} disabled={!Object.values(v).some(Boolean)} />}>
          <div className="space-y-5">
            <TextField label="Website URL" required type="url" inputMode="url" value={v.url} onChange={set("url")} placeholder="https://example.com/landing-page" error={showErrors ? err("url") : undefined} />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField label="Campaign source" required value={v.source} onChange={set("source")} placeholder="google, newsletter, linkedin" hint="utm_source — where the traffic comes from" error={showErrors ? err("source") : undefined} />
              <TextField label="Campaign medium" required value={v.medium} onChange={set("medium")} placeholder="cpc, email, social" hint="utm_medium — the marketing channel" error={showErrors ? err("medium") : undefined} />
            </div>
            <TextField label="Campaign name" required value={v.campaign} onChange={set("campaign")} placeholder="spring_sale_2026" hint="utm_campaign" error={showErrors ? err("campaign") : undefined} />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField label="Campaign term" value={v.term} onChange={set("term")} placeholder="running shoes" hint="utm_term — paid keyword (optional)" />
              <TextField label="Campaign content" value={v.content} onChange={set("content")} placeholder="hero_banner" hint="utm_content — ad or link variant (optional)" />
            </div>
            <TextField label="Campaign ID" value={v.id} onChange={set("id")} placeholder="abc.123" hint="utm_id — optional, used for GA4 data import" />
            <div className="space-y-4 rounded-3xl border border-border bg-muted/20 p-4">
              <Toggle checked={opts.lowercase} onChange={(lowercase) => setOpts((o) => ({ ...o, lowercase }))} label="Convert values to lowercase" />
              <SelectField
                label="Spaces in values"
                value={opts.spaces}
                onChange={(e) => setOpts((o) => ({ ...o, spaces: e.target.value as Required<UtmOptions>["spaces"] }))}
                options={[
                  { value: "underscore", label: "Replace with _ (spring_sale)" },
                  { value: "dash", label: "Replace with - (spring-sale)" },
                  { value: "encode", label: "Keep, encoded as %20" },
                ]}
              />
            </div>
          </div>
        </Panel>
      }
      output={
        <>
          <Panel title="Campaign URL" actions={<CopyButton text={r.ok ? r.url : ""} label="Copy URL" />}>
            <div className="min-h-[96px] break-all rounded-2xl border border-border bg-muted/30 p-4 font-mono text-sm leading-relaxed">
              {r.ok ? (
                <UrlParts url={r.url} />
              ) : (
                <span className="text-muted-foreground">Fill in the URL, source, medium and campaign to generate a link.</span>
              )}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <ActionButton variant="solid" icon={Plus} onClick={addToList} disabled={!r.ok}>
                Add to link list
              </ActionButton>
            </div>
            {r.warnings.length > 0 && (
              <div className="mt-4">
                <IssueList items={r.warnings.map((w) => ({ level: "warn" as const, message: w, key: w }))} />
              </div>
            )}
          </Panel>

          <Panel
            title={`Link list (${saved.length})`}
            description="Build several variants, then export them together."
            actions={
              <>
                <CopyButton text={saved.map((s) => s.result).join("\n")} label="Copy all" disabled={!saved.length} />
                <DownloadButton filename="utm-links.csv" content={csv} mime="text/csv" label="Export CSV" disabled={!saved.length} />
                <ResetButton onReset={() => setSaved([])} disabled={!saved.length} label="Clear" />
              </>
            }
          >
            {saved.length === 0 ? (
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Link2 className="h-4 w-4" /> Links you add will appear here for this session.
              </div>
            ) : (
              <ul className="space-y-2">
                {saved.map((s, i) => (
                  <li key={`${s.result}-${i}`} className="flex items-start gap-3 rounded-2xl border border-border p-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-medium text-muted-foreground">{s.source} / {s.medium} · {s.label}</div>
                      <div className="mt-1 break-all font-mono text-xs">{s.result}</div>
                    </div>
                    <CopyButton text={s.result} label="Copy" />
                    <button
                      type="button"
                      onClick={() => setSaved(saved.filter((_, idx) => idx !== i))}
                      aria-label="Remove link"
                      className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </>
      }
    />
  );
}

/** Show the base URL dimmed and each UTM parameter emphasised. */
function UrlParts({ url }: { url: string }) {
  const [base, rest = ""] = url.split("?");
  const [query, hash] = rest.split("#");
  return (
    <>
      <span className="text-muted-foreground">{base}?</span>
      {query.split("&").map((p, i) => (
        <span key={i}>
          {i > 0 && <span className="text-muted-foreground">&amp;</span>}
          {p.startsWith("utm_") ? <span className="font-semibold text-foreground">{p}</span> : <span className="text-muted-foreground">{p}</span>}
        </span>
      ))}
      {hash !== undefined && <span className="text-muted-foreground">#{hash}</span>}
    </>
  );
}
