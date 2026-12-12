"use client";

import { useMemo, useState } from "react";
import { Heading, ArrowDownToLine } from "lucide-react";
import { analyzeTitle, measureTextWidth, SERP_LIMITS } from "@/lib/tools/serp";
import { CopyButton, EmptyState, IssueList, Meter, Panel, ResetButton, Stat, TextField, Workspace, ActionButton, Explain, Formula } from "./tool-ui";

export function TitleTagCheckerTool() {
  const [title, setTitle] = useState("");
  const [keyword, setKeyword] = useState("");
  const [brand, setBrand] = useState("");
  const r = useMemo(() => analyzeTitle(title, { keyword, brand }), [title, keyword, brand]);
  const hasTitle = title.trim().length > 0;

  // Characters beyond the estimated cut-off, for the visual marker.
  const cutIndex = useMemo(() => {
    if (!r.truncated) return -1;
    let acc = 0;
    const chars = Array.from(r.title);
    for (let i = 0; i < chars.length; i++) {
      acc += measureTextWidth(chars[i], SERP_LIMITS.titleFontPx);
      if (acc > SERP_LIMITS.titleMaxPx) return i;
    }
    return -1;
  }, [r]);

  return (
    <Workspace
      input={
        <Panel
          title="Your title"
          actions={<ResetButton onReset={() => { setTitle(""); setKeyword(""); setBrand(""); }} disabled={!title && !keyword && !brand} />}
        >
          <div className="space-y-5">
            <TextField label="Title tag" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Paste or type a page title" aside={`${r.length} chars`} autoFocus />
            <TextField label="Target keyword (optional)" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="e.g. technical seo audit" />
            <TextField label="Brand name (optional)" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="e.g. Instastrategix" />
          </div>
        </Panel>
      }
      output={
        !hasTitle ? (
          <EmptyState icon={Heading} title="Enter a title to check" description="You'll see its length in characters and estimated pixels, where it is likely to be cut off, and suggestions built from your own words." />
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Stat label="Characters" value={r.length} hint="Guide: 30–60" />
              <Stat label="Est. pixels" value={Math.round(r.pixelWidth)} hint={`Limit ~${SERP_LIMITS.titleMaxPx}px`} tone={r.truncated ? "negative" : "positive"} />
              <Stat label="Words" value={r.words} />
              <Stat label="Truncation" value={r.truncated ? "Likely" : "Unlikely"} tone={r.truncated ? "negative" : "positive"} />
            </div>

            <Panel title="Where the title is likely to be cut">
              <Meter label="Width used" value={r.pixelWidth} max={Math.max(800, r.pixelWidth)} goodMin={250} goodMax={SERP_LIMITS.titleMaxPx} valueLabel={`${Math.round((r.pixelWidth / SERP_LIMITS.titleMaxPx) * 100)}% of ~${SERP_LIMITS.titleMaxPx}px`} />
              <p className="mt-5 break-words rounded-2xl border border-border bg-muted/20 p-4 text-lg leading-relaxed" style={{ fontFamily: "Arial, sans-serif" }}>
                {cutIndex === -1 ? (
                  r.title
                ) : (
                  <>
                    <span>{Array.from(r.title).slice(0, cutIndex).join("")}</span>
                    <span className="rounded bg-danger/15 text-danger line-through decoration-danger/60">
                      {Array.from(r.title).slice(cutIndex).join("")}
                    </span>
                  </>
                )}
              </p>
              <p className="mt-3 text-xs text-muted-foreground">
                Displayed as: <span className="text-foreground">{r.preview}</span>
              </p>
            </Panel>

            <Panel title="Checks">
              <IssueList items={r.checks.map((c) => ({ level: c.level, message: c.message, key: c.id }))} />
            </Panel>

            <Panel title="Suggestions" description="Built only from your words. Review before using.">
              {r.suggestions.length === 0 ? (
                <p className="text-sm text-muted-foreground">No rewrites needed for this title based on these checks.</p>
              ) : (
                <ul className="space-y-3">
                  {r.suggestions.map((s) => {
                    const w = measureTextWidth(s.value, SERP_LIMITS.titleFontPx);
                    return (
                      <li key={s.label} className="rounded-2xl border border-border p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{s.label}</span>
                          <div className="flex gap-2">
                            <ActionButton icon={ArrowDownToLine} onClick={() => setTitle(s.value)}>
                              Use
                            </ActionButton>
                            <CopyButton text={s.value} />
                          </div>
                        </div>
                        <p className="mt-2 font-medium" style={{ fontFamily: "Arial, sans-serif" }}>{s.value}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {s.reason} · {Array.from(s.value).length} chars · ~{Math.round(w)}px
                        </p>
                      </li>
                    );
                  })}
                </ul>
              )}
            </Panel>

            <Explain>
              <p>Pixel width is the sum of each character&apos;s advance width in Arial at 20px — the font and size Google uses for desktop titles:</p>
              <Formula>width = Σ (glyph advance ÷ 1000) × 20px</Formula>
              <p>Titles wider than about 600px are usually shortened with an ellipsis. Google can also rewrite titles entirely, so this is an estimate.</p>
            </Explain>
          </>
        )
      }
    />
  );
}
