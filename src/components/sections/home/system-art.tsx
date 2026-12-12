import { useId } from "react";

export type SystemKind = "agents" | "workflows" | "data" | "software" | "automation";

/** Per-tile tone, all within the brand steel range. */
const TONES: Record<SystemKind, { glow: string; mid: string; deep: string; cx: number; cy: number }> = {
  agents: { glow: "#9EBECB", mid: "#425B67", deep: "#0B0B0C", cx: 0.5, cy: 0.45 },
  workflows: { glow: "#CDDEE5", mid: "#58798A", deep: "#0B0B0C", cx: 0.25, cy: 0.3 },
  data: { glow: "#7296A4", mid: "#2C383E", deep: "#0B0B0C", cx: 0.7, cy: 0.35 },
  software: { glow: "#E6F0F2", mid: "#425B67", deep: "#171719", cx: 0.35, cy: 0.6 },
  automation: { glow: "#9EBECB", mid: "#2C383E", deep: "#0B0B0C", cx: 0.75, cy: 0.65 },
};

function Agents() {
  const nodes = [
    [200, 70], [318, 120], [330, 220], [215, 262], [92, 228], [74, 118],
  ];
  return (
    <g>
      <g className="art-spin">
        {[48, 86, 124].map((r, i) => (
          <ellipse key={r} cx={200} cy={165} rx={r * 1.25} ry={r * 0.82} fill="none" stroke="#CDDEE5" strokeOpacity={0.18 + i * 0.08} strokeWidth={1} />
        ))}
      </g>
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <line x1={200} y1={165} x2={x} y2={y} stroke="#9EBECB" strokeOpacity={0.35} strokeWidth={1} className="art-flow" />
          <circle cx={x} cy={y} r={i % 2 ? 5 : 7} fill="#E6F0F2" fillOpacity={0.9} />
        </g>
      ))}
      <circle cx={200} cy={165} r={30} fill="#9EBECB" fillOpacity={0.18} />
      <circle cx={200} cy={165} r={15} fill="#F5F5F4" />
    </g>
  );
}

function Workflows() {
  const paths = [
    "M-10 90 C 90 40, 150 150, 240 110 S 360 60, 420 100",
    "M-10 165 C 80 120, 170 220, 250 170 S 360 130, 420 175",
    "M-10 240 C 100 200, 160 290, 250 245 S 350 210, 420 250",
  ];
  return (
    <g>
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="#7296A4" strokeOpacity={0.35} strokeWidth={10} strokeLinecap="round" />
          <path d={d} fill="none" stroke="#E6F0F2" strokeWidth={2.5} strokeLinecap="round" className="art-flow" />
        </g>
      ))}
      {[[110, 98], [250, 170], [330, 232]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 22} y={y - 22} width={44} height={44} rx={12} fill="#171719" stroke="#CDDEE5" strokeOpacity={0.6} />
          <circle cx={x} cy={y} r={6} fill="#9EBECB" />
        </g>
      ))}
    </g>
  );
}

function Data() {
  const layer = (y: number, o: number, key: number) => (
    <g key={key}>
      <path d={`M200 ${y} L330 ${y + 52} L200 ${y + 104} L70 ${y + 52} Z`} fill="#7296A4" fillOpacity={o} stroke="#CDDEE5" strokeOpacity={0.55} />
      {Array.from({ length: 5 }, (_, i) => (
        <line key={i} x1={96 + i * 26} y1={y + 52 - i * 10.4 + 10} x2={200 + i * 26} y2={y + 104 - i * 10.4 - 10} stroke="#E6F0F2" strokeOpacity={0.12} />
      ))}
    </g>
  );
  return (
    <g>
      {layer(176, 0.12, 0)}
      {layer(124, 0.2, 1)}
      {layer(72, 0.32, 2)}
      <line x1={200} y1={40} x2={200} y2={124} stroke="#E6F0F2" strokeWidth={2} className="art-flow" />
      <circle cx={200} cy={124} r={8} fill="#F5F5F4" />
    </g>
  );
}

function Software() {
  const lines = [120, 180, 90, 210, 150, 70, 190];
  return (
    <g>
      <rect x={60} y={50} width={280} height={210} rx={18} fill="#171719" fillOpacity={0.85} stroke="#CDDEE5" strokeOpacity={0.45} />
      <line x1={60} y1={82} x2={340} y2={82} stroke="#CDDEE5" strokeOpacity={0.25} />
      {[82, 98, 114].map((x) => (
        <circle key={x} cx={x} cy={66} r={4.5} fill="#9EBECB" fillOpacity={0.6} />
      ))}
      {lines.map((w, i) => (
        <rect key={i} x={84 + (i % 3 === 1 ? 20 : 0)} y={102 + i * 20} width={w} height={8} rx={4} fill={i === 3 ? "#9EBECB" : "#E6F0F2"} fillOpacity={i === 3 ? 0.9 : 0.22} />
      ))}
      <rect x={250} y={190} width={110} height={88} rx={14} fill="#2C383E" stroke="#E6F0F2" strokeOpacity={0.5} />
      <path d="M272 248 L292 228 L308 240 L336 210" fill="none" stroke="#F5F5F4" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Automation() {
  return (
    <g>
      <g className="art-spin">
        <circle cx={200} cy={160} r={96} fill="none" stroke="#9EBECB" strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="4 10" />
      </g>
      <path d="M120 160 a80 80 0 1 1 30 62" fill="none" stroke="#E6F0F2" strokeWidth={3} strokeLinecap="round" className="art-flow" />
      <path d="M142 226 l8 -6 l-2 12 z" fill="#E6F0F2" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <circle key={i} cx={200 + Math.cos(a) * 52} cy={160 + Math.sin(a) * 52} r={4} fill="#CDDEE5" fillOpacity={0.7} />;
      })}
      <circle cx={200} cy={160} r={24} fill="#7296A4" fillOpacity={0.35} stroke="#E6F0F2" strokeOpacity={0.6} />
      <circle cx={200} cy={160} r={8} fill="#F5F5F4" />
    </g>
  );
}

const MOTIFS: Record<SystemKind, () => JSX.Element> = {
  agents: Agents,
  workflows: Workflows,
  data: Data,
  software: Software,
  automation: Automation,
};

/**
 * Generated artwork for the system showcase frames. Swap for photography by
 * giving a tile an `image` in system-showcase.tsx.
 */
export function SystemArt({ kind, className }: { kind: SystemKind; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const t = TONES[kind];
  const Motif = MOTIFS[kind];
  return (
    <svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden focusable="false">
      <defs>
        <radialGradient id={`${uid}-bg`} cx={t.cx} cy={t.cy} r={0.95}>
          <stop offset="0" stopColor={t.glow} stopOpacity={0.55} />
          <stop offset="0.45" stopColor={t.mid} />
          <stop offset="1" stopColor={t.deep} />
        </radialGradient>
      </defs>
      <rect width={400} height={320} fill={`url(#${uid}-bg)`} />
      <Motif />
    </svg>
  );
}
