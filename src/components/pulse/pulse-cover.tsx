import { categoryBySlug } from "@/content/pulse/taxonomy";
import type { PulseCategorySlug, PulseDesk } from "@/content/pulse/types";
import { cn } from "@/lib/utils";

/**
 * Generative editorial cover art. Each story gets a deterministic monochrome
 * composition (seeded by its slug, motif chosen by desk), consistent with the
 * IX black/white/silver identity. To use photography later, point `coverUrl`
 * at the image from the data layer; the alt-text contract stays the same.
 */

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: number) {
  let t = seed;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 1200;
const H = 675;

function Orbits({ r, id }: { r: () => number; id: string }) {
  const cx = 600 + (r() - 0.5) * 500;
  const cy = 340 + (r() - 0.5) * 200;
  const rings = 7 + Math.floor(r() * 5);
  const nodes = Array.from({ length: 9 }, (_, i) => {
    const ring = 1 + Math.floor(r() * rings);
    const a = r() * Math.PI * 2;
    return { x: cx + Math.cos(a) * ring * 52, y: cy + Math.sin(a) * ring * 52 * 0.62, s: i % 3 === 0 ? 7 : 4 };
  });
  return (
    <g>
      {Array.from({ length: rings }, (_, i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={(i + 1) * 52} ry={(i + 1) * 52 * 0.62} fill="none" stroke={`url(#${id}-line)`} strokeWidth={i === 2 ? 2 : 1} opacity={0.25 + (i % 3) * 0.15} />
      ))}
      {nodes.map((n, i) => (
        <g key={i}>
          <line x1={cx} y1={cy} x2={n.x} y2={n.y} stroke="#CDDEE5" strokeWidth={0.6} opacity={0.25} />
          <circle cx={n.x} cy={n.y} r={n.s} fill="#F5F5F4" opacity={0.9} />
        </g>
      ))}
      <circle cx={cx} cy={cy} r={16} fill="#F5F5F4" />
      <circle cx={cx} cy={cy} r={34} fill="none" stroke="#F5F5F4" strokeWidth={1.5} opacity={0.6} />
    </g>
  );
}

function Signal({ r, id }: { r: () => number; id: string }) {
  const bars = 26;
  const base = 520;
  const peak = Math.floor(r() * bars);
  return (
    <g>
      {Array.from({ length: bars }, (_, i) => {
        const d = Math.abs(i - peak);
        const h = Math.max(24, 360 - d * (18 + r() * 14) + r() * 40);
        const x = 90 + i * 40;
        return <rect key={i} x={x} y={base - h} width={14} height={h} rx={7} fill={i === peak ? "#F5F5F4" : `url(#${id}-bar)`} opacity={i === peak ? 1 : 0.35 + r() * 0.35} />;
      })}
      <line x1={60} y1={base + 24} x2={W - 60} y2={base + 24} stroke="#9EBECB" strokeWidth={1} opacity={0.4} />
      <circle cx={90 + peak * 40 + 7} cy={base - 400} r={10} fill="none" stroke="#F5F5F4" strokeWidth={2} />
    </g>
  );
}

function Waves({ r, id }: { r: () => number; id: string }) {
  const lines = 16;
  const amp = 40 + r() * 50;
  const freq = 1.5 + r() * 2;
  const phase = r() * Math.PI * 2;
  return (
    <g>
      {Array.from({ length: lines }, (_, i) => {
        const y0 = 140 + i * 26;
        const pts = Array.from({ length: 31 }, (_, k) => {
          const x = (k / 30) * W;
          const y = y0 + Math.sin((k / 30) * Math.PI * freq + phase + i * 0.22) * amp * (0.4 + i / lines);
          return `${k === 0 ? "M" : "L"}${x.toFixed(0)} ${y.toFixed(0)}`;
        }).join(" ");
        return <path key={i} d={pts} fill="none" stroke={i === 9 ? "#F5F5F4" : `url(#${id}-line)`} strokeWidth={i === 9 ? 2.5 : 1} opacity={i === 9 ? 1 : 0.3 + (i % 4) * 0.12} />;
      })}
    </g>
  );
}

function Blocks({ r, id }: { r: () => number; id: string }) {
  const cols = 12;
  const rows = 7;
  const cell = 80;
  const ox = (W - cols * cell) / 2;
  const oy = (H - rows * cell) / 2;
  const filled = Array.from({ length: 9 }, () => ({
    c: Math.floor(r() * (cols - 2)),
    r: Math.floor(r() * (rows - 1)),
    w: 1 + Math.floor(r() * 3),
    h: 1 + Math.floor(r() * 2),
  }));
  return (
    <g>
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line key={`v${i}`} x1={ox + i * cell} y1={oy} x2={ox + i * cell} y2={oy + rows * cell} stroke="#9EBECB" strokeWidth={0.6} opacity={0.25} />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => (
        <line key={`h${i}`} x1={ox} y1={oy + i * cell} x2={ox + cols * cell} y2={oy + i * cell} stroke="#9EBECB" strokeWidth={0.6} opacity={0.25} />
      ))}
      {filled.map((b, i) => (
        <rect
          key={i}
          x={ox + b.c * cell + 6}
          y={oy + b.r * cell + 6}
          width={b.w * cell - 12}
          height={b.h * cell - 12}
          rx={14}
          fill={i === 0 ? "#F5F5F4" : `url(#${id}-bar)`}
          opacity={i === 0 ? 0.95 : 0.18 + (i % 3) * 0.12}
          stroke="#F5F5F4"
          strokeOpacity={0.35}
        />
      ))}
    </g>
  );
}

function Ascent({ r, id }: { r: () => number; id: string }) {
  const steps = 14;
  let y = 560;
  const pts: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const x = 80 + (i / steps) * (W - 160);
    y -= 10 + r() * 38 - (r() < 0.25 ? 40 : 0);
    y = Math.min(580, Math.max(110, y));
    pts.push([x, y]);
  }
  const d = pts.map(([x, yy], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${yy.toFixed(1)}`).join(" ");
  return (
    <g>
      <path d={`${d} L${W - 80} 600 L80 600 Z`} fill={`url(#${id}-area)`} />
      {pts.map(([x], i) => (
        <line key={i} x1={x} y1={110} x2={x} y2={600} stroke="#9EBECB" strokeWidth={0.5} opacity={0.18} />
      ))}
      <path d={d} fill="none" stroke="#F5F5F4" strokeWidth={3} />
      {pts.filter((_, i) => i % 3 === 0).map(([x, yy], i) => (
        <circle key={i} cx={x} cy={yy} r={6} fill="#0B0B0C" stroke="#F5F5F4" strokeWidth={2} />
      ))}
    </g>
  );
}

const MOTIFS: Record<PulseDesk, (p: { r: () => number; id: string }) => JSX.Element> = {
  "ai-technology": Orbits,
  search: Signal,
  marketing: Waves,
  web: Blocks,
  growth: Ascent,
};

export function coverAlt(category: PulseCategorySlug) {
  const c = categoryBySlug.get(category);
  return `Abstract steel-toned Digital Pulse cover artwork for the ${c?.name ?? "Digital Pulse"} desk`;
}

/** The cover artwork as a standalone SVG document (served by /digital-pulse/cover/[slug]). */
export function CoverArt({ slug, category }: { slug: string; category: PulseCategorySlug }) {
  const desk = categoryBySlug.get(category)?.desk ?? "ai-technology";
  const r = rng(hash(slug));
  const Motif = MOTIFS[desk];
  const tilt = (r() - 0.5) * 8;
  const id = "pc";
  const alt = coverAlt(category);

  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${W} ${H}`} width={W} height={H} preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt}>
      <title>{alt}</title>
      <defs>
        <radialGradient id={`${id}-bg`} cx={0.3 + r() * 0.4} cy={0.35} r={0.9}>
          <stop offset="0" stopColor="#2C383E" />
          <stop offset="0.55" stopColor="#171719" />
          <stop offset="1" stopColor="#0B0B0C" />
        </radialGradient>
        <linearGradient id={`${id}-line`} x1="0" x2="1">
          <stop offset="0" stopColor="#7296A4" />
          <stop offset="0.5" stopColor="#E6F0F2" />
          <stop offset="1" stopColor="#7296A4" />
        </linearGradient>
        <linearGradient id={`${id}-bar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E6F0F2" />
          <stop offset="1" stopColor="#425B67" />
        </linearGradient>
        <linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CDDEE5" stopOpacity="0.28" />
          <stop offset="1" stopColor="#CDDEE5" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-bg)`} />
      <g transform={`rotate(${tilt.toFixed(2)} ${W / 2} ${H / 2})`}>
        <Motif r={r} id={id} />
      </g>
      <rect width={W} height={H} fill="none" stroke="#ffffff" strokeOpacity={0.06} strokeWidth={2} />
    </svg>
  );
}

export function coverUrl(slug: string) {
  return `/digital-pulse/cover/${slug}`;
}

/**
 * Story cover image. Art is generated once per story at build time and served
 * as a static, cacheable SVG, so pages stay light and images load lazily.
 */
export function PulseCover({
  slug,
  category,
  className,
  label = true,
  decorative = false,
  priority = false,
}: {
  slug: string;
  category: PulseCategorySlug;
  className?: string;
  /** Show the small desk label in the corner. */
  label?: boolean;
  /** Cards that repeat the headline next to the art can mark it decorative. */
  decorative?: boolean;
  /** Above-the-fold covers load eagerly. */
  priority?: boolean;
}) {
  const cat = categoryBySlug.get(category);
  return (
    <div className={cn("relative overflow-hidden bg-ink", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static generated SVG; next/image adds nothing for vector art */}
      <img
        src={coverUrl(slug)}
        alt={decorative ? "" : coverAlt(category)}
        width={W}
        height={H}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : {})}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {label && (
        <span aria-hidden className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70 backdrop-blur">
          IX · {cat?.short ?? "Pulse"}
        </span>
      )}
    </div>
  );
}
