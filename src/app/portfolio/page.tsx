import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { CTA } from "@/components/sections/cta";
import { PortfolioGallery } from "@/components/sections/portfolio/portfolio-gallery";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  path: "/portfolio",
  description:
    "Client work by Instastrategix: branding, website design and development, SEO and social media for ELVORA, the Indo-American Business Chamber and Arts Of Finance.",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Our client work"
        description="Websites, branding, SEO and social media we have delivered for real clients. Open a project for the full case study."
      />
      <PortfolioGallery />
      <CTA title="Imagine your project on this page." />
    </>
  );
}
