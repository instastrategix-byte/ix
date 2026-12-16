import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/site";

/**
 * robots.txt: every crawler, including search and AI crawlers, may crawl all
 * public pages. Non-page and private paths are disallowed for all of them.
 * Most of these paths do not exist yet; they are reserved so future admin,
 * preview or search pages are never crawled.
 */
const DISALLOW = [
  "/api/",
  "/admin/",
  "/login/",
  "/dashboard/",
  "/search",
  "/preview/",
  "/draft/",
  "/ai-grader/report/",
  "/blog?*search=",
];

const USER_AGENTS = [
  "*",
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: USER_AGENTS.map((userAgent) => ({ userAgent, allow: "/", disallow: DISALLOW })),
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
