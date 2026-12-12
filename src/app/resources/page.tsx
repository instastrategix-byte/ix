import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { CTA } from "@/components/sections/cta";
import { Reveal } from "@/components/shared/reveal";
import { resourceGroups } from "@/data/resources";

export const metadata: Metadata = buildMetadata({
  title: "Resources",
  path: "/resources",
  description:
    "Free tools, templates, guides, and downloads to grow your brand — no strings attached.",
});

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Free tools to grow faster"
        description="The same tools, templates, and playbooks we use with clients — free for you to steal."
      />
      <Section className="space-y-16 pt-4">
        {resourceGroups.map((group) => (
          <div key={group.heading}>
            <h2 className="text-2xl font-semibold md:text-3xl">{group.heading}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {group.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.05}>
                  <Link
                    href={item.href}
                    className="group glass-card flex items-start gap-5 p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl icon-tile text-icon">
                      <item.icon className="h-6 w-6" />
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-semibold">{item.title}</h3>
                        <ArrowUpRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </Section>
      <CTA title="Want these implemented for you?" />
    </>
  );
}
