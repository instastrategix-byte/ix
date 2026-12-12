import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import type { LegalDoc } from "@/data/legal";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <PageHero eyebrow={`Updated ${doc.updated}`} title={doc.title} description={doc.intro} />
      <Container className="max-w-3xl pb-24">
        <div className="space-y-10">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold md:text-2xl">{section.heading}</h2>
              <div className="mt-3 space-y-4 leading-relaxed text-muted-foreground">
                {section.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
