import { ArrowRight, ArrowDown, Lightbulb, TriangleAlert, Info, MessageSquareQuote } from "lucide-react";
import type { ArticleBlock } from "@/content/blog/types";
import { headingId } from "@/content/blog/utils";
import { cn } from "@/lib/utils";
import { Inline } from "./inline";

const calloutTone = {
  tip: { icon: Lightbulb, label: "Tip", cls: "border-foreground/15 bg-foreground/[0.03]" },
  note: { icon: Info, label: "Note", cls: "border-border bg-muted/40" },
  warning: { icon: TriangleAlert, label: "Watch out", cls: "border-warning/30 bg-warning/[0.06]" },
} as const;

export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="article-prose">
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  );
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={headingId(block.text)} className="scroll-mt-28 pt-6 font-display text-2xl font-semibold tracking-tight text-foreground md:text-[1.85rem] md:leading-tight">
          <Inline text={block.text} />
        </h2>
      );
    case "h3":
      return (
        <h3 id={headingId(block.text)} className="scroll-mt-28 pt-2 text-lg font-semibold tracking-tight text-foreground md:text-xl">
          <Inline text={block.text} />
        </h3>
      );
    case "p":
      return <p><Inline text={block.text} /></p>;
    case "ul":
      return (
        <ul className="space-y-2.5 pl-1">
          {block.items.map((item, i) => (
            <li key={i} className="relative pl-6 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-foreground/50">
              <Inline text={item} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="space-y-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-4">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-xs font-semibold tabular-nums text-foreground">{i + 1}</span>
              <span><Inline text={item} /></span>
            </li>
          ))}
        </ol>
      );
    case "callout": {
      const tone = calloutTone[block.tone];
      return (
        <aside className={cn("not-prose rounded-3xl border p-5 md:p-6", tone.cls)} role="note">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <tone.icon className="h-4 w-4" />
            {block.title ?? tone.label}
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground"><Inline text={block.text} /></p>
        </aside>
      );
    }
    case "answer":
      return (
        <section className="rounded-3xl border border-foreground/15 bg-card p-5 shadow-soft md:p-7" aria-label={block.question}>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <MessageSquareQuote className="h-4 w-4" /> Quick answer
          </div>
          <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">{block.question}</h3>
          <p className="mt-2 leading-relaxed text-foreground/85"><Inline text={block.text} /></p>
        </section>
      );
    case "quote":
      return (
        <figure className="border-l-2 border-foreground/60 pl-6">
          <blockquote className="font-display text-xl leading-snug text-foreground md:text-2xl">“<Inline text={block.text} />”</blockquote>
          <figcaption className="mt-3 text-sm text-muted-foreground">— <Inline text={block.cite} /></figcaption>
        </figure>
      );
    case "table":
      return (
        <figure className="-mx-1 overflow-hidden rounded-3xl border border-border">
          <div className="overflow-x-auto" data-lenis-prevent>
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-muted/60 text-foreground">
                <tr>
                  {block.head.map((h, i) => (
                    <th key={i} scope="col" className="px-4 py-3 font-semibold"><Inline text={h} /></th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {block.rows.map((row, r) => (
                  <tr key={r} className="align-top">
                    {row.map((cell, c) => (
                      <td key={c} className={cn("px-4 py-3 leading-relaxed", c === 0 ? "font-medium text-foreground" : "text-muted-foreground")}>
                        <Inline text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && <figcaption className="border-t border-border px-4 py-2.5 text-xs text-muted-foreground"><Inline text={block.caption} /></figcaption>}
        </figure>
      );
    case "steps":
      return (
        <figure className="rounded-3xl border border-border bg-muted/20 p-5 md:p-7">
          {block.title && <figcaption className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{block.title}</figcaption>}
          <ol className="relative space-y-5">
            <span aria-hidden className="absolute bottom-3 left-[15px] top-3 w-px bg-border" />
            {block.items.map((item, i) => (
              <li key={i} className="relative flex gap-4">
                <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-semibold tabular-nums text-background">{i + 1}</span>
                <div className="pt-1">
                  <div className="font-semibold text-foreground"><Inline text={item.title} /></div>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground"><Inline text={item.text} /></p>
                </div>
              </li>
            ))}
          </ol>
        </figure>
      );
    case "flow":
      return (
        <figure className="rounded-3xl border border-border bg-gradient-to-br from-muted/50 to-transparent p-5 md:p-7">
          {block.title && <figcaption className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{block.title}</figcaption>}
          <ol className="flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            {block.items.map((item, i) => (
              <li key={i} className="flex flex-col items-center gap-2 sm:flex-row">
                <span className="w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-center text-sm font-medium text-foreground shadow-soft sm:w-auto">
                  <Inline text={item} />
                </span>
                {i < block.items.length - 1 && (
                  <>
                    <ArrowRight aria-hidden className="hidden h-4 w-4 shrink-0 text-muted-foreground sm:block" />
                    <ArrowDown aria-hidden className="h-4 w-4 shrink-0 text-muted-foreground sm:hidden" />
                  </>
                )}
              </li>
            ))}
          </ol>
        </figure>
      );
    case "compare":
      return (
        <figure>
          {block.title && <figcaption className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{block.title}</figcaption>}
          <div className="grid gap-3 sm:grid-cols-2">
            {[block.left, block.right].map((side, s) => (
              <div key={s} className={cn("rounded-3xl border p-5", s === 0 ? "border-border bg-muted/30" : "border-foreground/20 bg-card shadow-soft")}>
                <div className="font-semibold text-foreground"><Inline text={side.label} /></div>
                <ul className="mt-3 space-y-2 text-[15px]">
                  {side.items.map((item, i) => (
                    <li key={i} className="flex gap-2.5 leading-relaxed">
                      <span aria-hidden className={cn("mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full", s === 0 ? "bg-muted-foreground" : "bg-foreground")} />
                      <span><Inline text={item} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </figure>
      );
  }
}
