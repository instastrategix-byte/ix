import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden">
      <GradientBackdrop />
      <Container className="text-center">
        <p className="font-display text-8xl font-semibold text-gradient md:text-9xl">404</p>
        <h1 className="mt-4 text-2xl font-semibold md:text-3xl">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/">Back home</Button>
          <Button href="/contact" variant="outline">
            Contact us
          </Button>
        </div>
      </Container>
    </section>
  );
}
