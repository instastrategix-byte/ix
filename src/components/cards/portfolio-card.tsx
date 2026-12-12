import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";

export function PortfolioCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/case-studies/${project.slug}`}
      className="group glass-card flex flex-col overflow-hidden p-0 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-silver-100 to-silver-300 transition-transform duration-700 group-hover:scale-105 dark:from-silver-800 dark:to-silver-950" />
        <div className="absolute inset-0 bg-grid-light bg-[size:28px_28px] opacity-40 dark:bg-grid-dark" />
        <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur">
          {project.category}
        </span>
        <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-background opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-semibold">{project.title}</h3>
          <span className="text-xs text-muted-foreground">{project.year}</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
