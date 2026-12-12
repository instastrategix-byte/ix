import Link from "next/link";
import { Search, Sparkles, Bot, Code2, TrendingUp, FileText, type LucideIcon } from "lucide-react";
import type { BlogPost } from "@/types";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  SEO: Search,
  "AI Search": Sparkles,
  "AI & Automation": Bot,
  "Web Development": Code2,
  "Growth Marketing": TrendingUp,
};

function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function BlogCard({ post }: { post: BlogPost }) {
  const Icon = CATEGORY_ICONS[post.category] ?? FileText;
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group glass-card flex h-full flex-col overflow-hidden p-0 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-silver-100 to-silver-300 transition-transform duration-700 group-hover:scale-105 dark:from-silver-800 dark:to-silver-950" />
        <div className="absolute inset-0 bg-grid-light bg-[size:24px_24px] opacity-40 dark:bg-grid-dark" />
        <Icon aria-hidden strokeWidth={1} className="absolute -bottom-6 -right-4 h-36 w-36 text-foreground/[0.07] transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110" />
        <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-2xl icon-tile text-icon shadow-soft">
          <Icon aria-hidden className="h-5 w-5" />
        </span>
        <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold leading-snug">{post.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <div className="mt-5 flex items-center gap-3 text-xs text-muted-foreground">
          <span>{post.author}</span>
          <span aria-hidden>·</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden>·</span>
          <span>{post.readingTime} read</span>
        </div>
      </div>
    </Link>
  );
}
