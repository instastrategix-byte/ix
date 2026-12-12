import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { pulseRepository, topicSignals } from "@/lib/pulse/repository";
import { PULSE_CATEGORIES, PULSE_TOPICS, categoryBySlug } from "@/content/pulse/taxonomy";
import type { PulseCategorySlug } from "@/content/pulse/types";
import { toCard } from "@/content/pulse/utils";
import { siteConfig } from "@/constants/site";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Reveal } from "@/components/shared/reveal";
import { TopicNav } from "@/components/pulse/topic-nav";
import { StoryCard } from "@/components/pulse/story-card";
import { UpdatesWire } from "@/components/pulse/updates-wire";
import { TopicTracker } from "@/components/pulse/topic-tracker";
import { PulseExplorer } from "@/components/pulse/pulse-explorer";
import { NewsletterSignup } from "@/components/pulse/newsletter-signup";
import { PulseTrace } from "@/components/pulse/masthead";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return PULSE_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const c = categoryBySlug.get(params.slug as PulseCategorySlug);
  if (!c) return buildMetadata({ title: "Section not found" });
  return buildMetadata({
    title: `${c.name} News & Analysis | Digital Pulse`,
    absoluteTitle: true,
    description: `${c.description} Dated, sourced and editor-verified coverage from Digital Pulse by Instastrategix.`.slice(0, 165),
    path: `/digital-pulse/category/${c.slug}`,
  });
}

export default async function PulseCategoryPage({ params }: Params) {
  const category = categoryBySlug.get(params.slug as PulseCategorySlug);
  if (!category) notFound();

  const [articles, updates] = await Promise.all([pulseRepository.listArticles(), pulseRepository.listUpdates()]);
  const inCat = articles.filter((a) => a.category === category.slug);
  const catUpdates = updates.filter((u) => u.category === category.slug);
  const cards = inCat.map(toCard);
  const counts = Object.fromEntries(PULSE_CATEGORIES.map((c) => [c.slug, articles.filter((a) => a.category === c.slug).length]));
  const signals = topicSignals(inCat, catUpdates);
  const url = `${siteConfig.url}/digital-pulse/category/${category.slug}`;
  const crumbs = [
    { label: "Digital Pulse", href: "/digital-pulse" },
    { label: category.name, href: `/digital-pulse/category/${category.slug}` },
  ];
  const [lead, ...rest] = cards;

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name} | Digital Pulse`,
    description: category.description,
    url,
    isPartOf: { "@type": "CollectionPage", name: "Digital Pulse", url: `${siteConfig.url}/digital-pulse` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: inCat.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `${siteConfig.url}/digital-pulse/${a.slug}`, name: a.headline })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />

      <header className="relative overflow-hidden pb-12 pt-32 md:pb-16 md:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-light bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)] dark:bg-grid-dark" />
        <Container className="relative">
          <Breadcrumbs items={crumbs} />
          <div className="flex items-center gap-3 border-y border-foreground/80 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            <Link href="/digital-pulse" className="hover:text-foreground">Digital Pulse</Link>
            <PulseTrace className="h-4 w-24 text-foreground/60" />
            <span>{cards.length} {cards.length === 1 ? "story" : "stories"}</span>
          </div>
          <h1 className="mt-8 text-balance font-display text-5xl font-semibold leading-[0.95] tracking-tight text-gradient md:text-7xl lg:text-8xl">{category.name}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{category.description}</p>
        </Container>
      </header>

      <TopicNav active={category.slug} counts={counts} />

      <Container>
        {lead ? (
          <section aria-label={`Latest in ${category.name}`} className="grid gap-12 py-12 md:py-16 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-8">
              <StoryCard story={lead} variant="lead" headingLevel="h2" />
            </Reveal>
            <Reveal delay={0.1} className="space-y-8 lg:col-span-4 lg:border-l lg:border-border lg:pl-10">
              {rest.slice(0, 3).map((s) => (
                <StoryCard key={s.slug} story={s} variant="text" />
              ))}
              {signals.length > 0 && <TopicTracker topics={signals} basePath={`/digital-pulse/category/${category.slug}`} />}
            </Reveal>
          </section>
        ) : (
          <section className="py-20">
            <div className="flex flex-col items-center rounded-4xl border border-dashed border-border px-6 py-16 text-center">
              <p className="font-display text-2xl font-semibold">No stories in this section yet</p>
              <p className="mt-2 max-w-md text-muted-foreground">Our editors only publish verified, sourced stories. Browse the front page while this desk is prepared.</p>
              <Link href="/digital-pulse" className="mt-6 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background">Go to the front page</Link>
            </div>
          </section>
        )}

        {catUpdates.length > 0 && (
          <Reveal className="pb-16">
            <UpdatesWire updates={catUpdates} />
          </Reveal>
        )}

        {cards.length > 0 && (
          <section aria-labelledby="explore" className="border-t border-border py-16 md:py-24">
            <PulseExplorer stories={cards} categories={[]} topics={PULSE_TOPICS} lockedCategory={category.slug} title={`All ${category.name} stories`} />
          </section>
        )}

        {cards.length > 0 && (
          <nav aria-label={`${category.name} archive`} className="border-t border-border py-12">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Section archive</h2>
            <ul className="mt-4 grid gap-x-10 gap-y-2 text-sm md:grid-cols-2">
              {cards.map((s) => (
                <li key={s.slug}>
                  <Link href={`/digital-pulse/${s.slug}`} className="hover:underline hover:underline-offset-4">{s.headline}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <Reveal className="pb-16 md:pb-24">
          <NewsletterSignup />
        </Reveal>
      </Container>
    </>
  );
}
