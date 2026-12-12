"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { BlogCard } from "@/components/cards/blog-card";
import { Pagination } from "@/components/shared/pagination";
import type { BlogPost } from "@/types";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 12;

/** Searchable, filterable, paginated article index. Receives card data as props. */
export function BlogExplorer({ posts, categories }: { posts: BlogPost[]; categories: string[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: posts.length };
    for (const p of posts) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (category !== "All" && post.category !== category) return false;
      if (!q) return true;
      return [post.title, post.excerpt, post.category, ...(post.keywords ?? [])].some((s) => s.toLowerCase().includes(q));
    });
  }, [posts, category, query]);

  useEffect(() => setPage(1), [category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const changePage = (p: number) => {
    setPage(p);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Section className="pt-4">
      <div ref={topRef} className="scroll-mt-28 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                category === c
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {c}
              <span className={cn("text-xs tabular-nums", category === c ? "text-background/60" : "text-muted-foreground/70")}>{counts[c] ?? 0}</span>
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-80">
          <label htmlFor="blog-search" className="sr-only">Search articles</label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-icon" />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles — e.g. local SEO, INP, GEO"
            className="w-full rounded-full border border-border bg-background/60 py-2.5 pl-11 pr-10 text-sm outline-none transition-colors focus:border-ring"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground">
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        {filtered.length === posts.length ? `${posts.length} articles` : `${filtered.length} of ${posts.length} articles`}
        {totalPages > 1 && ` · page ${page} of ${totalPages}`}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-4xl border border-dashed border-border py-24 text-center text-muted-foreground">
          No articles match your search.{" "}
          <button type="button" className="underline underline-offset-4 hover:text-foreground" onClick={() => { setQuery(""); setCategory("All"); }}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(i, 8) * 0.04 }}
            >
              <BlogCard post={post} />
            </motion.div>
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onChange={changePage} />
    </Section>
  );
}
