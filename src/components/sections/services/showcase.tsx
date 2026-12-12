"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { MediaSlot } from "@/data/service-media";
import type { ServiceDesign } from "@/data/service-design";
import { cn } from "@/lib/utils";

const RATIO: Record<MediaSlot["ratio"], string> = {
  landscape: "aspect-[4/3]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
};

/**
 * A framed image: silver edge, glass caption, a soft reflection, and a slight
 * tilt toward the pointer. The outer element is the hover target and never
 * moves, so the tilt cannot pull the frame out from under the cursor.
 */
export function ImageFrame({
  slot,
  className,
  ratio,
  sizes = "(min-width: 1024px) 40vw, 90vw",
  priority,
  captionPosition = "bottom",
}: {
  slot: MediaSlot;
  className?: string;
  /** Override the slot's own ratio, e.g. to fill a grid cell. */
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  captionPosition?: "bottom" | "top";
}) {
  const inner = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse" || !inner.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    inner.current.style.setProperty("--rx", `${(-y * 5).toFixed(2)}deg`);
    inner.current.style.setProperty("--ry", `${(x * 6).toFixed(2)}deg`);
    inner.current.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
  }
  function onLeave() {
    inner.current?.style.setProperty("--rx", "0deg");
    inner.current?.style.setProperty("--ry", "0deg");
  }

  return (
    <figure className={cn("group/frame [perspective:1200px]", className)} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div
        ref={inner}
        className={cn(
          "image-frame silver-frame relative overflow-hidden rounded-[1.75rem] bg-muted shadow-soft transition-[transform,box-shadow] duration-500 ease-out group-hover/frame:shadow-glow",
          ratio ?? RATIO[slot.ratio]
        )}
      >
        {slot.src ? (
          <Image
            src={slot.src}
            alt={slot.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-700 ease-out group-hover/frame:scale-[1.03]"
          />
        ) : (
          <Placeholder slot={slot} />
        )}
        <span aria-hidden className="frame-sheen pointer-events-none absolute inset-0" />
        <figcaption
          className={cn(
            "absolute left-3 z-[3] inline-flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-full border border-white/25 bg-black/35 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md",
            captionPosition === "bottom" ? "bottom-3" : "top-3"
          )}
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-steel-soft" />
          <span className="truncate">{slot.caption}</span>
        </figcaption>
      </div>
    </figure>
  );
}

/** Shown until a real image is set in src/data/service-media.ts. */
function Placeholder({ slot }: { slot: MediaSlot }) {
  return (
    <div role="img" aria-label={slot.alt} className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#2a2c30] via-[#151517] to-[#0b0b0c]">
      <div className="absolute inset-0 bg-grid-dark bg-[size:28px_28px] opacity-40" />
      <div className="absolute -left-1/4 -top-1/4 h-3/4 w-3/4 rounded-full bg-[#9ebecb]/25 blur-3xl" />
      <div className="absolute -bottom-1/3 -right-1/4 h-3/4 w-3/4 rounded-full bg-[#c7c9cc]/15 blur-3xl" />
      <svg aria-hidden viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <circle cx="300" cy="80" r="120" fill="none" stroke="rgb(255 255 255 / 0.08)" />
        <circle cx="300" cy="80" r="80" fill="none" stroke="rgb(158 190 203 / 0.18)" strokeDasharray="2 6" />
        <path d="M-10 250 C 90 200, 160 260, 250 190 S 380 150, 420 170" fill="none" stroke="rgb(199 201 204 / 0.18)" strokeWidth="1.5" />
      </svg>
      <span className="absolute bottom-14 left-5 right-5 font-display text-2xl font-semibold leading-tight tracking-tight text-white/[0.13] sm:text-3xl">{slot.caption}</span>
      <span className="absolute right-4 top-4 font-display text-sm font-semibold tracking-tight text-white/35">ix</span>
      {process.env.NODE_ENV !== "production" && (
        <span className="absolute left-4 top-4 rounded-md bg-white/10 px-2 py-1 font-mono text-[10px] text-white/60">image slot · {slot.id}</span>
      )}
    </div>
  );
}

function useLayers(ref: React.RefObject<HTMLElement>) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const near = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -50]);
  const mid = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [24, -24]);
  const far = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-16, 16]);
  return { near, mid, far, reduce };
}

function Layer({ y, className, children, float, delay = 0 }: { y: MotionValue<number>; className?: string; children: ReactNode; float?: boolean; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      style={{ y }}
      className={className}
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={cn(float && !reduce && "animate-float")} style={float ? { animationDelay: `${-delay * 6}s` } : undefined}>
        {children}
      </div>
    </motion.div>
  );
}

type Slots = readonly [MediaSlot, MediaSlot, MediaSlot, MediaSlot];

/** Image showcase in one of five compositions. */
export function Showcase({ slots, variant, aside }: { slots: Slots; variant: ServiceDesign["gallery"]; aside?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { near, mid, far } = useLayers(ref);
  const [a, b, c, d] = slots;

  if (variant === "mosaic") {
    return (
      <div ref={ref} className="grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-5">
        <Layer y={far} className="col-span-2 md:col-span-7 md:row-span-2">
          <ImageFrame slot={a} ratio="aspect-[4/3] md:aspect-auto md:h-full md:min-h-[26rem]" sizes="(min-width: 768px) 58vw, 100vw" />
        </Layer>
        <Layer y={mid} className="md:col-span-5" delay={0.08}>
          <ImageFrame slot={b} ratio="aspect-[4/5] md:aspect-[16/11]" sizes="(min-width: 768px) 40vw, 50vw" />
        </Layer>
        <Layer y={near} className="md:col-span-5" delay={0.16}>
          <div className="grid h-full gap-4 md:grid-cols-2 md:gap-5">
            <ImageFrame slot={c} ratio="aspect-[4/5] md:aspect-square" sizes="(min-width: 768px) 20vw, 50vw" />
            <div className="hidden md:block">
              <ImageFrame slot={d} ratio="aspect-square" sizes="20vw" captionPosition="top" />
            </div>
          </div>
        </Layer>
      </div>
    );
  }

  if (variant === "stack") {
    return (
      <div ref={ref} className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>{aside}</div>
        <div className="relative mx-auto h-[22rem] w-full max-w-lg sm:h-[26rem]">
          <Layer y={far} className="absolute right-0 top-0 w-[78%]">
            <ImageFrame slot={a} ratio="aspect-[4/3]" />
          </Layer>
          <Layer y={mid} className="absolute bottom-0 left-0 w-[46%]" delay={0.1} float>
            <ImageFrame slot={b} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 22vw, 45vw" />
          </Layer>
          <Layer y={near} className="absolute bottom-[8%] right-[6%] w-[38%]" delay={0.2} float>
            <ImageFrame slot={c} ratio="aspect-square" sizes="(min-width: 1024px) 18vw, 38vw" captionPosition="top" />
          </Layer>
        </div>
      </div>
    );
  }

  if (variant === "filmstrip") {
    return (
      <div ref={ref} className="-mx-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:overflow-visible md:px-0">
        <div className="flex snap-x snap-mandatory gap-4 md:grid md:grid-cols-4 md:gap-5">
          {[a, b, c, d].map((s, i) => (
            <Layer key={s.id} y={i % 2 ? near : far} delay={i * 0.08} className={cn("w-[72%] shrink-0 snap-center sm:w-[45%] md:w-auto", i % 2 ? "md:mt-16" : "")}>
              <ImageFrame slot={s} ratio={i % 2 ? "aspect-[4/5]" : "aspect-[3/4]"} sizes="(min-width: 768px) 24vw, 72vw" />
            </Layer>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "editorial") {
    return (
      <div ref={ref}>
        <Layer y={far} className="relative">
          <ImageFrame slot={a} ratio="aspect-[4/3] sm:aspect-[21/9]" sizes="100vw" />
          {aside && (
            <div className="relative -mt-16 ml-auto mr-4 max-w-md sm:absolute sm:bottom-6 sm:right-6 sm:mt-0 sm:mr-0">
              <div className="glass-card bg-background/90 p-6">{aside}</div>
            </div>
          )}
        </Layer>
        <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
          {[b, c, d].map((s, i) => (
            <Layer key={s.id} y={i === 1 ? near : mid} delay={0.08 * i} className={cn(i === 2 && "col-span-2 md:col-span-1", i === 1 && "md:-mt-12")}>
              <ImageFrame slot={s} ratio={i === 2 ? "aspect-[16/9] md:aspect-[4/3]" : "aspect-[4/3]"} sizes="(min-width: 768px) 32vw, 50vw" />
            </Layer>
          ))}
        </div>
      </div>
    );
  }

  // duo
  return (
    <div ref={ref} className="relative grid gap-5 md:grid-cols-2">
      <Layer y={far}>
        <ImageFrame slot={a} ratio="aspect-[4/3]" sizes="(min-width: 768px) 48vw, 100vw" />
      </Layer>
      <Layer y={mid} delay={0.1} className="md:mt-20">
        <ImageFrame slot={d} ratio="aspect-[4/3]" sizes="(min-width: 768px) 48vw, 100vw" />
      </Layer>
      <div className="absolute left-1/2 top-1/2 hidden w-[22%] -translate-x-1/2 -translate-y-1/2 md:block">
        <Layer y={near} delay={0.2} float>
          <ImageFrame slot={b} ratio="aspect-[4/5]" sizes="22vw" captionPosition="top" />
        </Layer>
      </div>
    </div>
  );
}
