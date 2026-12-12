import Link from "next/link";
import { Dribbble, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { footerNav, legalNav, siteConfig } from "@/constants/site";

function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.75 3h3.07l-6.71 7.67L22 21h-6.18l-4.84-6.33L5.44 21H2.37l7.18-8.2L2 3h6.34l4.37 5.78L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58l11.1 14.47Z" />
    </svg>
  );
}

const socials = [
  { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: Linkedin },
  { label: "Instagram", href: siteConfig.socials.instagram, icon: Instagram },
  { label: "X", href: siteConfig.socials.x, icon: XLogo },
  { label: "Dribbble", href: siteConfig.socials.dribbble, icon: Dribbble },
];

/**
 * Site footer: brand column plus four link columns, then a slim legal bar.
 * No call to action here: pages end with their own CTA section just above.
 */
export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-[#DEDEDE] dark:border-border dark:bg-muted/30">
      <Container className="pt-14 md:pt-16">
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,1.35fr)_repeat(4,minmax(0,1fr))]">
          {/* ---------- Brand ---------- */}
          <div className="max-w-sm">
            <Link href="/" className="font-display text-xl font-semibold tracking-tight">
              {siteConfig.name.toLowerCase()}
              <span className="text-muted-foreground">.</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Digital marketing and AI automation, planned as one growth system for businesses in the UK, USA, India, Canada and
              the UAE.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2.5 transition-colors hover:text-foreground">
                  <Mail className="h-4 w-4 text-icon" aria-hidden />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-foreground"
                >
                  <MessageCircle className="h-4 w-4 text-icon" aria-hidden />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
            <ul className="mt-6 flex gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-xl icon-tile text-icon transition-shadow duration-200 hover:shadow-glow"
                  >
                    <s.icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ---------- Link columns ---------- */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-4">
            {Object.entries(footerNav).map(([heading, links]) => (
              <div key={heading}>
                <h3 className="text-sm font-semibold">{heading}</h3>
                <ul className="mt-4 space-y-2.5">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* ---------- Legal bar ---------- */}
        <div className="mt-14 flex flex-col gap-4 border-t border-black/10 py-7 dark:border-border text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
