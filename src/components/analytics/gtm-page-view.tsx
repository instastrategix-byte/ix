"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Pushes a "virtual_pageview" to the GTM dataLayer on App Router client-side
 * navigations. The first page load is skipped because GTM's own page view
 * (gtm.js / Initialization) already covers it, so nothing is counted twice.
 */
export function GtmPageView() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    // Wait a frame so document.title reflects the new page's metadata.
    const id = requestAnimationFrame(() => {
      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: "virtual_pageview",
        page_path: pathname + window.location.search,
        page_location: window.location.href,
        page_title: document.title,
      });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
