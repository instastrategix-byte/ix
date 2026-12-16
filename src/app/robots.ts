import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/site";

/**
 * robots.txt: crawl everything public; keep crawlers out of API endpoints
 * (form, chat and booking handlers), which are not pages.
 * The site has no admin, dashboard or login routes. If any are added,
 * disallow them here and give them `robots: { index: false }` metadata.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
