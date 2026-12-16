import { ImageResponse } from "next/og";
import { pulseArticles } from "@/content/pulse";
import { PULSE_FORMATS, categoryBySlug } from "@/content/pulse/taxonomy";
import { siteConfig } from "@/constants/site";

export const alt = "Digital Pulse story card";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Edge runtime: @vercel/og's bundled font loads reliably here on every platform
// (the Node runtime mis-resolves the font path on Windows in Next 14.2).
export const runtime = "edge";

/** Social share image: monochrome IX card with the story headline. */
export default function Image({ params }: { params: { slug: string } }) {
  const a = pulseArticles.find((x) => x.slug === params.slug);
  const category = a ? categoryBySlug.get(a.category)?.name ?? "" : "";
  const headline = a?.headline ?? "Digital Pulse";
  const fontSize = headline.length > 90 ? 52 : headline.length > 60 ? 60 : 70;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 25% 20%, #2C383E 0%, #171719 45%, #0B0B0C 100%)",
          color: "#F5F5F4",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 24, letterSpacing: 4, textTransform: "uppercase", color: "#9EBECB" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", width: 56, height: 56, borderRadius: 28, background: "#F5F5F4", color: "#0B0B0C", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, letterSpacing: 0 }}>IX</div>
            Digital Pulse
          </div>
          <div style={{ display: "flex" }}>{a ? `${category} · ${PULSE_FORMATS[a.format]}` : ""}</div>
        </div>
        <div style={{ display: "flex", fontSize, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1000 }}>{headline}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 22, color: "#858A90" }}>
          <svg width="220" height="40" viewBox="0 0 220 40">
            <path d="M0 20 H90 L100 20 L108 4 L118 36 L126 10 L132 26 L138 20 H220" stroke="#F5F5F4" strokeWidth="3" fill="none" />
          </svg>
          {`${new URL(siteConfig.url).host}/digital-pulse`}
        </div>
      </div>
    ),
    size
  );
}
