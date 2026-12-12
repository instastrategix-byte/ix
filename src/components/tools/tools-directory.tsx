"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { tools, toolCategories, type Tool, type ToolCategory } from "@/data/tools";
import { cn } from "@/lib/utils";

type Filter = "All" | ToolCategory;

export function ToolsDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Filter>("All");

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: tools.length };
    for (const t of tools) c[t.category] = (c[t.category] ?? 0) + 1;
    return c;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((t) => {
      if (category !== "All" && t.category !== category) return false;
      if (!q) return true;
      return [t.name, t.summary, t.category, ...t.keywords].some((s) => s.toLowerCase().includes(q));
    });
  }, [query, category]);

  const filtered = query.trim() !== "" || category !== "All";

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <label htmlFor="tool-search" className="sr-only">
            Search tools
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-icon" />
          <input
            id="tool-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools — e.g. sitemap, ROAS, schema"
            className="h-12 w-full rounded-full border border-border bg-background/60 pl-11 pr-11 text-sm backdrop-blur placeholder:text-muted-foreground/70 focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/25"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {(["All", ...toolCategories] as Filter[]).map((c) => {
            const active = category === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c)}
                className={cn(
                  "relative inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active ? "border-foreground text-background" : "border-border text-muted-foreground hover:text-foreground"
                )}
              >
                {active && (
                  <motion.span layoutId="tool-cat" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{c}</span>
                <span className={cn("relative text-xs tabular-nums", active ? "text-background/60" : "text-muted-foreground/70")}>{counts[c] ?? 0}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        {filtered ? `Showing ${results.length} of ${tools.length} tools` : `${tools.length} free tools · no sign-up · runs in your browser`}
      </p>

      {results.length === 0 ? (
        <div className="glass-card mt-6 flex flex-col items-center px-6 py-16 text-center">
          <Search className="h-6 w-6 text-icon" />
          <p className="mt-4 font-medium">No tools match “{query}”</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-4 rounded-full border border-border px-4 py-2 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <motion.ul layout className="mt-6 grid grid-flow-row-dense auto-rows-[minmax(220px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {results.map((tool, i) => (
              <motion.li
                key={tool.slug}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, delay: Math.min(i, 8) * 0.03, ease: [0.22, 1, 0.36, 1] } }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
                className={cn(!filtered && tool.size === "lg" && "sm:col-span-2")}
              >
                <ToolCard tool={tool} large={!filtered && tool.size === "lg"} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}

/** Interactive card with a cursor-following spotlight. */
function ToolCard({ tool, large }: { tool: Tool; large: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const Icon = tool.icon;
  return (
    <Link
      ref={ref}
      href={`/tools/${tool.slug}`}
      onMouseMove={onMove}
      className="group glass-card relative flex h-full flex-col overflow-hidden p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-7"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), hsl(var(--foreground) / 0.07), transparent 70%)" }}
      />
      {large && (
        <Icon aria-hidden className="pointer-events-none absolute -bottom-8 -right-6 h-44 w-44 rotate-[-8deg] text-foreground/[0.04] transition-transform duration-700 group-hover:rotate-0 group-hover:scale-105" strokeWidth={1} />
      )}
      <div className="relative flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl icon-tile text-icon transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3">
          <Icon className="h-6 w-6" />
        </span>
        <span className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground">{tool.category}</span>
      </div>
      <div className="relative mt-auto pt-8">
        <h3 className={cn("font-display font-semibold tracking-tight", large ? "text-2xl" : "text-lg")}>{tool.name}</h3>
        <p className={cn("mt-2 leading-relaxed text-muted-foreground", large ? "max-w-md text-[15px]" : "text-sm")}>{tool.summary}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
          Open tool
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
