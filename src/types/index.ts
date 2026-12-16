import type { LucideIcon } from "lucide-react";

export type NavLink = {
  label: string;
  href: string;
};

export type MegaMenuItem = {
  label: string;
  href: string;
  description: string;
  icon: LucideIcon;
};

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  features: string[];
};

export type ProcessStep = {
  index: string;
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type Value = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

export type TeamMember = {
  name: string;
  role: string;
  initials: string;
};

export type Project = {
  /** Case-study slug: the card links to /case-studies/<slug>. */
  slug: string;
  title: string;
  /** Filter groups the project appears under. */
  categories: string[];
  summary: string;
  tags: string[];
  image: string;
};

export type CaseStudy = {
  slug: string;
  client: string;
  /** Short label for cards, e.g. "Platform · Branding". */
  category: string;
  title: string;
  summary: string;
  industry: string;
  location: string;
  /** Live site. */
  url: string;
  /** What Instastrategix did on the project. */
  services: string[];
  /** Platform/stack where it is evident from the live site. */
  tech: string[];
  challenge: string;
  /** One entry per area of work. */
  approach: { title: string; description: string }[];
  /** Features and deliverables visible on the live site. */
  delivered: string[];
  images: {
    desktop: string;
    mobile: string;
    sections: { src: string; caption: string }[];
  };
};

export type PricingPlan = {
  /** Used in /contact?plan=<id> so the form knows which plan was chosen. */
  id: "starter" | "growth" | "scale";
  name: string;
  /** One line on who the plan suits. */
  bestFor: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

export type ComparisonRow = {
  feature: string;
  starter: boolean | string;
  growth: boolean | string;
  scale: boolean | string;
};

export type Industry = {
  slug: string;
  name: string;
  description: string;
  icon: LucideIcon;
  outcomes: string[];
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readingTime: string;
  /** Search terms for the blog explorer. */
  keywords?: string[];
};

export type Job = {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
};

export type Resource = {
  title: string;
  description: string;
  type: string;
  icon: LucideIcon;
  href: string;
};
