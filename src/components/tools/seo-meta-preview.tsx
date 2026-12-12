"use client";

import { useMemo, useState } from "react";
import { ImageOff, Globe } from "lucide-react";
import {
  analyzeDescription,
  analyzeTitle,
  buildMetaTags,
  displayUrl,
  SERP_LIMITS,
  truncateToWidth,
} from "@/lib/tools/serp";
import {
  CopyButton,
  DownloadButton,
  IssueList,
  Meter,
  Panel,
  ResetButton,
  Segmented,
  TextAreaField,
  TextField,
  Workspace,
} from "./tool-ui";

const EMPTY = { title: "", description: "", url: "", image: "", siteName: "", keyword: "" };

export function SeoMetaPreviewTool() {
  const [v, setV] = useState(EMPTY);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));

  const title = useMemo(() => analyzeTitle(v.title, { keyword: v.keyword }), [v.title, v.keyword]);
  const desc = useMemo(() => analyzeDescription(v.description, v.keyword), [v.description, v.keyword]);
  const url = useMemo(() => displayUrl(v.url), [v.url]);
  const tags = useMemo(() => buildMetaTags(v), [v]);
  const hasInput = !!(v.title || v.description || v.url);

  // Mobile snippets are narrower; descriptions are cut at roughly 680px there.
  const mobileDesc = truncateToWidth(v.description.replace(/\s+/g, " ").trim(), 680, SERP_LIMITS.descriptionFontPx);
  const shownDesc = device === "desktop" ? desc.preview : mobileDesc.text;
  const imageValid = /^https?:\/\/\S+$/i.test(v.image.trim());

  const issues = [
    ...(v.title ? title.checks.filter((c) => c.id !== "empty") : []),
    ...(v.description || v.title ? desc.checks : []),
    ...(v.url && !url.ok ? [{ id: "url", level: "fail" as const, message: url.error! }] : []),
  ].map((c) => ({ level: c.level, message: c.message, key: `${c.id}-${c.message.slice(0, 12)}` }));

  return (
    <Workspace
      input={
        <Panel title="Page details" actions={<ResetButton onReset={() => setV(EMPTY)} disabled={!hasInput && !v.image && !v.siteName && !v.keyword} />}>
          <div className="space-y-5">
            <TextField
              label="Title tag"
              value={v.title}
              onChange={set("title")}
              placeholder="e.g. Technical SEO Audit Services for Growing Brands"
              aside={`${title.length} chars`}
            />
            <TextAreaField
              label="Meta description"
              rows={4}
              value={v.description}
              onChange={set("description")}
              placeholder="Summarise the page and give searchers a reason to click."
              aside={`${desc.length} chars`}
            />
            <TextField label="Page URL" type="url" inputMode="url" value={v.url} onChange={set("url")} placeholder="https://example.com/services/seo" error={v.url && !url.ok ? url.error : undefined} />
            <TextField label="Focus keyword (optional)" value={v.keyword} onChange={set("keyword")} placeholder="Used for placement checks and bolding" />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField label="Social image URL (optional)" type="url" value={v.image} onChange={set("image")} placeholder="https://…/og.png" />
              <TextField label="Site name (optional)" value={v.siteName} onChange={set("siteName")} placeholder="Your brand" />
            </div>
          </div>
        </Panel>
      }
      output={
        <>
          <Panel
            title="Search result preview"
            description="Estimated rendering — Google may rewrite titles and descriptions."
            actions={
              <Segmented
                label="Preview device"
                value={device}
                onChange={setDevice}
                options={[
                  { value: "desktop", label: "Desktop" },
                  { value: "mobile", label: "Mobile" },
                ]}
              />
            }
          >
            <div className="overflow-hidden rounded-3xl bg-white p-5 text-left shadow-inner ring-1 ring-black/5 sm:p-6">
              <div className={device === "mobile" ? "max-w-[360px]" : "max-w-[600px]"}>
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f1f3f4]">
                    <Globe className="h-3.5 w-3.5 text-[#4d5156]" />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <div className="truncate text-[14px] text-[#202124]" style={{ fontFamily: "Arial, sans-serif" }}>
                      {v.siteName || url.host || "example.com"}
                    </div>
                    <div className="truncate text-[12px] text-[#4d5156]" style={{ fontFamily: "Arial, sans-serif" }}>
                      {url.ok ? ["https://" + (url.host || ""), ...url.crumbs].join(" › ") : "https://example.com › page"}
                    </div>
                  </div>
                </div>
                <div
                  className={`mt-2 text-[#1a0dab] ${device === "mobile" ? "line-clamp-2" : ""}`}
                  style={{ fontFamily: "Arial, sans-serif", fontSize: device === "mobile" ? 18 : 20, lineHeight: 1.3 }}
                >
                  {v.title ? (device === "desktop" ? title.preview : v.title.trim()) : <span className="text-[#1a0dab]/40">Your title tag appears here</span>}
                </div>
                <p className="mt-1 text-[14px] leading-[1.58] text-[#4d5156]" style={{ fontFamily: "Arial, sans-serif" }}>
                  {v.description ? highlight(shownDesc, v.keyword) : <span className="text-[#4d5156]/50">Your meta description appears here. Without one, Google builds a snippet from page text.</span>}
                </p>
              </div>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Meter label="Title width" value={title.pixelWidth} max={800} goodMin={300} goodMax={SERP_LIMITS.titleMaxPx} valueLabel={`${Math.round(title.pixelWidth)} / ~${SERP_LIMITS.titleMaxPx}px`} />
              <Meter label="Description width" value={desc.pixelWidth} max={1200} goodMin={430} goodMax={SERP_LIMITS.descriptionMaxPx} valueLabel={`${Math.round(desc.pixelWidth)} / ~${SERP_LIMITS.descriptionMaxPx}px`} />
            </div>
          </Panel>

          <Panel title="Social share preview" description="How an Open Graph card with these values typically looks.">
            <div className="mx-auto max-w-[520px] overflow-hidden rounded-2xl border border-border bg-card">
              <div className="relative flex aspect-[1.91/1] items-center justify-center bg-muted/60">
                {imageValid ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={v.image.trim()} alt="Social preview image" className="absolute inset-0 h-full w-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <div className="flex flex-col items-center gap-2 px-6 text-center text-xs text-muted-foreground">
                    <ImageOff className="h-6 w-6" />
                    {v.image ? "Image URL must be an absolute http(s) URL." : "No og:image set — most platforms show a small or empty card."}
                  </div>
                )}
              </div>
              <div className="space-y-1 border-t border-border p-4">
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{url.host || "example.com"}</div>
                <div className="line-clamp-2 font-semibold leading-snug">{v.title || "Your title"}</div>
                <div className="line-clamp-2 text-sm text-muted-foreground">{v.description || "Your description"}</div>
              </div>
            </div>
          </Panel>

          <Panel title="Checks">
            {hasInput ? (
              <IssueList items={issues} empty="Everything looks good." />
            ) : (
              <p className="text-sm text-muted-foreground">Enter a title, description or URL to see length and placement checks.</p>
            )}
          </Panel>

          <Panel
            title="Meta tags"
            description="Paste into your page's <head>. Only filled fields are included."
            actions={
              <>
                <CopyButton text={tags} disabled={!hasInput} />
                <DownloadButton filename="meta-tags.html" content={tags} mime="text/html" disabled={!hasInput} />
              </>
            }
          >
            <pre className="max-h-72 overflow-auto rounded-2xl bg-muted/50 p-4 font-mono text-xs leading-relaxed" data-lenis-prevent>
              {hasInput ? tags : "<!-- Fill in the fields to generate tags -->"}
            </pre>
          </Panel>
        </>
      }
    />
  );
}

/** Bold occurrences of the keyword, as Google does for query matches. */
function highlight(text: string, keyword: string) {
  const k = keyword.trim();
  if (!k) return text;
  const re = new RegExp(`(${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  return text.split(re).map((part, i) => (i % 2 === 1 ? <strong key={i} className="font-bold text-[#5f6368]">{part}</strong> : part));
}
