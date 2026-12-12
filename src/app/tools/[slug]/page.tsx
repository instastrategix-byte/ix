import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen, Briefcase, Check } from "lucide-react";
import { getTool, tools } from "@/data/tools";
import { siteConfig } from "@/constants/site";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { CTA } from "@/components/sections/cta";
import { Reveal } from "@/components/shared/reveal";
import { FAQ } from "@/components/shared/faq";
import { ToolRenderer } from "@/components/tools/tool-loader";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const tool = getTool(params.slug);
  if (!tool) return buildMetadata({ title: "Tool not found" });
  return buildMetadata({
    title: tool.metaTitle,
    absoluteTitle: true,
    description: tool.metaDescription,
    path: `/tools/${tool.slug}`,
    keywords: tool.keywords,
  });
}

export default function ToolPage({ params }: Params) {
  const tool = getTool(params.slug);
  if (!tool) notFound();

  const crumbs = [
    { label: "Tools", href: "/tools" },
    { label: tool.name, href: `/tools/${tool.slug}` },
  ];
  const related = tool.related.map(getTool).filter((t): t is NonNullable<typeof t> => !!t);

  // A free, browser-based tool is accurately described as a WebApplication.
  // No ratings or reviews are included because none exist.
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    description: tool.metaDescription,
    url: `${siteConfig.url}/tools/${tool.slug}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (web browser)",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(appSchema)} />

      <PageHero eyebrow={`${tool.category} tool`} title={tool.name} description={tool.description} crumbs={crumbs} />

      <Section className="pb-16 pt-0 md:pb-20" id="tool">
        <ToolRenderer slug={tool.slug} />
      </Section>

      <Section className="bg-muted/30">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-gradient md:text-4xl">How this tool works</h2>
            <p className="mt-4 text-muted-foreground">The method behind the results, and what the tool does not do.</p>
            <ul className="mt-8 space-y-4">
              {tool.method.map((m) => (
                <li key={m} className="flex gap-3 text-sm leading-relaxed">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                    <Check className="h-3 w-3" />
                  </span>
                  {m}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-gradient md:text-4xl">Frequently asked questions</h2>
            <div className="mt-8">
              <FAQ items={tool.faqs} />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Related tools</h2>
          <Link href="/tools" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> All tools
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {related.map((r, i) => (
            <Reveal key={r.slug} delay={i * 0.05}>
              <Link
                href={`/tools/${r.slug}`}
                className="group glass-card flex h-full flex-col p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl icon-tile text-icon">
                  <r.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 flex items-center gap-1.5 font-semibold">
                  {r.name}
                  <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.summary}</p>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <LinkList icon={Briefcase} title="Related services" links={tool.services} />
          <LinkList icon={BookOpen} title="Further reading" links={tool.articles} />
        </div>
      </Section>

      <CTA
        title="Need an expert to act on the results?"
        description="We turn audits and numbers into shipped fixes and profitable campaigns. Tell us what you're working on."
        secondaryLabel="Browse all tools"
        secondaryHref="/tools"
      />
    </>
  );
}

function LinkList({ icon: Icon, title, links }: { icon: typeof Briefcase; title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="rounded-4xl border border-border p-6">
      <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <Icon className="h-4 w-4" /> {title}
      </h2>
      <ul className="mt-4 space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group inline-flex items-center gap-1.5 font-medium transition-colors hover:text-muted-foreground">
              {l.label}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
