"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

/** Placeholder shown while a tool's code chunk loads. */
function ToolSkeleton() {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" aria-busy="true" aria-label="Loading tool">
      <div className="glass-card h-[420px] animate-pulse p-7">
        <div className="h-4 w-32 rounded-full bg-muted" />
        <div className="mt-6 h-11 rounded-2xl bg-muted/70" />
        <div className="mt-4 h-32 rounded-2xl bg-muted/70" />
        <div className="mt-4 h-11 rounded-2xl bg-muted/70" />
      </div>
      <div className="glass-card h-[420px] animate-pulse p-7">
        <div className="h-4 w-40 rounded-full bg-muted" />
        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="h-24 rounded-3xl bg-muted/70" />
          <div className="h-24 rounded-3xl bg-muted/70" />
          <div className="h-24 rounded-3xl bg-muted/70" />
        </div>
        <div className="mt-4 h-40 rounded-2xl bg-muted/70" />
      </div>
    </div>
  );
}


// Each tool is a separate chunk, so a tool page only ships its own code.
const TOOLS: Record<string, ComponentType> = {
  "seo-meta-preview": dynamic(() => import("./seo-meta-preview").then((m) => m.SeoMetaPreviewTool), { loading: ToolSkeleton, ssr: false }),
  "title-tag-checker": dynamic(() => import("./title-tag-checker").then((m) => m.TitleTagCheckerTool), { loading: ToolSkeleton, ssr: false }),
  "keyword-cluster-builder": dynamic(() => import("./keyword-cluster-builder").then((m) => m.KeywordClusterBuilderTool), { loading: ToolSkeleton, ssr: false }),
  "keyword-density-analyzer": dynamic(() => import("./keyword-density-analyzer").then((m) => m.KeywordDensityAnalyzerTool), { loading: ToolSkeleton, ssr: false }),
  "schema-generator": dynamic(() => import("./schema-generator").then((m) => m.SchemaGeneratorTool), { loading: ToolSkeleton, ssr: false }),
  "robots-txt-validator": dynamic(() => import("./robots-txt-validator").then((m) => m.RobotsTxtValidatorTool), { loading: ToolSkeleton, ssr: false }),
  "sitemap-validator": dynamic(() => import("./sitemap-validator").then((m) => m.SitemapValidatorTool), { loading: ToolSkeleton, ssr: false }),
  "utm-builder": dynamic(() => import("./utm-builder").then((m) => m.UtmBuilderTool), { loading: ToolSkeleton, ssr: false }),
  "roi-roas-calculator": dynamic(() => import("./roi-roas-calculator").then((m) => m.RoiRoasCalculatorTool), { loading: ToolSkeleton, ssr: false }),
  "cpc-cpa-calculator": dynamic(() => import("./cpc-cpa-calculator").then((m) => m.CpcCpaCalculatorTool), { loading: ToolSkeleton, ssr: false }),
  "conversion-rate-calculator": dynamic(() => import("./conversion-rate-calculator").then((m) => m.ConversionRateCalculatorTool), { loading: ToolSkeleton, ssr: false }),
  "content-readability-checker": dynamic(() => import("./content-readability-checker").then((m) => m.ContentReadabilityCheckerTool), { loading: ToolSkeleton, ssr: false }),
};

export const TOOL_SLUGS = Object.keys(TOOLS);

export function ToolRenderer({ slug }: { slug: string }) {
  const Tool = TOOLS[slug];
  if (!Tool) return null;
  return <Tool />;
}
