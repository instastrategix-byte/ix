"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { Container } from "@/components/ui/container";

/** Error boundary for Digital Pulse routes. */
export default function PulseError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center pb-24 pt-40 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Digital Pulse</p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">This page didn&apos;t load</h1>
      <p className="mt-4 max-w-md text-muted-foreground">Something went wrong while loading this part of Digital Pulse. Try again, or head back to the front page.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background">
          <RotateCcw className="h-4 w-4" /> Try again
        </button>
        <Link href="/digital-pulse" className="rounded-full border border-border px-5 py-2.5 text-sm font-medium">Front page</Link>
      </div>
    </Container>
  );
}
