import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/site";
import { services } from "@/data/services";
import { caseStudies } from "@/data/case-studies";
import { industries } from "@/data/industries";
import { locations } from "@/content/locations";
import { blogPosts } from "@/data/blog";
import { tools } from "@/data/tools";
import { pulseArticles } from "@/content/pulse";
import { PULSE_CATEGORIES } from "@/content/pulse/taxonomy";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  const staticPaths = [
    "",
    "/about",
    "/services",
    "/services/growth-packages",
    "/industries",
    "/locations",
    "/portfolio",
    "/case-studies",
    "/pricing",
    "/blog",
    "/resources",
    "/tools",
    "/digital-pulse",
    "/careers",
    "/partners",
    "/partners/apply",
    "/talk-to-sales",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
    "/refund",
  ];

  const dynamicPaths = [
    ...services.map((s) => `/services/${s.slug}`),
    ...caseStudies.map((s) => `/case-studies/${s.slug}`),
    ...industries.map((i) => `/industries/${i.slug}`),
    ...locations.map((l) => `/locations/${l.slug}`),
    ...blogPosts.map((p) => `/blog/${p.slug}`),
    ...tools.map((t) => `/tools/${t.slug}`),
    ...PULSE_CATEGORIES.map((c) => `/digital-pulse/category/${c.slug}`),
  ];

  const pulse: MetadataRoute.Sitemap = pulseArticles.map((a) => ({
    url: `${base}/digital-pulse/${a.slug}`,
    lastModified: new Date(`${a.dateModified}T00:00:00Z`),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticPaths, ...dynamicPaths].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.includes("/") && path.split("/").length > 2 ? 0.6 : 0.8,
  } as MetadataRoute.Sitemap[number])).concat(pulse);
}
