import type { NavLink } from "@/types";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://instastrategix.vercel.app").replace(/\/+$/, "");

export const siteConfig = {
  name: "Instastrategix",
  tagline: "Digital Marketing & AI Automation",
  description:
    "Instastrategix is a premium digital marketing and AI automation agency. We craft SEO, high-converting websites, and intelligent automation that scale brands.",
  /**
   * Canonical base URL (no trailing slash). Used for canonicals, JSON-LD,
   * sitemap.xml and robots.txt. Set NEXT_PUBLIC_SITE_URL when a custom domain
   * goes live; until then the Vercel URL is the live site.
   */
  url: SITE_URL,
  ogImage: `${SITE_URL}/og.png`,
  email: "instastrategix@gmail.com",
  /** Office address (also used in Organization JSON-LD). */
  address: {
    street: "Plot No. 263, Zone-II, behind Rajhansh Hotel, near Sargam Cinema, Maharana Pratap Nagar",
    locality: "Bhopal",
    region: "Madhya Pradesh",
    postalCode: "462016",
    country: "IN",
    /** One-line version for tight spaces. */
    short: "Zone-II, M.P. Nagar, Bhopal 462016",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Plot+No.+263%2C+Zone-II%2C+Maharana+Pratap+Nagar%2C+Bhopal%2C+Madhya+Pradesh+462016",
  },
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61553148242829",
    instagram: "https://www.instagram.com/the_i.x/",
    linkedin: "https://www.linkedin.com/in/instastrategix-ix/",
    x: "https://x.com/instastrategix",
    youtube: "https://www.youtube.com/@thei_ix",
    pinterest: "https://in.pinterest.com/instastrategix/",
    quora: "https://www.quora.com/profile/Ix-130",
  },
} as const;

export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  /** Opens the Resources mega menu: Tools, Portfolio, Blog, Digital Pulse, Industries. */
  { label: "Resources", href: "/resources" },
  { label: "Partners", href: "/partners" },
];

export const footerNav = {
  Services: [
    { label: "SEO & AI Search", href: "/services/seo" },
    { label: "Google Ads", href: "/services/google-ads" },
    { label: "Social Media", href: "/services/social-media" },
    { label: "Website Development", href: "/services/website-development" },
    { label: "AI Automation", href: "/services/ai-automation" },
    { label: "Lead Generation", href: "/services/lead-generation" },
    { label: "Brand Strategy", href: "/services/branding" },
    { label: "Growth Packages", href: "/services/growth-packages" },
    { label: "All services", href: "/services" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Partners", href: "/partners" },
    { label: "Careers", href: "/careers" },
    { label: "Talk to Sales", href: "/talk-to-sales" },
    { label: "Contact", href: "/contact" },
  ],
  Resources: [
    { label: "Blog", href: "/blog" },
    { label: "Digital Pulse", href: "/digital-pulse" },
    { label: "Free Tools", href: "/tools" },
    { label: "Industries", href: "/industries" },
    { label: "All resources", href: "/resources" },
  ],
  "Markets we serve": [
    { label: "United Kingdom", href: "/locations#uk" },
    { label: "United States", href: "/locations#usa" },
    { label: "India", href: "/locations#india" },
    { label: "Canada", href: "/locations#canada" },
    { label: "UAE", href: "/locations#uae" },
    { label: "All locations", href: "/locations" },
  ],
} satisfies Record<string, NavLink[]>;

export const legalNav: NavLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
  { label: "Refund", href: "/refund" },
];
