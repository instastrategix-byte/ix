import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { FAQ } from "@/components/shared/faq";
import { homeFaqs } from "@/data/home";

/** 12 — frequently asked questions. FAQPage JSON-LD is emitted by the page. */
export function HomeFAQ() {
  return (
    <Section id="faq">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions." />
          <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">
            Can&apos;t find what you&apos;re looking for? Tell us about your project and we&apos;ll answer directly.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/contact#form" variant="outline">
              Ask a question <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Button>
          </div>
        </div>
        <FAQ items={homeFaqs} />
      </div>
    </Section>
  );
}
