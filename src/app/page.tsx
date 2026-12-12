import type { Metadata } from "next";
import { siteConfig } from "@/constants/site";
import { Hero } from "@/components/sections/home/hero";
import { CapabilityStrip } from "@/components/sections/home/capability-strip";
import { TheShift } from "@/components/sections/home/the-shift";
import { SystemShowcase } from "@/components/sections/home/system-showcase";
import { OurApproach } from "@/components/sections/home/our-approach";
import { WhatWeDeliver } from "@/components/sections/home/what-we-deliver";
import { BeyondChatbots } from "@/components/sections/home/beyond-chatbots";
import { TheSystem } from "@/components/sections/home/the-system";
import { WhatThisCanMean } from "@/components/sections/home/what-this-can-mean";
import { ResponsibleAI } from "@/components/sections/home/responsible-ai";
import { WhatWeShare } from "@/components/sections/home/what-we-share";
import { CTA } from "@/components/sections/cta";
import { services } from "@/data/services";
import { jsonLd } from "@/lib/seo";

const HOME_TITLE = "Digital Marketing & AI Automation Agency | Instastrategix";
const HOME_DESCRIPTION =
  "Grow your business with Instastrategix: SEO, Google Ads, social media, website development and AI automation, planned and delivered by one team.";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: siteConfig.url },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [siteConfig.ogImage],
  },
};

/** Links the organisation to each service page it offers. */
const homeSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  description: HOME_DESCRIPTION,
  knowsAbout: ["Digital marketing", "Search engine optimisation", "Google Ads", "Social media marketing", "Website development", "AI automation", "Lead generation", "Brand strategy"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital marketing and AI automation services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, url: `${siteConfig.url}/services/${s.slug}` },
    })),
  },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(homeSchema)} />
      <Hero />
      <CapabilityStrip />
      <TheShift />
      <SystemShowcase />
      <OurApproach />
      <WhatWeDeliver />
      <BeyondChatbots />
      <TheSystem />
      <WhatThisCanMean />
      <ResponsibleAI />
      <WhatWeShare />
      <CTA
        title="Ready to Build What's Next?"
        description="Let's turn your business goals into a smarter digital growth strategy."
        primaryLabel="Let's Talk"
        primaryHref="/contact"
        secondaryLabel="Explore Our Services"
        secondaryHref="/services"
        tone="brand"
        note="Tell us where you are and what you want to change. We reply within one business day with practical next steps."
      />
    </>
  );
}
