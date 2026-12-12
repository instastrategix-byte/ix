import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import { PageHero } from "@/components/sections/page-hero";
import { CTA } from "@/components/sections/cta";
import { BlogExplorer } from "@/components/sections/blog/blog-explorer";
import { blogPosts, blogCategories } from "@/data/blog";

export const metadata: Metadata = buildMetadata({
  title: "Blog: SEO, AI Search & Growth Guides | Instastrategix",
  absoluteTitle: true,
  path: "/blog",
  description:
    "Researched guides on SEO, AI search (GEO and AEO), AI automation, web development and performance marketing — written for business owners and marketing teams.",
});

export default function BlogPage() {
  const crumbs = [{ label: "Blog", href: "/blog" }];
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${siteConfig.name} Blog`,
    url: `${siteConfig.url}/blog`,
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(blogSchema)} />
      <PageHero
        eyebrow="Blog"
        title="Playbooks, not platitudes"
        description="Researched, practical guides on SEO, AI search, automation, web development and growth — with sources cited, so you can check our thinking."
        crumbs={crumbs}
      />
      <BlogExplorer posts={blogPosts} categories={blogCategories} />

      <CTA title="Want this thinking applied to your brand?" />
    </>
  );
}
