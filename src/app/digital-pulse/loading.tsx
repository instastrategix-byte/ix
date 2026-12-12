import { Container } from "@/components/ui/container";

/** Skeleton shown while a Digital Pulse route streams in. */
export default function PulseLoading() {
  return (
    <div role="status" aria-label="Loading Digital Pulse" className="animate-pulse pb-24 pt-32 md:pt-40">
      <Container>
        <div className="h-4 w-48 rounded-full bg-muted" />
        <div className="mt-8 h-3 w-full rounded-full bg-muted" />
        <div className="mt-10 h-24 w-3/4 rounded-3xl bg-muted md:h-40" />
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="aspect-[16/9] rounded-4xl bg-muted" />
            <div className="mt-6 h-8 w-5/6 rounded-xl bg-muted" />
            <div className="mt-3 h-4 w-2/3 rounded-full bg-muted" />
          </div>
          <div className="space-y-6 lg:col-span-4">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="flex gap-4">
                <div className="h-20 w-28 rounded-2xl bg-muted" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-1/3 rounded-full bg-muted" />
                  <div className="h-4 w-full rounded-full bg-muted" />
                  <div className="h-4 w-2/3 rounded-full bg-muted" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
