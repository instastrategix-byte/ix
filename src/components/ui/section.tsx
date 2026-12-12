import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Container } from "./container";

export function Section({
  children,
  className,
  containerClassName,
  id,
}: {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("section-pad relative", className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
