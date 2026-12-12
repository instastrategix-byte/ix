/**
 * Registry of long-form service page content. Add a file per service in this
 * folder and import it here; the test suite checks the two stay in step.
 */
import type { ServiceDetail } from "./types";
import { service as seo } from "./seo";
import { service as websiteDevelopment } from "./website-development";
import { service as aiAutomation } from "./ai-automation";
import { service as googleAds } from "./google-ads";
import { service as ecommerce } from "./ecommerce";
import { service as localSeo } from "./local-seo";
import { service as branding } from "./branding";
import { service as emailMarketing } from "./email-marketing";
import { service as digitalMarketingStrategy } from "./digital-marketing-strategy";
import { service as geoAiSearch } from "./geo-ai-search";
import { service as metaAds } from "./meta-ads";
import { service as socialMedia } from "./social-media";
import { service as contentMarketing } from "./content-marketing";
import { service as leadGeneration } from "./lead-generation";
import { service as marketingFunnels } from "./marketing-funnels";

export const serviceDetails: ServiceDetail[] = [
  seo,
  websiteDevelopment,
  aiAutomation,
  googleAds,
  ecommerce,
  localSeo,
  branding,
  emailMarketing,
  digitalMarketingStrategy,
  geoAiSearch,
  metaAds,
  socialMedia,
  contentMarketing,
  leadGeneration,
  marketingFunnels,
];

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return serviceDetails.find((s) => s.slug === slug);
}
