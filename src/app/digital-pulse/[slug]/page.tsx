import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Activity, ArrowLeft, ArrowUpRight, BookOpen, Briefcase, CalendarDays, Clock, Hash, RefreshCw, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { pulseRepository, relatedStories } from "@/lib/pulse/repository";
import { pulseArticles } from "@/content/pulse";
import { PULSE_FORMATS, authorById, categoryBySlug, topicBySlug } from "@/content/pulse/taxonomy";
import { formatPulseDate, pulseReadingTime, pulseToc, toCard } from "@/content/pulse/utils";
import { blogPosts } from "@/data/blog";
import { services } from "@/data/services";
import { tools } from "@/data/tools";
import { siteConfig } from "@/constants/site";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { FAQ } from "@/components/shared/faq";
import { ArticleBody } from "@/components/blog/article-body";
import { ArticleShell } from "@/components/blog/article-shell";
import { ShareButtons } from "@/components/blog/share-buttons";
import { Inline } from "@/components/blog/inline";
import { PulseCover } from "@/components/pulse/pulse-cover";
import { Kicker, VerificationBadge } from "@/components/pulse/pulse-meta";
import { StoryCard } from "@/components/pulse/story-card";
import { NewsletterSignup } from "@/components/pulse/newsletter-signup";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return pulseArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const a = await pulseRepository.getArticle(params.slug);
  if (!a) return buildMetadata({ title: "Story not found" });
  const author = authorById.get(a.author)!;
  const base = buildMetadata({
    title: a.metaTitle,
    absoluteTitle: true,
    path: `/digital-pulse/${a.slug}`,
    description: a.metaDescription,
    keywords: a.tags.map((t) => topicBySlug.get(t)?.label ?? t),
  });
  return {
    ...base,
    authors: [{ name: author.name, url: `${siteConfig.url}${author.url}` }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: a.datePublished,
      modifiedTime: a.dateModified,
      section: categoryBySlug.get(a.category)?.name,
      authors: [author.name],
      tags: a.tags.map((t) => topicBySlug.get(t)?.label ?? t),
      images: [{ url: `${siteConfig.url}/digital-pulse/${a.slug}/opengraph-image`, width: 1200, height: 630, alt: a.headline }],
    },
    twitter: { ...base.twitter, images: [`${siteConfig.url}/digital-pulse/${a.slug}/opengraph-image`] },
  };
}

export default async function PulseStoryPage({ params }: Params) {
  const article = await pulseRepository.getArticle(params.slug);
  if (!article) notFound();
  const all = await pulseRepository.listArticles();

  const category = categoryBySlug.get(article.category)!;
  const author = authorById.get(article.author)!;
  const url = `${siteConfig.url}/digital-pulse/${article.slug}`;
  const minutes = pulseReadingTime(article);
  const toc = pulseToc(article);
  const crumbs = [
    { label: "Digital Pulse", href: "/digital-pulse" },
    { label: category.name, href: `/digital-pulse/category/${category.slug}` },
    { label: article.headline, href: `/digital-pulse/${article.slug}` },
  ];

  const related = relatedStories(article, all, 3).map(toCard);
  const guides = article.relatedBlog.map((s) => blogPosts.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => !!p);
  const relatedServices = article.services.map((s) => services.find((x) => x.slug === s)).filter((s): s is NonNullable<typeof s> => !!s);
  const relatedTools = article.tools.map((t) => tools.find((x) => x.slug === t)).filter((t): t is NonNullable<typeof t> => !!t);
  const isNews = article.format === "briefing";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": isNews ? "NewsArticle" : article.format === "analysis" ? "AnalysisNewsArticle" : "Article",
    headline: article.headline,
    alternativeHeadline: article.subtitle,
    description: article.metaDescription,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: [`${url}/opengraph-image`],
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    articleSection: category.name,
    keywords: article.tags.map((t) => topicBySlug.get(t)?.label ?? t).join(", "),
    inLanguage: "en-GB",
    isAccessibleForFree: true,
    author: { "@type": "Organization", name: author.name, url: `${siteConfig.url}${author.url}` },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    isPartOf: { "@type": "CollectionPage", name: "Digital Pulse", url: `${siteConfig.url}/digital-pulse` },
    citation: article.sources.map((s) => ({ "@type": "CreativeWork", name: s.title, publisher: s.publisher })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />

      <article>
        <header className="pb-10 pt-32 md:pt-40">
          <Container>
            <Breadcrumbs items={crumbs} />
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-9">
                <div className="flex flex-wrap items-center gap-3">
                  <Link href={`/digital-pulse/category/${category.slug}`} className="rounded-full bg-foreground px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-background">
                    {category.name}
                  </Link>
                  <Kicker>{PULSE_FORMATS[article.format]}</Kicker>
                  <VerificationBadge status={article.verification.status} />
                </div>
                <h1 className="mt-5 max-w-4xl text-balance font-display text-[1.875rem] font-semibold leading-[1.14] tracking-tight sm:text-[2.25rem] md:text-[2.625rem] lg:text-[3rem]">
                  {article.headline}
                </h1>
                <p className="mt-5 max-w-3xl text-balance text-base leading-relaxed text-muted-foreground md:text-lg">{article.subtitle}</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-y border-border py-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground font-display text-sm font-semibold text-background" aria-hidden>IX</span>
                <div className="text-sm">
                  <p>
                    By <Link href={author.url} className="font-medium hover:underline">{author.name}</Link>
                    <span className="text-muted-foreground"> · {author.role}</span>
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" aria-hidden /> Published <time dateTime={article.datePublished}>{formatPulseDate(article.datePublished)}</time></span>
                    {article.dateModified !== article.datePublished && (
                      <span className="inline-flex items-center gap-1.5"><RefreshCw className="h-3.5 w-3.5" aria-hidden /> Updated <time dateTime={article.dateModified}>{formatPulseDate(article.dateModified)}</time></span>
                    )}
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" aria-hidden /> {minutes} min read</span>
                  </div>
                </div>
              </div>
              <ShareButtons url={url} title={article.headline} />
            </div>
          </Container>
        </header>

        <Container>
          <figure>
            <PulseCover slug={article.slug} category={article.category} priority className="aspect-[16/9] rounded-4xl md:aspect-[21/9]" />
            <figcaption className="mt-3 text-xs text-muted-foreground">Cover: generative artwork for the {category.name} desk.</figcaption>
          </figure>
        </Container>

        <Container className="pb-20 pt-12 md:pt-16">
          <ArticleShell
            toc={toc}
            aside={
              <div className="sticky top-28 space-y-8">
                <ShareButtons url={url} title={article.headline} vertical />
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Topics</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {article.tags.map((t) => (
                      <li key={t}>
                        <Link href={`/digital-pulse?topic=${t}#explore`} className="inline-flex rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground">
                          #{topicBySlug.get(t)?.label ?? t}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            }
          >
            <section aria-labelledby="takeaways" className="mb-10 rounded-4xl border border-border bg-gradient-to-br from-muted/60 to-transparent p-6 md:p-8">
              <h2 id="takeaways" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                <Sparkles className="h-4 w-4" aria-hidden /> Key takeaways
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

            <aside aria-label="Editorial verification" className={`mb-10 flex gap-3 rounded-3xl border p-5 text-sm ${article.verification.status === "developing" ? "border-dashed border-foreground/30" : "border-border"}`}>
              {article.verification.status === "developing" ? <Activity className="mt-0.5 h-5 w-5 shrink-0" aria-hidden /> : <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />}
              <div className="leading-relaxed">
                <p className="font-semibold">
                  {article.verification.status === "developing" ? "Developing story" : "Verified story"} · facts checked{" "}
                  <time dateTime={article.verification.checkedOn}>{formatPulseDate(article.verification.checkedOn)}</time>
                </p>
                <p className="mt-1 text-muted-foreground">
                  {article.verification.note ??
                    `Every factual claim was checked against the ${article.sources.length} sources listed below, including ${article.sources.filter((s) => s.kind === "primary").length} primary source${article.sources.filter((s) => s.kind === "primary").length === 1 ? "" : "s"} from the organisations involved.`}
                </p>
              </div>
            </aside>

            <div className="article-prose mb-6">
              {article.intro.map((p, i) => (
                <p key={i} className={i === 0 ? "text-xl leading-relaxed text-foreground md:text-[1.3rem]" : undefined}>
                  <Inline text={p} />
                </p>
              ))}
            </div>

            <ArticleBody blocks={article.body} />

            <section aria-labelledby="sources" className="mt-14 border-t border-border pt-8">
              <h2 id="sources" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                <BookOpen className="h-4 w-4" aria-hidden /> Sources
              </h2>
              <ol className="mt-5 space-y-3 text-sm">
                {article.sources.map((s, i) => (
                  <li key={`${s.url}-${i}`} className="flex gap-3">
                    <span className="w-5 shrink-0 tabular-nums text-muted-foreground">{i + 1}.</span>
                    <span>
                      <cite className="font-medium not-italic text-foreground">{s.title}</cite>
                      <span className="text-muted-foreground"> — {s.publisher}{s.date ? `, ${s.date}` : ""}{s.kind === "primary" ? " (primary source)" : ""}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            {article.faqs && article.faqs.length > 0 && (
              <section aria-labelledby="faq" className="mt-16">
                <h2 id="faq" className="scroll-mt-28 font-display text-2xl font-semibold tracking-tight md:text-[1.85rem]">Reader questions</h2>
                <div className="mt-6">
                  <FAQ items={article.faqs} />
                </div>
              </section>
            )}

            <div className="mt-12 flex flex-wrap gap-2" aria-label="Story topics">
              {article.tags.map((t) => (
                <Link key={t} href={`/digital-pulse?topic=${t}#explore`} className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground">
                  <Hash className="h-3 w-3" aria-hidden /> {topicBySlug.get(t)?.label ?? t}
                </Link>
              ))}
            </div>

            {(guides.length > 0 || relatedServices.length > 0 || relatedTools.length > 0) && (
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {guides.length > 0 && (
                  <div className="rounded-4xl border border-border p-6 sm:col-span-2">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"><BookOpen className="h-4 w-4" aria-hidden /> Go deeper: guides</p>
                    <ul className="mt-4 space-y-2">
                      {guides.map((g) => (
                        <li key={g.slug}>
                          <Link href={`/blog/${g.slug}`} className="group inline-flex items-center gap-1.5 font-medium hover:text-muted-foreground">
                            {g.title} <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {relatedServices.length > 0 && (
                  <div className="rounded-4xl border border-border p-6">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"><Briefcase className="h-4 w-4" aria-hidden /> Related services</p>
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
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"><Wrench className="h-4 w-4" aria-hidden /> Free tools</p>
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

            <NewsletterSignup variant="inline" className="mt-12" />

            <div className="mt-12 flex flex-col gap-6 rounded-4xl border border-border bg-muted/30 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-foreground font-display text-sm font-semibold text-background" aria-hidden>IX</span>
                <div>
                  <p className="font-semibold">{author.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{author.bio}</p>
                </div>
              </div>
              <ShareButtons url={url} title={article.headline} className="shrink-0" />
            </div>

            <Link href="/digital-pulse" className="mt-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Digital Pulse front page
            </Link>
          </ArticleShell>
        </Container>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related" className="border-t border-border py-16 md:py-24">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="related" className="font-display text-3xl font-semibold tracking-tight">Related intelligence</h2>
              <Link href={`/digital-pulse/category/${category.slug}`} className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline">
                More from {category.name} <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
              {related.map((s) => (
                <StoryCard key={s.slug} story={s} variant="tile" />
              ))}
            </div>
          </Container>
        </section>
      )}

    </>
  );
}
