"use client";

import dynamic from "next/dynamic";
import type { ArtKey } from "@/data/service-design";

const loading = () => <div className="silver-frame aspect-[5/4] w-full rounded-[2rem] bg-card/60" />;

/** Each graphic is its own chunk, so a service page only ships the one it shows. */
const ART: Record<Exclude<ArtKey, "orbit">, React.ComponentType> = {
  strategy: dynamic(() => import("./strategy"), { loading }),
  seo: dynamic(() => import("./seo"), { loading }),
  local: dynamic(() => import("./local"), { loading }),
  geo: dynamic(() => import("./geo"), { loading }),
  ads: dynamic(() => import("./ads"), { loading }),
  meta: dynamic(() => import("./meta"), { loading }),
  social: dynamic(() => import("./social"), { loading }),
  content: dynamic(() => import("./content"), { loading }),
  web: dynamic(() => import("./web"), { loading }),
  automation: dynamic(() => import("./automation"), { loading }),
  leads: dynamic(() => import("./leads"), { loading }),
  funnel: dynamic(() => import("./funnel"), { loading }),
};
const Orbit = dynamic(() => import("./orbit"), { loading });

export function ServiceArt({ art, slug }: { art: ArtKey; slug: string }) {
  if (art === "orbit") return <Orbit slug={slug} />;
  const Art = ART[art];
  return <Art />;
}
