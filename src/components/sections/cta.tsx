import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

export function CTA({
  title = "Let's start designing your growth engine",
  description = "Want to see us transform your brand into a revenue machine? Send us a message — we reply within one business day.",
  primaryLabel = "Send a message",
  primaryHref = "/contact",
  secondaryLabel = "View pricing",
  secondaryHref = "/pricing",
  note,
  tone = "default",
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  note?: string;
  /** "brand": the deep steel-navy brand panel, dark in both themes. */
  tone?: "default" | "brand";
}) {
  const brand = tone === "brand";
  return (
    <section className="section-pad">
      <Container>
        <Reveal>
          <div
            className={cn(
              "relative overflow-hidden rounded-5xl px-8 py-16 md:px-16 md:py-24",
              brand ? "dark brand-panel text-foreground" : "bg-foreground text-background"
            )}
          >
            <div className="absolute inset-0 bg-grid-dark bg-[size:48px_48px] opacity-20" />
            <div
              aria-hidden
              className={cn("absolute -right-20 -top-20 h-80 w-80 rounded-full blur-3xl", brand ? "bg-btn-border/25" : "bg-background/10")}
            />
            <div className="relative max-w-2xl">
              <h2 className="text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                {title}
              </h2>
              <p className={cn("mt-4 text-base leading-relaxed md:text-lg", brand ? "text-foreground/70" : "text-background/70")}>
                {description}
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button
                  href={primaryHref}
                  size="lg"
                  variant={brand ? "primary" : "inverse"}
                >
                  {primaryLabel} <ArrowUpRight className="h-4 w-4" />
                </Button>
                <Button
                  href={secondaryHref}
                  size="lg"
                  variant={brand ? "outline" : "outline-inverse"}
                >
                  {secondaryLabel}
                </Button>
              </div>
              {note && (
                <p className={cn("mt-6 text-sm", brand ? "text-foreground/60" : "text-background/60")}>{note}</p>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
