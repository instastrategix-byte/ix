"use client";

import { useMemo, useState } from "react";
import { Percent, Info } from "lucide-react";
import { analyzeKeywordDensity, type TermStat } from "@/lib/tools/keyword-density";
import { toCsv } from "@/lib/tools/csv";
import {
  DownloadButton,
  EmptyState,
  Explain,
  Formula,
  Panel,
  ResetButton,
  Segmented,
  Stat,
  TextAreaField,
  TextField,
  Toggle,
  Workspace,
  useDebounced,
} from "./tool-ui";
import { Loader } from "@/components/ui/loader";

type Tab = "words" | "bigrams" | "trigrams" | "fourgrams";

export function KeywordDensityAnalyzerTool() {
  const [text, setText] = useState("");
  const [targets, setTargets] = useState("");
  const [stop, setStop] = useState(false);
  const [tab, setTab] = useState<Tab>("words");
  const [debounced, pending] = useDebounced(text, 200);

  const r = useMemo(
    () => analyzeKeywordDensity(debounced, { targets: targets.split(","), includeStopWords: stop, limit: 30 }),
    [debounced, targets, stop]
  );

  const rows: TermStat[] =
    tab === "words" ? r.topWords : tab === "bigrams" ? r.phrases.bigrams : tab === "trigrams" ? r.phrases.trigrams : r.phrases.fourgrams;
  const maxCount = rows[0]?.count ?? 1;

  const csv = () =>
    toCsv([
      ["type", "term", "count", "density_percent"],
      ...r.topWords.map((t) => ["word", t.term, t.count, t.density]),
      ...r.phrases.bigrams.map((t) => ["2-word phrase", t.term, t.count, t.density]),
      ...r.phrases.trigrams.map((t) => ["3-word phrase", t.term, t.count, t.density]),
      ...r.phrases.fourgrams.map((t) => ["4-word phrase", t.term, t.count, t.density]),
      ...r.targets.map((t) => ["target", t.term, t.count, t.density]),
    ]);

  return (
    <Workspace
      input={
        <Panel title="Your content" actions={<ResetButton onReset={() => { setText(""); setTargets(""); }} disabled={!text && !targets} />}>
          <div className="space-y-5">
            <TextAreaField
              label="Text to analyse"
              rows={14}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste an article, landing page copy or product description…"
              aside={`${r.totalWords.toLocaleString()} words`}
            />
            <TextField
              label="Target keywords (optional)"
              value={targets}
              onChange={(e) => setTargets(e.target.value)}
              placeholder="e.g. technical seo, site audit"
              hint="Separate multiple keywords or phrases with commas."
            />
            <Toggle checked={stop} onChange={setStop} label="Include stop words in the word list" />
          </div>
        </Panel>
      }
      output={
        r.totalWords === 0 ? (
          pending ? (
            <div className="flex justify-center py-20"><Loader /></div>
          ) : (
            <EmptyState icon={Percent} title="Paste some text to analyse" description="You'll see word count, the most frequent terms, repeated phrases and how often your target keywords appear." />
          )
        ) : (
          <>
            <div className="flex items-start gap-3 rounded-3xl border border-border bg-muted/30 p-4 text-sm leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <p>
                Keyword density is <strong className="text-foreground">not a Google ranking factor</strong> and there is no ideal percentage. Use these numbers to spot unnatural repetition or confirm a topic is covered.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Stat label="Total words" value={r.totalWords.toLocaleString()} emphasis />
              <Stat label="Unique words" value={r.uniqueWords.toLocaleString()} hint={`${Math.round((r.uniqueWords / r.totalWords) * 100)}% lexical variety`} />
              <Stat label="Content words" value={r.contentWords.toLocaleString()} hint="Excluding stop words" />
              <Stat label="Stop words" value={`${r.stopWordShare}%`} />
            </div>

            {r.targets.length > 0 && (
              <Panel title="Target keywords">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                        <th scope="col" className="pb-2 font-medium">Keyword</th>
                        <th scope="col" className="pb-2 text-right font-medium">Occurrences</th>
                        <th scope="col" className="pb-2 text-right font-medium">Density</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {r.targets.map((t) => (
                        <tr key={t.term}>
                          <td className="py-2.5 font-medium">{t.term}</td>
                          <td className="py-2.5 text-right tabular-nums">
                            {t.count === 0 ? <span className="text-warning">Not found</span> : t.count}
                          </td>
                          <td className="py-2.5 text-right tabular-nums">{t.density}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Panel>
            )}

            <Panel
              title="Frequency"
              actions={<DownloadButton filename="keyword-density.csv" content={csv} mime="text/csv" label="Export CSV" />}
            >
              <Segmented
                label="Term length"
                value={tab}
                onChange={setTab}
                options={[
                  { value: "words", label: "Words" },
                  { value: "bigrams", label: "2-word" },
                  { value: "trigrams", label: "3-word" },
                  { value: "fourgrams", label: "4-word" },
                ]}
                className="mb-5"
              />
              {rows.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  {tab === "words" ? "No words to show." : "No phrases of this length appear more than once."}
                </p>
              ) : (
                <ol className="space-y-1.5">
                  {rows.map((row, i) => (
                    <li key={row.term} className="relative overflow-hidden rounded-xl">
                      <div className="absolute inset-y-0 left-0 bg-foreground/[0.06]" style={{ width: `${(row.count / maxCount) * 100}%` }} aria-hidden />
                      <div className="relative flex items-center gap-3 px-3 py-2 text-sm">
                        <span className="w-6 text-xs tabular-nums text-muted-foreground">{i + 1}</span>
                        <span className="min-w-0 flex-1 truncate font-medium">{row.term}</span>
                        <span className="tabular-nums">{row.count}×</span>
                        <span className="w-16 text-right tabular-nums text-muted-foreground">{row.density}%</span>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </Panel>

            <Explain>
              <Formula>density = occurrences × words in term ÷ total words × 100</Formula>
              <p>Words are split on letters and numbers; apostrophes inside words are kept. Phrases are listed when they appear at least twice and don&apos;t begin or end with a stop word. Target keyword matches are whole-word and case-insensitive.</p>
            </Explain>
          </>
        )
      }
    />
  );
}
