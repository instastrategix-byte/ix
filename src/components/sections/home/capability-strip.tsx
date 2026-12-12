import { Container } from "@/components/ui/container";
import { capabilityChips } from "@/data/home";

export function CapabilityStrip() {
  const loop = [...capabilityChips, ...capabilityChips];
  return (
    <section className="border-y border-border py-10">
      <Container>
        <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          What we build, in one line
        </p>
        <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-16">
            {loop.map((chip, i) => (
              <span
                key={`${chip}-${i}`}
                className="whitespace-nowrap font-display text-xl font-semibold text-muted-foreground/70"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
