import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";

export function PortfolioCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/case-studies/${project.slug}`}
      className="group glass-card flex h-full flex-col overflow-hidden p-0 transition-shadow duration-500 hover:shadow-glow"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
        <Image
          src={project.image}
          alt={`${project.title} website home page`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top"
        />
        <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-background opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
