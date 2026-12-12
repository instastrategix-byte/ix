import type { Metadata } from "next";
import { siteConfig } from "@/constants/site";

/** Build page metadata with sane Open Graph + Twitter defaults. */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  keywords,
  absoluteTitle = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
  /** Use `title` as-is, without appending the site name. */
  absoluteTitle?: boolean;
} = {}): Metadata {
  const fullTitle = title
    ? absoluteTitle
      ? title
      : `${title} — ${siteConfig.name}`
    : `${siteConfig.name} — ${siteConfig.tagline}`;
  const url = `${siteConfig.url}${path}`;

  return {
    title: fullTitle,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [siteConfig.ogImage],
    },
  };
}

/** JSON-LD BreadcrumbList. `items` excludes Home, which is added first. */
export function breadcrumbSchema(items: { label: string; href: string }[]) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: `${siteConfig.url}${item.href === "/" ? "" : item.href}`,
    })),
  };
}

/** Serialise JSON-LD for a <script> tag, escaping "<" to prevent breaking out. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

/** JSON-LD Organization schema for the site root. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.locality,
    addressRegion: siteConfig.address.region,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.country,
  },
  sameAs: Object.values(siteConfig.socials),
};
