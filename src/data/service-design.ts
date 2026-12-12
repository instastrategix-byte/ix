/**
 * Art direction for each /services/[slug] page. The page template reads this
 * to pick a hero composition, a motion graphic and section layouts, so no two
 * service pages share the same arrangement.
 *
 * Images for the showcase sections live in ./service-media.ts.
 */

export type ArtKey =
  | "strategy"
  | "seo"
  | "local"
  | "geo"
  | "ads"
  | "meta"
  | "social"
  | "content"
  | "web"
  | "automation"
  | "leads"
  | "funnel"
  | "orbit";

export type ServiceDesign = {
  /** Small label above the headline. */
  kicker: string;
  /** Heading for the image showcase section. */
  showcase: string;
  /**
   * split: copy left, art right.
   * split-reverse: art left, copy right.
   * stacked: centred copy, wide art underneath.
   * editorial: oversized headline across the page, art and facts below.
   */
  hero: "split" | "split-reverse" | "stacked" | "editorial";
  art: ArtKey;
  /** Image showcase composition. */
  gallery: "mosaic" | "stack" | "filmstrip" | "editorial" | "duo";
  /** What's-included layout. */
  deliverables: "bento" | "index" | "rail";
  /** Process layout. */
  process: "timeline" | "steps";
};

export const serviceDesigns: Record<string, ServiceDesign> = {
  "digital-marketing-strategy": {
    kicker: "Strategy layers",
    showcase: "Strategy you can see on the wall",
    hero: "editorial",
    art: "strategy",
    gallery: "editorial",
    deliverables: "index",
    process: "steps",
  },
  seo: {
    kicker: "Search visibility",
    showcase: "Search work, up close",
    hero: "split",
    art: "seo",
    gallery: "mosaic",
    deliverables: "bento",
    process: "timeline",
  },
  "local-seo": {
    kicker: "Local visibility",
    showcase: "Visible where your customers are",
    hero: "split-reverse",
    art: "local",
    gallery: "duo",
    deliverables: "rail",
    process: "steps",
  },
  "geo-ai-search": {
    kicker: "AI search",
    showcase: "Built to be found, understood and cited",
    hero: "stacked",
    art: "geo",
    gallery: "stack",
    deliverables: "index",
    process: "timeline",
  },
  "google-ads": {
    kicker: "Paid search",
    showcase: "Campaigns, landing pages and tracking",
    hero: "split",
    art: "ads",
    gallery: "filmstrip",
    deliverables: "rail",
    process: "timeline",
  },
  "meta-ads": {
    kicker: "Paid social",
    showcase: "Creative first, then scale",
    hero: "split-reverse",
    art: "meta",
    gallery: "stack",
    deliverables: "bento",
    process: "steps",
  },
  "social-media": {
    kicker: "Social content",
    showcase: "Content that keeps showing up",
    hero: "split",
    art: "social",
    gallery: "filmstrip",
    deliverables: "index",
    process: "steps",
  },
  "content-marketing": {
    kicker: "Editorial",
    showcase: "From brief to published guide",
    hero: "editorial",
    art: "content",
    gallery: "mosaic",
    deliverables: "rail",
    process: "timeline",
  },
  "website-development": {
    kicker: "Build",
    showcase: "Designed, built and measured",
    hero: "stacked",
    art: "web",
    gallery: "duo",
    deliverables: "bento",
    process: "steps",
  },
  "ai-automation": {
    kicker: "Automation",
    showcase: "Automation with people in control",
    hero: "split-reverse",
    art: "automation",
    gallery: "editorial",
    deliverables: "rail",
    process: "timeline",
  },
  "lead-generation": {
    kicker: "Lead flow",
    showcase: "From first click to sales call",
    hero: "split",
    art: "leads",
    gallery: "stack",
    deliverables: "index",
    process: "timeline",
  },
  "marketing-funnels": {
    kicker: "Conversion",
    showcase: "Every step, tested",
    hero: "stacked",
    art: "funnel",
    gallery: "mosaic",
    deliverables: "bento",
    process: "steps",
  },
  ecommerce: {
    kicker: "Commerce",
    showcase: "Storefront to dispatch",
    hero: "split",
    art: "orbit",
    gallery: "duo",
    deliverables: "bento",
    process: "timeline",
  },
  branding: {
    kicker: "Identity",
    showcase: "Identity in use",
    hero: "editorial",
    art: "orbit",
    gallery: "editorial",
    deliverables: "index",
    process: "steps",
  },
  "email-marketing": {
    kicker: "Lifecycle",
    showcase: "Lifecycle email in practice",
    hero: "split-reverse",
    art: "orbit",
    gallery: "filmstrip",
    deliverables: "rail",
    process: "timeline",
  },
};

export const defaultDesign: ServiceDesign = {
  kicker: "Service",
  showcase: "The work, up close",
  hero: "split",
  art: "orbit",
  gallery: "mosaic",
  deliverables: "bento",
  process: "timeline",
};

export function getServiceDesign(slug: string): ServiceDesign {
  return serviceDesigns[slug] ?? defaultDesign;
}
