import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/site";
import { services } from "@/data/services";
import { caseStudies } from "@/data/case-studies";
import { industries } from "@/data/industries";
import { locations } from "@/content/locations";
import { articles } from "@/content/blog";
import { tools } from "@/data/tools";
import { legalDocs } from "@/data/legal";
import { pulseArticles } from "@/content/pulse";
import { PULSE_CATEGORIES } from "@/content/pulse/taxonomy";

type Entry = MetadataRoute.Sitemap[number];
type Freq = NonNullable<Entry["changeFrequency"]>;

/**
 * sitemap.xml: every public, indexable page and nothing else.
 *
 * lastModified is only set where the content records a real date (articles,
 * Digital Pulse, legal pages). Other pages leave it out on purpose: a date
 * that changes on every deploy is wrong, and Google stops trusting lastmod
 * from sites that do that.
 *
 * Left out: /api/* (in robots.txt too), redirected blog slugs (next.config),
 * generated images and the Search Console verification file.
 */

/** "2026-12-09" -> Date at UTC midnight; undefined if missing or invalid. */
function isoDay(value?: string): Date | undefined {
  if (!value) return undefined;
  const d = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

/** "August 1, 2026" (legal pages) -> Date at UTC midnight; undefined if invalid. */
function longDay(value?: string): Date | undefined {
  if (!value) return undefined;
  const d = new Date(`${value} 00:00:00 UTC`);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

function newest(dates: (Date | undefined)[]): Date | undefined {
  const valid = dates.filter((d): d is Date => d instanceof Date);
  return valid.length ? new Date(Math.max(...valid.map((d) => d.getTime()))) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const entry = (path: string, priority: number, changeFrequency: Freq, lastModified?: Date): Entry => ({
    url: `${base}${path}`,
    ...(lastModified ? { lastModified } : {}),
    changeFrequency,
    priority,
  });

  const blogDates = articles.map((a) => isoDay(a.dateModified ?? a.datePublished));
  const pulseDate = (a: (typeof pulseArticles)[number]) => isoDay(a.dateModified ?? a.datePublished);

  const core: Entry[] = [
    entry("", 1.0, "weekly"),
    entry("/services", 0.9, "monthly"),
    entry("/services/growth-packages", 0.8, "monthly"),
    entry("/talk-to-sales", 0.8, "monthly"),
    entry("/contact", 0.8, "monthly"),
    entry("/case-studies", 0.8, "monthly"),
    entry("/portfolio", 0.7, "monthly"),
    entry("/pricing", 0.7, "monthly"),
    entry("/about", 0.7, "monthly"),
    entry("/industries", 0.7, "monthly"),
    entry("/locations", 0.6, "monthly"),
    entry("/blog", 0.7, "weekly", newest(blogDates)),
    entry("/digital-pulse", 0.7, "weekly", newest(pulseArticles.map(pulseDate))),
    entry("/tools", 0.6, "monthly"),
    entry("/resources", 0.5, "monthly"),
    entry("/careers", 0.5, "monthly"),
    entry("/partners", 0.5, "monthly"),
    entry("/partners/apply", 0.4, "yearly"),
  ];

  const legal: Entry[] = ["privacy", "terms", "cookies", "refund"].map((slug) =>
    entry(`/${slug}`, 0.3, "yearly", longDay(legalDocs[slug]?.updated)),
  );

  const dynamic: Entry[] = [
    ...services.map((s) => entry(`/services/${s.slug}`, 0.9, "monthly")),
    ...caseStudies.map((c) => entry(`/case-studies/${c.slug}`, 0.7, "monthly")),
    ...industries.map((i) => entry(`/industries/${i.slug}`, 0.6, "monthly")),
    ...locations.map((l) => entry(`/locations/${l.slug}`, 0.6, "monthly")),
    ...tools.map((t) => entry(`/tools/${t.slug}`, 0.6, "monthly")),
    ...articles.map((a) => entry(`/blog/${a.slug}`, 0.6, "monthly", isoDay(a.dateModified ?? a.datePublished))),
    ...pulseArticles.map((a) => entry(`/digital-pulse/${a.slug}`, 0.6, "monthly", pulseDate(a))),
    ...PULSE_CATEGORIES.map((c) =>
      entry(
        `/digital-pulse/category/${c.slug}`,
        0.5,
        "weekly",
        newest(pulseArticles.filter((a) => a.category === c.slug).map(pulseDate)),
      ),
    ),
  ];

  // De-duplicate by URL in case a slug ever overlaps a fixed path.
  const seen = new Set<string>();
  return [...core, ...dynamic, ...legal].filter((e) => (seen.has(e.url) ? false : (seen.add(e.url), true)));
}
