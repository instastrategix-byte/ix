"use client";

import { useMemo, useState } from "react";
import { BookOpenText, Lightbulb } from "lucide-react";
import { analyzeReadability, fleschBand, READABILITY_LIMITS } from "@/lib/tools/readability";
import {
  CopyButton,
  EmptyState,
  Explain,
  Formula,
  IssueList,
  Meter,
  Panel,
  ResetButton,
  Stat,
  TextAreaField,
  Workspace,
  useDebounced,
} from "./tool-ui";
import { Loader } from "@/components/ui/loader";

export function ContentReadabilityCheckerTool() {
  const [text, setText] = useState("");
  const [debounced, pending] = useDebounced(text, 300);
  const r = useMemo(() => analyzeReadability(debounced), [debounced]);
  const band = r ? fleschBand(r.fleschReadingEase) : null;

  const report = r
    ? [
        `Words: ${r.words}`,
        `Sentences: ${r.sentences}`,
        `Paragraphs: ${r.paragraphs}`,
        `Flesch Reading Ease: ${r.fleschReadingEase} (${band?.label})`,
        `Flesch-Kincaid Grade: ${r.fleschKincaidGrade}`,
        `Gunning Fog: ${r.gunningFog}`,
        `ARI: ${r.automatedReadabilityIndex}`,
        `Average sentence length: ${r.avgSentenceLength} words`,
        "",
        "Suggestions:",
        ...r.suggestions.map((s) => `- ${s}`),
      ].join("\n")
    : "";

  return (
    <Workspace
      input={
        <Panel title="Your content" actions={<ResetButton onReset={() => setText("")} disabled={!text} />}>
          <TextAreaField
            label="Text to check"
            rows={18}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste a blog post, landing page or email. Separate paragraphs with a blank line."
            aside={r ? `${r.words.toLocaleString()} words` : undefined}
            hint="Formulas are calibrated for English text."
          />
        </Panel>
      }
      output={
        !r ? (
          pending && text.trim() ? (
            <div className="flex justify-center py-20"><Loader /></div>
          ) : (
            <EmptyState icon={BookOpenText} title="Paste content to check" description="You'll get four readability scores, sentence and paragraph statistics, flagged complex sentences, repeated words and specific suggestions." />
          )
        ) : (
          <>
            <Panel>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Flesch Reading Ease</div>
                  <div className="mt-1 font-display text-5xl font-semibold tabular-nums tracking-tight">{r.fleschReadingEase}</div>
                  <div className="mt-1 text-sm">
                    <span className="font-medium">{band!.label}</span> <span className="text-muted-foreground">· {band!.audience}</span>
                  </div>
                </div>
                <CopyButton text={report} label="Copy report" />
              </div>
              <div className="mt-5">
                <Meter label="0 = very hard · 100 = very easy" value={Math.max(0, Math.min(100, r.fleschReadingEase))} max={100} goodMin={60} goodMax={100} valueLabel={`${r.fleschReadingEase} / 100`} />
              </div>
            </Panel>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <Stat label="F-K grade" value={r.fleschKincaidGrade} hint="US school grade" />
              <Stat label="Gunning Fog" value={r.gunningFog} hint="Years of education" />
              <Stat label="ARI" value={r.automatedReadabilityIndex} hint="Grade level" />
              <Stat label="Avg sentence" value={`${r.avgSentenceLength}`} hint="words · aim ≈ 15–20" tone={r.avgSentenceLength > 20 ? "negative" : "positive"} />
              <Stat label="Avg paragraph" value={`${r.avgParagraphWords}`} hint={`words · ${r.avgParagraphSentences} sentences`} />
              <Stat label="Reading time" value={`${r.readingTimeMinutes < 1 ? "<1" : Math.round(r.readingTimeMinutes)} min`} hint={`at ${READABILITY_LIMITS.readingWpm} wpm`} />
            </div>

            <Panel title="Suggestions">
              <ul className="space-y-2">
                {r.suggestions.map((s) => (
                  <li key={s} className="flex items-start gap-3 rounded-2xl border border-border bg-muted/20 px-4 py-3 text-sm leading-relaxed">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-icon" />
                    {s}
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel title={`Complex sentences (${r.longSentences.length})`} description={`Over ${READABILITY_LIMITS.longSentenceWords} words, or with several complexity signals.`}>
              <IssueList
                empty="No complex sentences flagged."
                items={r.longSentences.slice(0, 30).map((s) => ({
                  level: s.words > READABILITY_LIMITS.veryLongSentenceWords ? "fail" : "warn",
                  key: String(s.index),
                  message: <span className="italic">“{s.text}”</span>,
                  meta: s.reasons.join(" · "),
                }))}
              />
            </Panel>

            <div className="grid gap-5 md:grid-cols-2">
              <Panel title={`Long paragraphs (${r.longParagraphs.length})`}>
                <IssueList
                  empty="No long paragraphs."
                  items={r.longParagraphs.slice(0, 20).map((p) => ({
                    level: "warn",
                    key: String(p.index),
                    message: p.preview,
                    meta: `Paragraph ${p.index + 1} · ${p.words} words · ${p.sentences} sentences`,
                  }))}
                />
              </Panel>
              <Panel title="Repeated words">
                {r.repeatedWords.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No content words repeated often enough to flag.</p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {r.repeatedWords.map((w) => (
                      <span key={w.word} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-sm">
                        {w.word}
                        <span className="rounded-full bg-foreground px-1.5 text-[11px] tabular-nums text-background">{w.count}</span>
                      </span>
                    ))}
                  </div>
                )}
                <p className="mt-3 text-xs text-muted-foreground">Words of 4+ letters (excluding stop words) used at least {Math.max(3, Math.ceil(r.words / 150))} times.</p>
              </Panel>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Stat label="Words" value={r.words.toLocaleString()} />
              <Stat label="Sentences" value={r.sentences.toLocaleString()} />
              <Stat label="Paragraphs" value={r.paragraphs.toLocaleString()} />
              <Stat label="Complex words" value={`${Math.round((r.complexWords / r.words) * 100)}%`} hint="3+ syllables" />
            </div>

            <Explain title="Formulas used">
              <Formula>Flesch = 206.835 − 1.015 × (words ÷ sentences) − 84.6 × (syllables ÷ words)</Formula>
              <Formula>F-K grade = 0.39 × (words ÷ sentences) + 11.8 × (syllables ÷ words) − 15.59</Formula>
              <Formula>Fog = 0.4 × (words ÷ sentences + 100 × complex words ÷ words)</Formula>
              <Formula>ARI = 4.71 × (letters ÷ words) + 0.5 × (words ÷ sentences) − 21.43</Formula>
              <p>Syllables are estimated with a vowel-group heuristic, so scores are close approximations. Passive voice is detected by pattern (“was built”), so review flags rather than rewriting automatically.</p>
            </Explain>
          </>
        )
      }
    />
  );
}
