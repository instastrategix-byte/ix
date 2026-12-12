"use client";

import { useEffect, useState } from "react";
import { Clock, Coins, Languages, Wifi } from "lucide-react";

/** Formats the current time in a city; null on the server so markup matches before hydration. */
function useLocalTime(timeZone: string) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", weekday: "short", timeZoneName: "short" });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [timeZone]);
  return now;
}

/**
 * Hero card for a city page: a radar graphic plus facts a buyer cares about
 * (local time, currency, languages, how we work). No address: we work remotely.
 */
export function LocationCard({
  city,
  region,
  country,
  timeZone,
  currency,
  languages,
  workNote,
}: {
  city: string;
  region: string;
  country: string;
  timeZone: string;
  currency: string;
  languages: string[];
  workNote: string;
}) {
  const time = useLocalTime(timeZone);
  const rows = [
    { icon: Clock, label: "Local time", value: time ?? " " },
    { icon: Coins, label: "Currency", value: currency },
    { icon: Languages, label: "Languages", value: languages.join(", ") },
    { icon: Wifi, label: "How we work", value: workNote },
  ];

  return (
    <div className="silver-frame relative overflow-hidden rounded-4xl bg-card/80 p-6 backdrop-blur md:p-7">
      {/* Radar: concentric rings, a sweeping arc and a pulsing pin. Decorative. */}
      <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 opacity-70">
        <svg viewBox="0 0 200 200" className="h-full w-full">
          {[30, 55, 80, 98].map((r) => (
            <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="hsl(var(--steel) / 0.35)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
          <g className="origin-center animate-[spin_9s_linear_infinite] motion-reduce:animate-none" style={{ transformOrigin: "100px 100px" }}>
            <path d="M100 100 L100 2 A98 98 0 0 1 169 31 Z" fill="url(#sweep)" />
          </g>
          <defs>
            <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="hsl(var(--steel) / 0.35)" />
              <stop offset="1" stopColor="hsl(var(--steel) / 0)" />
            </linearGradient>
          </defs>
        </svg>
        <span className="absolute left-1/2 top-1/2 -ml-1.5 -mt-1.5 flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-btn-border opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-btn-border" />
        </span>
      </div>

      <p className="relative text-xs font-medium uppercase tracking-wider text-icon">{country}</p>
      <p className="relative mt-1 font-display text-[2rem] font-semibold leading-tight tracking-tight">{city}</p>
      <p className="relative text-sm text-muted-foreground">{region}</p>

      <dl className="relative mt-6 divide-y divide-border">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl icon-tile text-icon">
              <r.icon className="h-4 w-4" aria-hidden />
            </span>
            <dt className="w-24 shrink-0 text-xs text-muted-foreground">{r.label}</dt>
            <dd className="min-w-0 flex-1 text-sm font-medium tabular-nums" {...(r.label === "Local time" ? { "aria-live": "off" } : {})}>
              {r.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
