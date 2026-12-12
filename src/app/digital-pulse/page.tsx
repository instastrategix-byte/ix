import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Briefcase, Wrench } from "lucide-react";
import { pulseRepository, resolveFrontPage, topicSignals } from "@/lib/pulse/repository";
import { PULSE_CATEGORIES, PULSE_TOPICS } from "@/content/pulse/taxonomy";
import { toCard } from "@/content/pulse/utils";
import { siteConfig } from "@/constants/site";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/reveal";
import { PulseMasthead } from "@/components/pulse/masthead";
import { TopicNav } from "@/components/pulse/topic-nav";
import { StoryCard } from "@/components/pulse/story-card";
import { UpdatesWire } from "@/components/pulse/updates-wire";
import { TopicTracker } from "@/components/pulse/topic-tracker";
import { PulseExplorer } from "@/components/pulse/pulse-explorer";
import { NewsletterSignup } from "@/components/pulse/newsletter-signup";

const TITLE = "Digital Pulse: AI, Search & Marketing Intelligence | Instastrategix";
const DESCRIPTION =
  "Digital Pulse tracks what is changing in AI, agents, Google Search, AI search, marketing, web development and ecommerce, with dated, sourced, editor-verified analysis.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  path: "/digital-pulse",
  keywords: ["digital marketing news", "AI news for business", "Google Search updates", "AI search updates", "SEO industry news", "marketing technology trends"],
});

const RESOURCES = [
  {
    icon: BookOpen,
    title: "Evergreen guides",
    text: "When a change needs a deeper playbook, our guides cover the fundamentals.",
    links: [
      { label: "Generative engine optimisation guide", href: "/blog/generative-engine-optimisation-guide" },
      { label: "Technical SEO audit framework", href: "/blog/technical-seo-audit-framework" },
      { label: "AI automation for business", href: "/blog/ai-automation-for-business" },
      { label: "All guides", href: "/blog" },
    ],
  },
  {
    icon: Wrench,
    title: "Free tools",
    text: "Act on what you read with browser-based tools: no sign-up required.",
    links: [
      { label: "Schema markup generator", href: "/tools/schema-generator" },
      { label: "Robots.txt validator", href: "/tools/robots-txt-validator" },
      { label: "UTM builder", href: "/tools/utm-builder" },
      { label: "All tools", href: "/tools" },
    ],
  },
  {
    icon: Briefcase,
    title: "Work with us",
    text: "Turn the changes into a plan with the Instastrategix team.",
    links: [
      { label: "SEO & AI search", href: "/services/seo" },
      { label: "AI automation", href: "/services/ai-automation" },
      { label: "Website development", href: "/services/website-development" },
      { label: "Talk to us", href: "/contact" },
    ],
  },
];

export default async function DigitalPulsePage() {
  const [articles, updates, curation, mostRead] = await Promise.all([
    pulseRepository.listArticles(),
    pulseRepository.listUpdates(),
    pulseRepository.getCuration(),
    pulseRepository.getMostRead(5),
  ]);

  const cards = articles.map(toCard);
  const cardBySlug = new Map(cards.map((c) => [c.slug, c]));
  const front = resolveFrontPage(articles, curation);
  const lead = front.lead ? cardBySlug.get(front.lead.slug)! : undefined;
  const secondary = front.secondary.map((a) => cardBySlug.get(a.slug)!);
  const picks = front.editorsPicks.map((a) => cardBySlug.get(a.slug)!);
  const popular = mostRead?.map((s) => cardBySlug.get(s)).filter((c): c is NonNullable<typeof c> => !!c) ?? [];
  const signals = topicSignals(articles, updates);
  const lastUpdated = [...articles.map((a) => a.dateModified), ...updates.map((u) => u.verifiedOn)].sort().pop();
  const counts = Object.fromEntries(PULSE_CATEGORIES.map((c) => [c.slug, cards.filter((s) => s.category === c.slug).length]));
  const crumbs = [{ label: "Digital Pulse", href: "/digital-pulse" }];

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Digital Pulse",
    description: DESCRIPTION,
    url: `${siteConfig.url}/digital-pulse`,
    isPartOf: { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articles.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `${siteConfig.url}/digital-pulse/${a.slug}`, name: a.headline })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(collectionSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />

      <PulseMasthead crumbs={crumbs} lastUpdated={lastUpdated} stories={articles.length} updates={updates.length} />
      <TopicNav active="all" counts={counts} />

      <Container>
        {lead ? (
          <section aria-label="Featured intelligence" className="grid gap-12 py-12 md:py-16 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-8">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Featured intelligence</p>
              <StoryCard story={lead} variant="lead" headingLevel="h2" />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:border-l lg:border-border lg:pl-10">
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Also on the desk</p>
              <div className="space-y-8">
                {secondary.map((s) => (
                  <StoryCard key={s.slug} story={s} variant="stack" />
                ))}
              </div>
            </Reveal>
          </section>
        ) : (
          <section className="py-24 text-center">
            <p className="font-display text-2xl font-semibold">The first edition is being prepared.</p>
            <p className="mt-2 text-muted-foreground">Check back soon, or subscribe below to hear when it lands.</p>
          </section>
        )}

        {(updates.length > 0 || signals.length > 0) && (
          <section aria-labelledby="latest-updates" className="grid gap-6 pb-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <UpdatesWire updates={updates} limit={6} />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4">
              <TopicTracker topics={signals} />
            </Reveal>
          </section>
        )}

        {(picks.length > 0 || popular.length > 0) && (
          <section aria-label="Editor's picks" className="border-t border-border py-16 md:py-24">
            <div className={popular.length ? "grid gap-6 lg:grid-cols-2" : ""}>
              {picks.length > 0 && (
                <Reveal className="dark rounded-5xl bg-panel p-8 text-snow md:p-12">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">Chosen by the desk</p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">Editor&apos;s picks</h2>
                  <ol className={popular.length ? "mt-8" : "mt-8 grid gap-x-12 md:grid-cols-2"}>
                    {picks.map((s, i) => (
                      <li key={s.slug} className="border-b border-white/10 py-5 last:border-b-0 md:[&:nth-last-child(2)]:border-b-0">
                        <Link href={`/digital-pulse/${s.slug}`} className="group flex gap-5">
                          <span className="font-display text-4xl font-semibold leading-none tabular-nums text-white/20 transition-colors group-hover:text-white/60" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                          <span className="min-w-0">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">{s.categoryName}</span>
                            <span className="mt-1.5 block text-balance font-display text-lg font-semibold leading-snug group-hover:underline group-hover:decoration-white/30 group-hover:underline-offset-4">{s.headline}</span>
                            <span className="mt-1 block text-xs text-white/50">{s.readingTime} min read</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </Reveal>
              )}
              {/* "Most read" renders only when a real engagement source is connected (see PulseRepository.getMostRead). */}
              {popular.length > 0 && (
                <Reveal delay={0.1} className="rounded-5xl border border-border p-8 md:p-12">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">By reader engagement</p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">Most read</h2>
                  <div className="mt-6">
                    {popular.map((s, i) => (
                      <StoryCard key={s.slug} story={s} variant="row" index={i + 1} />
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
          </section>
        )}

        <section aria-labelledby="explore" className="border-t border-border py-16 md:py-24">
          <PulseExplorer
            stories={cards}
            categories={PULSE_CATEGORIES.filter((c) => counts[c.slug] > 0).map((c) => ({ slug: c.slug, label: c.name }))}
            topics={PULSE_TOPICS}
          />
        </section>

        <Reveal className="pb-16 md:pb-24">
          <NewsletterSignup />
        </Reveal>

        <section aria-labelledby="resources" className="border-t border-border py-16 md:py-24">
          <h2 id="resources" className="font-display text-3xl font-semibold tracking-tight md:text-4xl">Related Instastrategix resources</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {RESOURCES.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.05} className="flex flex-col rounded-4xl border border-border p-6 md:p-8">
                <r.icon className="h-6 w-6" aria-hidden />
                <h3 className="mt-5 font-display text-xl font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm">
                  {r.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="group inline-flex items-center gap-1.5 font-medium hover:text-muted-foreground">
                        {l.label} <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        <section aria-labelledby="pulse-index" className="border-t border-border py-16">
          <h2 id="pulse-index" className="font-display text-2xl font-semibold tracking-tight">Every story, by section</h2>
          <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {PULSE_CATEGORIES.filter((c) => counts[c.slug] > 0).map((c) => (
              <div key={c.slug}>
                <Link href={`/digital-pulse/category/${c.slug}`} className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground">
                  {c.name}
                </Link>
                <ul className="mt-3 space-y-2 text-sm">
                  {cards.filter((s) => s.category === c.slug).map((s) => (
                    <li key={s.slug}>
                      <Link href={`/digital-pulse/${s.slug}`} className="leading-snug hover:underline hover:underline-offset-4">{s.headline}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}
