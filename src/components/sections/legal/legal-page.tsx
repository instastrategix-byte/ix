import Link from "next/link";
import type { ReactNode } from "react";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import type { LegalDoc } from "@/data/legal";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const linkClass = "text-foreground underline underline-offset-2 hover:text-btn-border";

/** Renders "[label](url)" inside a paragraph as a link; everything else stays plain text. */
function withLinks(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const [whole, label, href] = m;
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    out.push(
      href.startsWith("/") ? (
        <Link key={at} href={href} className={linkClass}>
          {label}
        </Link>
      ) : (
        <a
          key={at}
          href={href}
          className={linkClass}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {label}
        </a>
      ),
    );
    last = at + whole.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <PageHero
        eyebrow={`Updated ${doc.updated}`}
        title={doc.title}
        description={doc.intro.replace(LINK, "$1")}
      />
      <Container className="max-w-3xl pb-24">
        <div className="space-y-10">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold md:text-2xl">{section.heading}</h2>
              <div className="mt-3 space-y-4 leading-relaxed text-muted-foreground">
                {section.body.map((paragraph, i) => (
                  <p key={i}>{withLinks(paragraph)}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
