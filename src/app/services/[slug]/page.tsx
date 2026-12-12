import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { getServiceDetail } from "@/content/services";
import { siteConfig } from "@/constants/site";
import { breadcrumbSchema, buildMetadata, jsonLd } from "@/lib/seo";
import { ServicePage } from "@/components/sections/services/service-page";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const detail = getServiceDetail(params.slug);
  if (!detail) return buildMetadata({ title: "Service" });
  return buildMetadata({
    // Absolute, like blog titles: metaTitle is written to fit ~60 characters on its own.
    title: detail.metaTitle,
    absoluteTitle: true,
    path: `/services/${detail.slug}`,
    description: detail.metaDescription,
  });
}

export default function ServiceDetailPage({ params }: Params) {
  const service = services.find((s) => s.slug === params.slug);
  const detail = getServiceDetail(params.slug);
  if (!service || !detail) notFound();

  const url = `${siteConfig.url}/services/${service.slug}`;
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    serviceType: service.title,
    description: detail.metaDescription,
    url,
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.title} engagements`,
      itemListElement: detail.engagements.map((e) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: e.name, description: e.description },
      })),
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: detail.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  const crumbsLd = breadcrumbSchema([
    { label: "Services", href: "/services" },
    { label: service.title, href: `/services/${service.slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(crumbsLd)} />
      <ServicePage service={service} detail={detail} />
    </>
  );
}
