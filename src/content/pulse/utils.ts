import { countWords, headingId, plainText } from "@/content/blog/utils";
import type { ArticleBlock, PulseArticle, PulseCard } from "./types";
import { categoryBySlug } from "./taxonomy";

function blockText(b: ArticleBlock): string {
  switch (b.type) {
    case "p": case "h2": case "h3": return b.text;
    case "ul": case "ol": return b.items.join("\n");
    case "callout": return `${b.title ?? ""}\n${b.text}`;
    case "answer": return `${b.question}\n${b.text}`;
    case "quote": return b.text;
    case "table": return [b.caption ?? "", b.head.join(" "), ...b.rows.map((r) => r.join(" "))].join("\n");
    case "steps": return [b.title ?? "", ...b.items.map((i) => `${i.title} ${i.text}`)].join("\n");
    case "flow": return [b.title ?? "", ...b.items].join(" ");
    case "compare": return [b.title ?? "", b.left.label, ...b.left.items, b.right.label, ...b.right.items].join("\n");
  }
}

export function pulseText(a: PulseArticle): string {
  return plainText([...a.intro, ...a.body.map(blockText), ...(a.faqs ?? []).flatMap((f) => [f.question, f.answer])].join("\n"));
}

export function pulseReadingTime(a: PulseArticle): number {
  return Math.max(1, Math.round(countWords(pulseText(a)) / 230));
}

export function pulseToc(a: PulseArticle): { id: string; text: string }[] {
  return a.body
    .filter((b): b is Extract<ArticleBlock, { type: "h2" }> => b.type === "h2")
    .map((b) => ({ id: headingId(b.text), text: plainText(b.text) }))
    .concat(a.faqs?.length ? [{ id: "faq", text: "Reader questions" }] : [])
    .concat([{ id: "sources", text: "Sources" }]);
}

export function toCard(a: PulseArticle): PulseCard {
  return {
    slug: a.slug,
    headline: a.headline,
    subtitle: a.subtitle,
    category: a.category,
    categoryName: categoryBySlug.get(a.category)?.name ?? a.category,
    tags: a.tags,
    format: a.format,
    datePublished: a.datePublished,
    dateModified: a.dateModified,
    readingTime: pulseReadingTime(a),
    verification: a.verification.status,
  };
}

export function formatPulseDate(date: string, style: "long" | "short" = "long") {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: style === "long" ? "long" : "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Newest first; ties broken by headline so ordering is stable between builds. */
export function byRecency<T extends { dateModified?: string; datePublished?: string; date?: string; headline: string }>(a: T, b: T) {
  const da = a.dateModified ?? a.datePublished ?? a.date ?? "";
  const db = b.dateModified ?? b.datePublished ?? b.date ?? "";
  return db.localeCompare(da) || a.headline.localeCompare(b.headline);
}
