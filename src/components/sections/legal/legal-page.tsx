import Link from "next/link";
import type { ReactNode } from "react";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import type { LegalDoc } from "@/data/legal";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const linkClass = "text-foreground underline underline-offset-2 hover:text-btn-border";

/** "Google Ads Settings" + https://adssettings.google.com -> "Google Ads Settings (adssettings.google.com)". */
function plainAddress(label: string, href: string): string {
  let host = href;
  try {
    const u = new URL(href);
    host = (u.host + (u.pathname === "/" ? "" : u.pathname)).replace(/^www\./, "").replace(/\/$/, "");
  } catch {
    /* keep href */
  }
  const bare = label.toLowerCase().replace(/^www\./, "");
  return bare === host.toLowerCase() || bare.startsWith(host.toLowerCase()) ? label : `${label} (${host})`;
}

/**
 * Renders "[label](url)" inside a paragraph. Our own pages (/path) and our
 * email (mailto:) are links. Other websites are not linked: the label is shown
 * with the address in plain text (e.g. "Google Ads Settings (adssettings.google.com)"),
 * so visitors still know where to go, as Google's AdSense policy requires.
 */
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
      ) : href.startsWith("mailto:") ? (
        <a key={at} href={href} className={linkClass}>
          {label}
        </a>
      ) : (
        <span key={at} className="text-foreground">
          {plainAddress(label, href)}
        </span>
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
