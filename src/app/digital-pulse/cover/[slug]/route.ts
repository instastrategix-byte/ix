import { createElement } from "react";
import { pulseArticles } from "@/content/pulse";
import { CoverArt } from "@/components/pulse/pulse-cover";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return pulseArticles.map((a) => ({ slug: a.slug }));
}

/** Static SVG cover art for a story, generated at build time. */
export async function GET(_req: Request, { params }: { params: { slug: string } }) {
  const article = pulseArticles.find((a) => a.slug === params.slug);
  if (!article) return new Response("Not found", { status: 404 });
  const { renderToStaticMarkup } = await import("react-dom/server");
  const svg = renderToStaticMarkup(createElement(CoverArt, { slug: article.slug, category: article.category }));
  return new Response(svg, {
    headers: {
      "content-type": "image/svg+xml; charset=utf-8",
      "cache-control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
