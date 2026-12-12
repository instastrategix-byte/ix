import type { Article, ArticleBlock } from "./types";

/** Strip the inline markdown subset to plain text. */
export function plainText(s: string): string {
  return s
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}

export function countWords(text: string): number {
  return (text.match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu) ?? []).length;
}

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

/** All reader-visible article text (intro, body, FAQs, conclusion) as plain text. */
export function articleText(a: Article): string {
  return plainText(
    [...a.intro, ...a.body.map(blockText), ...a.faqs.flatMap((f) => [f.question, f.answer]), ...a.conclusion].join("\n")
  );
}

export function readingTime(a: Article): number {
  return Math.max(1, Math.round(countWords(articleText(a)) / 230));
}

/** Stable, URL-safe heading anchor. */
export function headingId(text: string): string {
  return plainText(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

export function tableOfContents(a: Article): { id: string; text: string }[] {
  return a.body
    .filter((b): b is Extract<ArticleBlock, { type: "h2" }> => b.type === "h2")
    .map((b) => ({ id: headingId(b.text), text: plainText(b.text) }))
    .concat(a.faqs.length ? [{ id: "faq", text: "Frequently asked questions" }] : [])
    .concat([{ id: "conclusion", text: "Conclusion" }]);
}
