/**
 * Image slots for the service-page showcase sections: one place to swap in
 * real photography.
 *
 * To add an image:
 *   1. Put the file in /public/images/services/<slug>/ (e.g. seo/workshop.jpg).
 *   2. Set `src` on the matching slot below, e.g. "/images/services/seo/workshop.jpg".
 *   3. Check the `alt` text still describes the photo.
 *
 * Until `src` is set, the slot renders a branded placeholder frame, so the
 * layout never shifts when real images arrive. Recommended sizes: 1600×1200
 * for "landscape", 1200×1500 for "portrait", 1400×1400 for "square".
 */

export type MediaSlot = {
  id: string;
  /** Public path or remote URL. null renders the placeholder frame. */
  src: string | null;
  alt: string;
  /** Short visible caption under or over the frame. */
  caption: string;
  ratio: "landscape" | "portrait" | "square";
};

type Slots = [MediaSlot, MediaSlot, MediaSlot, MediaSlot];

const slot = (id: string, caption: string, alt: string, ratio: MediaSlot["ratio"]): MediaSlot => ({
  id,
  src: null,
  alt,
  caption,
  ratio,
});

export const serviceMedia: Record<string, Slots> = {
  "digital-marketing-strategy": [
    slot("workshop", "Strategy workshop", "Strategy workshop with the client team around a planning wall", "landscape"),
    slot("research", "Audience research", "Notes and audience research laid out on a desk", "portrait"),
    slot("roadmap", "Channel roadmap", "A channel roadmap being reviewed on screen", "square"),
    slot("review", "Quarterly review", "Team reviewing performance in a quarterly session", "landscape"),
  ],
  seo: [
    slot("audit", "Technical audit", "Technical SEO audit open on a laptop", "landscape"),
    slot("research", "Keyword research", "Keyword research spreadsheet and search results", "portrait"),
    slot("content", "Content planning", "Content plan mapped to search intent", "square"),
    slot("report", "Search reporting", "Search Console report reviewed with the client", "landscape"),
  ],
  "local-seo": [
    slot("storefront", "Your location", "Exterior of a local business storefront", "landscape"),
    slot("profile", "Business Profile", "Google Business Profile being updated on a phone", "portrait"),
    slot("reviews", "Customer reviews", "Customer leaving a review after a visit", "square"),
    slot("team", "Local team", "Local business team at work", "landscape"),
  ],
  "geo-ai-search": [
    slot("assistant", "AI answers", "AI assistant answering a buyer question on screen", "landscape"),
    slot("entities", "Entity mapping", "Diagram of brand entities and topics", "portrait"),
    slot("content", "Answer-ready content", "Structured page content being edited", "square"),
    slot("tracking", "Citation tracking", "Report showing where the brand is cited", "landscape"),
  ],
  "google-ads": [
    slot("dashboard", "Campaign dashboard", "Google Ads campaign dashboard on a monitor", "landscape"),
    slot("search", "Search ads", "Search results page with sponsored listings on a phone", "portrait"),
    slot("landing", "Landing pages", "Landing page design under review", "square"),
    slot("tracking", "Conversion tracking", "Conversion tracking set-up in Tag Manager", "landscape"),
  ],
  "meta-ads": [
    slot("creative", "Ad creative", "Short-form ad creative shown on a phone", "portrait"),
    slot("shoot", "Creative production", "Content shoot for paid social creative", "landscape"),
    slot("variants", "Creative variants", "Several ad variations laid out side by side", "square"),
    slot("manager", "Ads Manager", "Meta Ads Manager reporting view", "landscape"),
  ],
  "social-media": [
    slot("feed", "Social feed", "Branded social feed on a phone", "portrait"),
    slot("production", "Content production", "Behind the scenes of a social content shoot", "landscape"),
    slot("calendar", "Content calendar", "Monthly social content calendar", "square"),
    slot("community", "Community", "Replying to comments and messages", "landscape"),
  ],
  "content-marketing": [
    slot("editorial", "Editorial planning", "Editorial calendar and article briefs", "landscape"),
    slot("writing", "Writing and editing", "Writer editing a long-form guide", "portrait"),
    slot("article", "Published guide", "Published article open on a tablet", "square"),
    slot("distribution", "Distribution", "Content shared across email and social", "landscape"),
  ],
  "website-development": [
    slot("desktop", "Desktop build", "Website shown on a desktop monitor", "landscape"),
    slot("mobile", "Mobile experience", "Website open on a phone", "portrait"),
    slot("design", "Design system", "Interface components and design system", "square"),
    slot("code", "Development", "Developer working on the site's code", "landscape"),
  ],
  "ai-automation": [
    slot("workflow", "Workflow design", "Automation workflow mapped on screen", "landscape"),
    slot("agent", "AI agent", "AI agent handling an enquiry in a chat window", "portrait"),
    slot("review", "Human review", "Team member approving an automated step", "square"),
    slot("systems", "Connected systems", "CRM and inbox connected in one view", "landscape"),
  ],
  "lead-generation": [
    slot("landing", "Landing page", "High-intent landing page on a laptop", "landscape"),
    slot("form", "Enquiry form", "Short enquiry form on a phone", "portrait"),
    slot("crm", "CRM pipeline", "New leads arriving in a CRM pipeline", "square"),
    slot("sales", "Sales handover", "Sales team calling a qualified lead", "landscape"),
  ],
  "marketing-funnels": [
    slot("journey", "Journey mapping", "Customer journey mapped on a whiteboard", "landscape"),
    slot("test", "A/B testing", "Two page variants compared side by side", "portrait"),
    slot("nurture", "Nurture sequence", "Email nurture sequence in an automation tool", "square"),
    slot("analytics", "Funnel analytics", "Funnel report in an analytics dashboard", "landscape"),
  ],
  ecommerce: [
    slot("store", "Storefront", "Online storefront on a laptop", "landscape"),
    slot("product", "Product page", "Product page on a phone", "portrait"),
    slot("packing", "Fulfilment", "Orders being packed for dispatch", "square"),
    slot("reporting", "Revenue reporting", "Ecommerce reporting dashboard", "landscape"),
  ],
  branding: [
    slot("identity", "Identity system", "Brand identity applied across materials", "landscape"),
    slot("type", "Typography", "Typography and colour specimen", "portrait"),
    slot("stationery", "Applications", "Brand applied to stationery and packaging", "square"),
    slot("guidelines", "Guidelines", "Brand guidelines document", "landscape"),
  ],
  "email-marketing": [
    slot("inbox", "Inbox", "Branded email open in an inbox", "portrait"),
    slot("flows", "Lifecycle flows", "Email automation flow in the platform", "landscape"),
    slot("design", "Email design", "Email template designs", "square"),
    slot("reporting", "Reporting", "Email performance report", "landscape"),
  ],
};

export function getServiceMedia(slug: string): Slots | undefined {
  return serviceMedia[slug];
}
