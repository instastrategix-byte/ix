import type { Project } from "@/types";
import { caseStudies } from "@/data/case-studies";

/**
 * Portfolio = real client work only, built from the case studies so the two
 * pages never drift apart. Filter groups come from the services on each project.
 */

export const projectCategories = ["All", "Web Design", "Branding", "SEO", "Social Media"];

function groupsFor(services: string[]): string[] {
  const s = services.join(" ").toLowerCase();
  return [
    /web|website|ui\/ux/.test(s) && "Web Design",
    /brand/.test(s) && "Branding",
    /seo/.test(s) && "SEO",
    /social/.test(s) && "Social Media",
  ].filter((g): g is string => Boolean(g));
}

export const projects: Project[] = caseStudies.map((c) => ({
  slug: c.slug,
  title: c.client,
  categories: groupsFor(c.services),
  summary: c.summary,
  tags: c.services.slice(0, 4),
  image: c.images.desktop,
}));
