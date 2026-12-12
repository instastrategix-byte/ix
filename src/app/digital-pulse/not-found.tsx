import Link from "next/link";
import { Container } from "@/components/ui/container";
import { PULSE_CATEGORIES } from "@/content/pulse/taxonomy";

export default function PulseNotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center pb-24 pt-40 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Digital Pulse · 404</p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">We couldn&apos;t find that story</h1>
      <p className="mt-4 max-w-md text-muted-foreground">It may have moved or never existed. Try the front page or one of the sections below.</p>
      <Link href="/digital-pulse" className="mt-8 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background">Digital Pulse front page</Link>
      <ul className="mt-8 flex max-w-2xl flex-wrap justify-center gap-2">
        {PULSE_CATEGORIES.map((c) => (
          <li key={c.slug}>
            <Link href={`/digital-pulse/category/${c.slug}`} className="inline-flex rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground">{c.name}</Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
