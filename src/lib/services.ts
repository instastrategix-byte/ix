import { articles } from "@/content/blog";
import type { Article } from "@/content/blog/types";
import { pulseArticles } from "@/content/pulse";
import type { PulseArticle } from "@/content/pulse/types";
import { byRecency } from "@/content/pulse/utils";
import { tools, type Tool } from "@/data/tools";
import { services } from "@/data/services";
import type { Service } from "@/types";
import type { ServiceDetail } from "@/content/services/types";

/**
 * Blog guides for a service: the hand-picked ones first, then any other guide
 * that lists this service, up to `limit`.
 */
export function guidesForService(detail: ServiceDetail, limit = 6): Article[] {
  const bySlug = new Map(articles.map((a) => [a.slug, a]));
  const picked = detail.guides.map((g) => bySlug.get(g)).filter((a): a is Article => !!a);
  const seen = new Set(picked.map((a) => a.slug));
  const tagged = articles.filter((a) => !seen.has(a.slug) && a.services.includes(detail.slug));
  return [...picked, ...tagged].slice(0, limit);
}

/** Newest Digital Pulse stories that point readers at this service. */
export function pulseForService(slug: string, limit = 3): PulseArticle[] {
  return pulseArticles.filter((a) => a.services.includes(slug)).sort(byRecency).slice(0, limit);
}

export function toolsForService(detail: ServiceDetail): Tool[] {
  return detail.tools.map((t) => tools.find((x) => x.slug === t)).filter((t): t is Tool => !!t);
}

export function relatedServiceCards(detail: ServiceDetail): Service[] {
  return detail.relatedServices
    .map((r) => services.find((s) => s.slug === r))
    .filter((s): s is Service => !!s);
}
