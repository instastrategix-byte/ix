import { pulseArticles, pulseUpdates } from "@/content/pulse";
import { pulseCuration, type PulseCuration } from "@/content/pulse/curation";
import { PULSE_TOPICS } from "@/content/pulse/taxonomy";
import type { PulseArticle, PulseCategorySlug, PulseUpdate } from "@/content/pulse/types";
import { byRecency } from "@/content/pulse/utils";

/**
 * Data access for Digital Pulse.
 *
 * Pages only talk to this interface. Today it is backed by the typed local
 * content in src/content/pulse; to move to Supabase (or any CMS), implement
 * `PulseRepository` against the database and swap the export at the bottom.
 * Keep the methods async so that swap needs no page changes.
 */
export interface PulseRepository {
  /** Published stories, newest first. */
  listArticles(): Promise<PulseArticle[]>;
  getArticle(slug: string): Promise<PulseArticle | null>;
  /** Verified updates, newest announcement first. */
  listUpdates(): Promise<PulseUpdate[]>;
  getCuration(): Promise<PulseCuration>;
  /**
   * Slugs ordered by real reader engagement, or `null` when no analytics
   * source is connected. The UI hides "Most read" rather than faking it.
   */
  getMostRead(limit: number): Promise<string[] | null>;
}

class LocalPulseRepository implements PulseRepository {
  async listArticles() {
    return [...pulseArticles].sort(byRecency);
  }
  async getArticle(slug: string) {
    return pulseArticles.find((a) => a.slug === slug) ?? null;
  }
  async listUpdates() {
    return [...pulseUpdates].sort((a, b) => b.date.localeCompare(a.date) || a.headline.localeCompare(b.headline));
  }
  async getCuration() {
    return pulseCuration;
  }
  async getMostRead() {
    // No engagement data source is configured for the local content store.
    return null;
  }
}

export const pulseRepository: PulseRepository = new LocalPulseRepository();

/* ----------------------------- Derived views ----------------------------- */

export type TopicSignal = { slug: string; label: string; stories: number; updates: number; latest: string };

/**
 * Topics we are tracking, ranked by how much verified coverage they have.
 * This counts our own stories and updates; it is not a search-volume or
 * social trend metric, and the UI labels it that way.
 */
export function topicSignals(articles: PulseArticle[], updates: PulseUpdate[]): TopicSignal[] {
  return PULSE_TOPICS.map((t) => {
    const s = articles.filter((a) => a.tags.includes(t.slug));
    const u = updates.filter((x) => x.topics.includes(t.slug));
    const latest = [...s.map((a) => a.dateModified), ...u.map((x) => x.date)].sort().pop() ?? "";
    return { slug: t.slug, label: t.label, stories: s.length, updates: u.length, latest };
  })
    .filter((t) => t.stories + t.updates > 0)
    .sort((a, b) => b.stories + b.updates - (a.stories + a.updates) || b.latest.localeCompare(a.latest) || a.label.localeCompare(b.label));
}

/** Resolve curated slugs, dropping unknown ones and filling gaps from the newest stories. */
export function resolveFrontPage(articles: PulseArticle[], curation: PulseCuration) {
  const find = (slug: string | null) => (slug ? articles.find((a) => a.slug === slug) : undefined);
  const used = new Set<string>();
  const take = (a: PulseArticle | undefined) => {
    if (!a || used.has(a.slug)) return undefined;
    used.add(a.slug);
    return a;
  };

  const lead = take(find(curation.lead)) ?? take(articles[0]);
  const secondary = curation.secondary.map((s) => take(find(s))).filter((a): a is PulseArticle => !!a);
  for (const a of articles) {
    if (secondary.length >= 3) break;
    const t = take(a);
    if (t) secondary.push(t);
  }
  const picks = curation.editorsPicks.map(find).filter((a): a is PulseArticle => !!a);
  return { lead, secondary, editorsPicks: picks.length ? picks : articles.filter((a) => !used.has(a.slug)).slice(0, 4) };
}

export function relatedStories(article: PulseArticle, articles: PulseArticle[], limit = 3): PulseArticle[] {
  const explicit = article.relatedPulse.map((s) => articles.find((a) => a.slug === s)).filter((a): a is PulseArticle => !!a);
  const scored = articles
    .filter((a) => a.slug !== article.slug && !article.relatedPulse.includes(a.slug))
    .map((a) => ({ a, score: (a.category === article.category ? 2 : 0) + a.tags.filter((t) => article.tags.includes(t)).length }))
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score || byRecency(x.a, y.a))
    .map((x) => x.a);
  return [...explicit, ...scored].slice(0, limit);
}

export function articlesInCategory(articles: PulseArticle[], category: PulseCategorySlug) {
  return articles.filter((a) => a.category === category);
}
