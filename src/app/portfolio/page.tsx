import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { CTA } from "@/components/sections/cta";
import { PortfolioGallery } from "@/components/sections/portfolio/portfolio-gallery";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  path: "/portfolio",
  description:
    "Explore our most successful projects — websites, AI automation, SEO, branding, and ecommerce work that moved real revenue.",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Explore our most successful projects"
        description="A selection of the brands we've scaled across web, SEO, AI automation, and ecommerce. Every project is tied to a measurable outcome."
      />
      <PortfolioGallery />
      <CTA title="Imagine your project on this page." />
    </>
  );
}
