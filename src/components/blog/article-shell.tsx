"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, List } from "lucide-react";
import { cn } from "@/lib/utils";
import { ReadingProgress } from "./reading-progress";

type TocItem = { id: string; text: string };

/**
 * Client wrapper for the article column: reading progress bar, sticky table
 * of contents with scroll-spy on desktop, and a collapsible one on mobile.
 */
export function ArticleShell({ toc, aside, children }: { toc: TocItem[]; aside?: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(toc[0]?.id ?? null);

  useEffect(() => {
    const els = toc.map((t) => document.getElementById(t.id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -65% 0px", threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [toc]);

  return (
    <div ref={ref} className="relative">
      <ReadingProgress target={ref} />
      <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_200px] xl:gap-14">
        <aside className="hidden lg:block">
          <nav aria-label="Table of contents" className="sticky top-28">
            <TocList toc={toc} active={active} />
          </nav>
        </aside>
        <div className="min-w-0 max-w-[720px]">
          <MobileToc toc={toc} />
          {children}
        </div>
        {aside && <div className="hidden xl:block">{aside}</div>}
      </div>
    </div>
  );
}

function TocList({ toc, active, onNavigate }: { toc: TocItem[]; active: string | null; onNavigate?: () => void }) {
  return (
    <>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">On this page</p>
      <ol className="space-y-1 border-l border-border">
        {toc.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={onNavigate}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l py-1.5 pl-4 text-sm leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive ? "border-foreground font-medium text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ol>
    </>
  );
}

function MobileToc({ toc }: { toc: TocItem[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mb-10 rounded-3xl border border-border lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-toc"
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-sm font-medium"
      >
        <span className="flex items-center gap-2"><List className="h-4 w-4" /> Contents · {toc.length} sections</span>
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <nav id="mobile-toc" aria-label="Table of contents" className="px-5 pb-5">
          <TocList toc={toc} active={null} onNavigate={() => setOpen(false)} />
        </nav>
      )}
    </div>
  );
}
