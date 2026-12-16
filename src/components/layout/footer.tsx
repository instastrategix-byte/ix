import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { socialLinks } from "@/components/shared/social-links";
import { CookieSettingsLink } from "@/components/layout/cookie-settings-link";
import { Container } from "@/components/ui/container";
import { footerNav, legalNav, siteConfig } from "@/constants/site";

/**
 * Site footer: brand column plus four link columns, then a slim legal bar.
 * No call to action here: pages end with their own CTA section just above.
 */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-black/10 bg-[#DEDEDE]">
      <Container className="pt-14 md:pt-16">
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-[minmax(0,1.3fr)_repeat(4,minmax(0,1fr))]">
          {/* ---------- Brand ---------- */}
          <div className="max-w-sm">
            <Link href="/" className="font-display text-xl font-semibold tracking-tight">
              {siteConfig.name.toLowerCase()}
              <span className="text-[#35B4DE]">.</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Digital marketing, creative production, web development and AI automation, planned as one growth system.
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="group inline-flex items-center gap-2.5 text-foreground/80 transition-colors hover:text-foreground">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/70 text-icon">
                    <Mail className="h-4 w-4" aria-hidden />
                  </span>
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${siteConfig.address.street}, ${siteConfig.address.locality}, ${siteConfig.address.region} ${siteConfig.address.postalCode}`}
                  className="group inline-flex items-center gap-2.5 text-foreground/80 transition-colors hover:text-foreground"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/70 text-icon">
                    <MapPin className="h-4 w-4" aria-hidden />
                  </span>
                  <span>
                    {siteConfig.address.short}, India
                    <span className="block text-xs text-muted-foreground">Remote work with clients abroad</span>
                  </span>
                </a>
              </li>
            </ul>

            <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Social media">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.name} on ${s.label}`}
                    title={s.label}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/60 text-foreground/70 transition-colors duration-200 hover:border-btn-border hover:bg-white hover:text-foreground"
                  >
                    <s.icon className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ---------- Link columns ---------- */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-4">
            {Object.entries(footerNav).map(([heading, links]) => (
              <div key={heading}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">{heading}</h3>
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
        <div className="mt-14 flex flex-col gap-4 border-t border-black/10 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved. <span className="hidden md:inline">· Digital Growth, Redefined.</span>
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsLink className="transition-colors hover:text-foreground" />
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
