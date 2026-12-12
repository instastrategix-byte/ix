import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, CalendarDays, Clock, ExternalLink, RefreshCw, Sparkles, Wrench, Briefcase } from "lucide-react";
import { articles, getArticle } from "@/content/blog";
import { editorialAuthor } from "@/content/blog/authors";
import { readingTime, tableOfContents } from "@/content/blog/utils";
import { blogPosts } from "@/data/blog";
import { services } from "@/data/services";
import { tools } from "@/data/tools";
import { siteConfig } from "@/constants/site";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { BlogCard } from "@/components/cards/blog-card";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { FAQ } from "@/components/shared/faq";
import { CTA } from "@/components/sections/cta";
import { ArticleBody } from "@/components/blog/article-body";
import { ArticleShell } from "@/components/blog/article-shell";
import { ShareButtons } from "@/components/blog/share-buttons";
import { Inline } from "@/components/blog/inline";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const a = getArticle(params.slug);
  if (!a) return buildMetadata({ title: "Article" });
  const base = buildMetadata({
    title: a.metaTitle,
    absoluteTitle: true,
    path: `/blog/${a.slug}`,
    description: a.metaDescription,
    keywords: [a.primaryKeyword, ...a.relatedKeywords],
  });
  return {
    ...base,
    authors: [{ name: editorialAuthor.name, url: `${siteConfig.url}${editorialAuthor.url}` }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: a.datePublished,
      modifiedTime: a.dateModified,
      section: a.category,
      authors: [editorialAuthor.name],
      tags: [a.primaryKeyword, ...a.relatedKeywords.slice(0, 4)],
    },
  };
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export default function BlogPostPage({ params }: Params) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  const url = `${siteConfig.url}/blog/${article.slug}`;
  const minutes = readingTime(article);
  const toc = tableOfContents(article);
  const crumbs = [
    { label: "Blog", href: "/blog" },
    { label: article.title, href: `/blog/${article.slug}` },
  ];

  const explicitRelated = article.related.map((s) => blogPosts.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => !!p);
  const related = explicitRelated
    .concat(blogPosts.filter((p) => p.category === article.category && p.slug !== article.slug && !article.related.includes(p.slug)))
    .slice(0, 3);
  const relatedServices = article.services.map((s) => services.find((x) => x.slug === s)).filter((s): s is NonNullable<typeof s> => !!s);
  const relatedTools = article.tools.map((t) => tools.find((x) => x.slug === t)).filter((t): t is NonNullable<typeof t> => !!t);

  const postingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.metaDescription,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    articleSection: article.category,
    keywords: [article.primaryKeyword, ...article.relatedKeywords].join(", "),
    inLanguage: "en-GB",
    image: siteConfig.ogImage,
    author: { "@type": "Organization", name: editorialAuthor.name, url: `${siteConfig.url}${editorialAuthor.url}` },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    citation: article.sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url, publisher: s.publisher })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(postingSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />

      <article>
        <header className="relative overflow-hidden pb-14 pt-36 md:pb-20 md:pt-44">
          <GradientBackdrop />
          <Container>
            <div className="max-w-4xl">
              <Breadcrumbs items={crumbs} />
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{article.category}</Badge>
                <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{minutes} min read</span>
              </div>
              <h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight text-gradient sm:text-5xl md:text-6xl">
                {article.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">{article.excerpt}</p>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground font-display text-sm font-semibold text-background" aria-hidden>
                    IX
                  </span>
                  <div className="text-sm">
                    <Link href={editorialAuthor.url} className="font-medium hover:underline">{editorialAuthor.name}</Link>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> Published <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time></span>
                      {article.dateModified !== article.datePublished && (
                        <span className="inline-flex items-center gap-1.5"><RefreshCw className="h-3.5 w-3.5" /> Updated <time dateTime={article.dateModified}>{formatDate(article.dateModified)}</time></span>
                      )}
                      <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {minutes} min</span>
                    </div>
                  </div>
                </div>
                <ShareButtons url={url} title={article.title} />
              </div>
            </div>
          </Container>
        </header>

        <Container className="pb-20">
          <ArticleShell
            toc={toc}
            aside={
              <div className="sticky top-28 space-y-8">
                <ShareButtons url={url} title={article.title} vertical />
                {relatedTools.length > 0 && (
                  <div>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Free tools</p>
                    <ul className="space-y-2 text-sm">
                      {relatedTools.slice(0, 3).map((t) => (
                        <li key={t.slug}>
                          <Link href={`/tools/${t.slug}`} className="group flex items-start gap-2 text-muted-foreground hover:text-foreground">
                            <t.icon className="mt-0.5 h-4 w-4 shrink-0" />
                            <span>{t.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            }
          >
            <section aria-labelledby="takeaways" className="mb-12 rounded-4xl border border-border bg-gradient-to-br from-muted/60 to-transparent p-6 md:p-8">
              <h2 id="takeaways" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                <Sparkles className="h-4 w-4" /> Key takeaways
              </h2>
              <ul className="mt-5 space-y-3">
                {article.takeaways.map((t, i) => (
                  <li key={i} className="flex gap-3 leading-relaxed text-foreground">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground text-xs font-semibold tabular-nums text-background">{i + 1}</span>
                    <span><Inline text={t} /></span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="article-prose mb-6">
              {article.intro.map((p, i) => (
                <p key={i} className={i === 0 ? "text-xl leading-relaxed text-foreground md:text-[1.3rem]" : undefined}>
                  <Inline text={p} />
                </p>
              ))}
            </div>

            <ArticleBody blocks={article.body} />

            <section aria-labelledby="faq" className="mt-16">
              <h2 id="faq" className="scroll-mt-28 font-display text-2xl font-semibold tracking-tight md:text-[1.85rem]">Frequently asked questions</h2>
              <div className="mt-6">
                <FAQ items={article.faqs} />
              </div>
            </section>

            <section aria-labelledby="conclusion" className="article-prose mt-16">
              <h2 id="conclusion" className="scroll-mt-28 font-display text-2xl font-semibold tracking-tight text-foreground md:text-[1.85rem]">Conclusion</h2>
              {article.conclusion.map((p, i) => (
                <p key={i}><Inline text={p} /></p>
              ))}
            </section>

            {(relatedServices.length > 0 || relatedTools.length > 0) && (
              <div className="mt-14 grid gap-4 sm:grid-cols-2">
                {relatedServices.length > 0 && (
                  <div className="rounded-4xl border border-border p-6">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"><Briefcase className="h-4 w-4" /> Related services</p>
                    <ul className="mt-4 space-y-2">
                      {relatedServices.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`} className="group inline-flex items-center gap-1.5 font-medium hover:text-muted-foreground">
                            {s.title} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {relatedTools.length > 0 && (
                  <div className="rounded-4xl border border-border p-6">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"><Wrench className="h-4 w-4" /> Try the free tools</p>
                    <ul className="mt-4 space-y-2">
                      {relatedTools.map((t) => (
                        <li key={t.slug}>
                          <Link href={`/tools/${t.slug}`} className="group inline-flex items-center gap-1.5 font-medium hover:text-muted-foreground">
                            {t.name} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            <section aria-labelledby="sources" className="mt-14 border-t border-border pt-8">
              <h2 id="sources" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                <BookOpen className="h-4 w-4" /> Sources and further reading
              </h2>
              <ol className="mt-5 space-y-3 text-sm">
                {article.sources.map((s, i) => (
                  <li key={s.url} className="flex gap-3">
                    <span className="w-5 shrink-0 tabular-nums text-muted-foreground">{i + 1}.</span>
                    <span>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-medium underline decoration-foreground/20 underline-offset-4 hover:decoration-foreground">
                        {s.title}
                        <ExternalLink className="ml-1 inline h-3 w-3 align-baseline" aria-hidden />
                      </a>
                      <span className="text-muted-foreground"> — {s.publisher}{s.date ? `, ${s.date}` : ""}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            <div className="mt-12 flex flex-col gap-6 rounded-4xl border border-border bg-muted/30 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-foreground font-display text-sm font-semibold text-background" aria-hidden>IX</span>
                <div>
                  <p className="font-semibold">{editorialAuthor.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{editorialAuthor.bio}</p>
                </div>
              </div>
              <ShareButtons url={url} title={article.title} className="shrink-0" />
            </div>

            <Link href="/blog" className="mt-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
              <ArrowLeft className="h-4 w-4" /> All articles
            </Link>
          </ArticleShell>
        </Container>
      </article>

      <Section className="bg-muted/30">
        <h2 className="text-2xl font-semibold md:text-3xl">Related reading</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </Section>

      <CTA />
    </>
  );
}
