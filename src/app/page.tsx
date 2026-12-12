import type { Metadata } from "next";
import { siteConfig } from "@/constants/site";
import { Hero } from "@/components/sections/home/hero";
import { CapabilityStrip } from "@/components/sections/home/capability-strip";
import { TheShift } from "@/components/sections/home/the-shift";
import { OurApproach } from "@/components/sections/home/our-approach";
import { WhatWeDeliver } from "@/components/sections/home/what-we-deliver";
import { BeyondChatbots } from "@/components/sections/home/beyond-chatbots";
import { TheSystem } from "@/components/sections/home/the-system";
import { WhatThisCanMean } from "@/components/sections/home/what-this-can-mean";
import { ResponsibleAI } from "@/components/sections/home/responsible-ai";
import { WhatWeShare } from "@/components/sections/home/what-we-share";
import { BuildAndCreate } from "@/components/sections/home/build-and-create";
import { CTA } from "@/components/sections/cta";
import { services } from "@/data/services";
import { jsonLd } from "@/lib/seo";

const HOME_TITLE = "Digital Marketing & AI Automation Agency | Instastrategix";
const HOME_DESCRIPTION =
  "Grow your business with SEO, Google Ads, social media, web development, video production and intelligent AI automation from Instastrategix.";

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
  knowsAbout: ["Digital marketing", "Search engine optimisation", "AI search visibility", "Google Ads", "Social media marketing", "Video editing", "Broadcast media", "Website development", "AI automation", "Lead generation", "Brand strategy", "Content marketing"],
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
      <WhatWeDeliver />
      <TheSystem />
      <BeyondChatbots />
      <ResponsibleAI />
      <BuildAndCreate />
      <OurApproach />
      <WhatThisCanMean />
      <WhatWeShare />
      <CTA
        eyebrow="Let's build something meaningful"
        title="Ready to Take Your Business Further?"
        description="Whether you're improving your digital presence, planning a new website, developing a creative project or exploring what AI automation could do for your operations, let's start with a conversation. Tell us what you're working towards. We'll help you understand the opportunities, establish the priorities and identify a practical way to move forward."
        primaryLabel="Start a Project"
        primaryHref="/contact#form"
        secondaryLabel="Contact Instastrategix"
        secondaryHref="/contact"
        tone="brand"
        note="Have a larger requirement or a project that brings several capabilities together? Tell us about it. We're happy to discuss the bigger picture."
        signoff={{ name: "INSTASTRATEGIX", line: "Digital Growth, Redefined." }}
      />
    </>
  );
}
