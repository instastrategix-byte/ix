import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/types";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className="group glass-card flex flex-col p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow"
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
          {study.category}
        </span>
        <ArrowUpRight className="h-5 w-5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
      </div>
      <h3 className="mt-6 text-xl font-semibold leading-snug">{study.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {study.summary}
      </p>
      <div className="mt-6 flex flex-wrap gap-6 border-t border-border pt-6">
        {study.results.slice(0, 3).map((r) => (
          <div key={r.label}>
            <p className="font-display text-2xl font-semibold text-gradient">{r.value}</p>
            <p className="text-xs text-muted-foreground">{r.label}</p>
          </div>
        ))}
      </div>
    </Link>
  );
}
