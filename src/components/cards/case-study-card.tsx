import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/types";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className="group glass-card flex h-full flex-col overflow-hidden transition-shadow duration-500 hover:shadow-glow"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
        <Image
          src={study.images.desktop}
          alt={`${study.client} website home page`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            {study.category}
          </span>
          <ArrowUpRight className="h-5 w-5 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden />
        </div>
        <p className="mt-5 text-sm font-medium text-muted-foreground">{study.client}</p>
        <h3 className="mt-1 text-lg font-semibold leading-snug">{study.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{study.summary}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Services">
          {study.services.map((s) => (
            <li key={s} className="rounded-full bg-muted px-2.5 py-1 text-[11px] text-muted-foreground">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
