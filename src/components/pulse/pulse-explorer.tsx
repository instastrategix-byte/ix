"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { PulseCard, PulseCategorySlug, PulseFormat } from "@/content/pulse/types";
import { PULSE_FORMATS } from "@/content/pulse/taxonomy";
import { cn } from "@/lib/utils";
import { StoryCard } from "./story-card";

const STEP = 9;

type Option = { slug: string; label: string };

/**
 * Searchable story index with category, topic and format filters and
 * load-more paging. Filters are mirrored to the URL (?q=&category=&topic=&format=)
 * so filtered views can be shared; every story is also linked server-side,
 * so nothing here is required for crawling.
 */
export function PulseExplorer({
  stories,
  categories,
  topics,
  lockedCategory,
  title = "All stories",
}: {
  stories: PulseCard[];
  categories: Option[];
  topics: Option[];
  /** On category pages the category is fixed and its chips are hidden. */
  lockedCategory?: PulseCategorySlug;
  title?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>(lockedCategory ?? "all");
  const [topic, setTopic] = useState<string | null>(null);
  const [format, setFormat] = useState<PulseFormat | null>(null);
  const [shown, setShown] = useState(STEP);
  const [ready, setReady] = useState(false);

  // Restore filters from the URL once on mount.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get("q")) setQuery(p.get("q")!);
    if (!lockedCategory && p.get("category") && categories.some((c) => c.slug === p.get("category"))) setCategory(p.get("category")!);
    if (p.get("topic") && topics.some((t) => t.slug === p.get("topic"))) setTopic(p.get("topic"));
    const f = p.get("format");
    if (f && f in PULSE_FORMATS) setFormat(f as PulseFormat);
    setReady(true);
  }, [categories, topics, lockedCategory]);

  // Mirror filters to the URL without adding history entries.
  useEffect(() => {
    if (!ready) return;
    const p = new URLSearchParams(window.location.search);
    const set = (k: string, v: string | null) => (v ? p.set(k, v) : p.delete(k));
    set("q", query.trim() || null);
    if (!lockedCategory) set("category", category === "all" ? null : category);
    set("topic", topic);
    set("format", format);
    const qs = p.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
  }, [query, category, topic, format, ready, lockedCategory]);

  useEffect(() => setShown(STEP), [query, category, topic, format]);

  const topicLabels = useMemo(() => new Map(topics.map((t) => [t.slug, t.label])), [topics]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stories.filter((s) => {
      if (category !== "all" && s.category !== category) return false;
      if (topic && !s.tags.includes(topic)) return false;
      if (format && s.format !== format) return false;
      if (!q) return true;
      return [s.headline, s.subtitle, s.categoryName, ...s.tags.map((t) => topicLabels.get(t) ?? t)].some((x) => x.toLowerCase().includes(q));
    });
  }, [stories, category, topic, format, query, topicLabels]);

  const usedTopics = useMemo(() => {
    const inScope = stories.filter((s) => category === "all" || s.category === category);
    const counts = new Map<string, number>();
    for (const s of inScope) for (const t of s.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
    return topics.filter((t) => counts.has(t.slug)).map((t) => ({ ...t, count: counts.get(t.slug)! })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  }, [stories, topics, category]);

  const activeFilters = (query.trim() ? 1 : 0) + (!lockedCategory && category !== "all" ? 1 : 0) + (topic ? 1 : 0) + (format ? 1 : 0);
  const clear = () => {
    setQuery("");
    if (!lockedCategory) setCategory("all");
    setTopic(null);
    setFormat(null);
  };

  const visible = filtered.slice(0, shown);

  return (
    <div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="explore" className="scroll-mt-40 font-display text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
          <p className="mt-2 text-sm text-muted-foreground" aria-live="polite">
            {filtered.length === stories.length ? `${stories.length} stories` : `${filtered.length} of ${stories.length} stories`}
          </p>
        </div>
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-icon" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Digital Pulse"
            aria-label="Search Digital Pulse stories"
            className="w-full rounded-full border border-border bg-background/60 py-3 pl-11 pr-10 text-sm outline-none transition-colors focus:border-ring focus:ring-1 focus:ring-ring"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-8 space-y-4">
        {!lockedCategory && (
          <div role="group" aria-label="Filter by section" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {[{ slug: "all", label: "All sections" }, ...categories].map((c) => (
              <Chip key={c.slug} active={category === c.slug} onClick={() => setCategory(c.slug)}>{c.label}</Chip>
            ))}
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden /> Format
          </span>
          {(Object.keys(PULSE_FORMATS) as PulseFormat[]).map((f) => (
            <Chip key={f} small active={format === f} onClick={() => setFormat(format === f ? null : f)}>{PULSE_FORMATS[f]}</Chip>
          ))}
        </div>
        {usedTopics.length > 0 && (
          <div role="group" aria-label="Filter by topic" className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">Topics</span>
            {usedTopics.map((t) => (
              <Chip key={t.slug} small active={topic === t.slug} onClick={() => setTopic(topic === t.slug ? null : t.slug)}>
                #{t.label} <span className="tabular-nums opacity-60">{t.count}</span>
              </Chip>
            ))}
          </div>
        )}
        {activeFilters > 0 && (
          <button type="button" onClick={clear} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
            <X className="h-3.5 w-3.5" /> Clear {activeFilters} filter{activeFilters > 1 ? "s" : ""}
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <>
          <motion.div layout className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((s) => (
                <motion.div key={s.slug} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <StoryCard story={s} variant="tile" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {shown < filtered.length && (
            <div className="mt-12 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => setShown((n) => n + STEP)}
                className="rounded-full border border-foreground px-6 py-3 text-sm font-medium transition-colors hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Load more stories
              </button>
              <p className="text-xs text-muted-foreground">Showing {visible.length} of {filtered.length}</p>
            </div>
          )}
        </>
      ) : (
        <div className="mt-10 flex flex-col items-center rounded-4xl border border-dashed border-border px-6 py-16 text-center">
          <Search className="h-8 w-8 text-icon" aria-hidden />
          <p className="mt-4 font-display text-xl font-semibold">No stories match these filters</p>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">Try a broader search, or clear the filters to see everything on the desk.</p>
          <button type="button" onClick={clear} className="mt-6 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

function Chip({ active, onClick, children, small }: { active: boolean; onClick: () => void; children: React.ReactNode; small?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        small ? "px-3 py-1 text-xs" : "px-4 py-2 text-sm",
        active ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}
