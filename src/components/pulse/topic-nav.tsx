import Link from "next/link";
import { PULSE_CATEGORIES } from "@/content/pulse/taxonomy";
import type { PulseCategorySlug } from "@/content/pulse/types";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

/** Horizontal, scrollable section navigation for Digital Pulse. */
export function TopicNav({ active, counts }: { active?: PulseCategorySlug | "all"; counts?: Partial<Record<PulseCategorySlug, number>> }) {
  const items = [{ slug: "all" as const, short: "Front page", href: "/digital-pulse" }].concat(
    PULSE_CATEGORIES.map((c) => ({ slug: c.slug as never, short: c.name, href: `/digital-pulse/category/${c.slug}` }))
  );
  return (
    <nav aria-label="Digital Pulse sections" className="sticky top-[5.25rem] z-30 border-y border-border bg-background/80 backdrop-blur-xl">
      <Container>
        <div className="relative">
          <ul className="-mx-1 flex snap-x gap-1 overflow-x-auto py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {items.map((item) => {
              const isActive = (active ?? "all") === item.slug;
              const count = item.slug === "all" ? undefined : counts?.[item.slug as PulseCategorySlug];
              return (
                <li key={item.slug} className="snap-start">
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition-colors",
                      isActive ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {item.short}
                    {count !== undefined && <span className={cn("text-[11px] tabular-nums", isActive ? "text-background/60" : "text-muted-foreground/70")}>{count}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-background to-transparent" />
        </div>
      </Container>
    </nav>
  );
}
