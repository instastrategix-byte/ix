import type { NavLink } from "@/types";

export const siteConfig = {
  name: "Instastrategix",
  tagline: "Digital Marketing & AI Automation",
  description:
    "Instastrategix is a premium digital marketing and AI automation agency. We craft SEO, high-converting websites, and intelligent automation that scale brands.",
  url: "https://instastrategix.com",
  ogImage: "https://instastrategix.com/og.png",
  email: "hello@instastrategix.com",
  phone: "+1 (555) 010-9000",
  whatsapp: "15550109000",
  socials: {
    x: "https://x.com/instastrategix",
    linkedin: "https://linkedin.com/company/instastrategix",
    instagram: "https://instagram.com/the_i.x",
    dribbble: "https://dribbble.com/instastrategix",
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
    { label: "Growth Packages", href: "/services/growth-packages" },
    { label: "Marketing Strategy", href: "/services/digital-marketing-strategy" },
    { label: "SEO", href: "/services/seo" },
    { label: "Google Ads", href: "/services/google-ads" },
    { label: "Meta Ads", href: "/services/meta-ads" },
    { label: "Website Development", href: "/services/website-development" },
    { label: "AI Automation", href: "/services/ai-automation" },
    { label: "All 12 services", href: "/services" },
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
  Locations: [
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
