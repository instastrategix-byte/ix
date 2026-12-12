import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "./reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  size = "default",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** compact: smaller title and description, for dense long-form pages. */
  size?: "default" | "compact";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <Badge className={align === "center" ? "mx-auto" : ""}>{eyebrow}</Badge>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2
          className={cn(
            "text-balance font-semibold tracking-tight text-gradient",
            size === "compact" ? "mt-5 text-[1.625rem] leading-[1.15] sm:text-[1.875rem] md:text-[2.125rem]" : "mt-6 text-3xl sm:text-4xl md:text-5xl"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className={cn("mt-4 leading-relaxed text-muted-foreground", size === "compact" ? "text-[0.9375rem] md:text-base" : "text-base md:text-lg")}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
