"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

function label(segment: string) {
  return segment
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export type Crumb = { label: string; href: string };

/**
 * Breadcrumb trail. Derived from the current path by default; pass `items`
 * (excluding Home) to supply explicit labels.
 */
export function Breadcrumbs({ items }: { items?: Crumb[] } = {}) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const crumbs =
    items ??
    segments.map((segment, i) => ({
      label: label(segment),
      href: "/" + segments.slice(0, i + 1).join("/"),
    }));
  if (crumbs.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        <li>
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
        </li>
        {crumbs.map((crumb, i) => (
          <li key={crumb.href} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5" />
            {i === crumbs.length - 1 ? (
              <span className="text-foreground">{crumb.label}</span>
            ) : (
              <Link href={crumb.href} className="transition-colors hover:text-foreground">
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
