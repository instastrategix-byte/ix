import {
  Bot,
  Clapperboard,
  FileText,
  Filter,
  Globe,
  Megaphone,
  PenTool,
  Radio,
  Search,
  Share2,
  type LucideIcon,
} from "lucide-react";

/** Homepage "Our capabilities" (section 03). */
export type HomeCapability = {
  index: string;
  title: string;
  tagline: string;
  paragraphs: string[];
  capabilities: string[];
  cta: string;
  /** Service page where one exists; otherwise the enquiry form. */
  href: string;
  icon: LucideIcon;
};

export const homeCapabilities: HomeCapability[] = [
  {
    index: "01",
    title: "SEO & AI Search Visibility",
    tagline: "Be easier to find. Be worth discovering.",
    paragraphs: [
      "We improve how your business appears across search engines and emerging AI-powered discovery platforms.",
      "From technical SEO and keyword research to content strategy, on-page optimisation and authority building, we focus on helping the right people find relevant information about your business.",
      "Our approach also considers Answer Engine Optimisation (AEO) and Generative Engine Optimisation (GEO), supporting visibility across changing search experiences.",
    ],
    capabilities: ["Technical SEO", "On-page SEO", "Off-page SEO", "Local SEO", "Content optimisation", "AEO", "GEO", "Organic search strategy"],
    cta: "Explore SEO & Search Visibility",
    href: "/services/seo",
    icon: Search,
  },
  {
    index: "02",
    title: "Performance Marketing & Google Ads",
    tagline: "Put your marketing budget to work with a clear purpose.",
    paragraphs: [
      "Reach relevant audiences through thoughtfully planned paid campaigns.",
      "We manage Google Ads and paid media campaigns around your audience, commercial objectives, landing pages and measurable actions. We monitor performance, identify opportunities and make informed improvements as campaigns develop.",
    ],
    capabilities: ["Google Ads", "Search campaigns", "Display advertising", "Campaign strategy", "Conversion tracking", "Remarketing", "Performance reporting"],
    cta: "Explore Performance Marketing",
    href: "/services/google-ads",
    icon: Megaphone,
  },
  {
    index: "03",
    title: "Social Media Marketing",
    tagline: "Give your brand a consistent and recognisable voice.",
    paragraphs: [
      "Social media should do more than keep your accounts active. It should communicate what your business stands for and create meaningful connections with your audience.",
      "We develop social media strategies, creative content and platform-specific campaigns that bring consistency to your brand communication.",
    ],
    capabilities: ["Social media management", "Content planning", "Creative design", "Community engagement", "Short-form content", "Paid social campaigns"],
    cta: "Explore Social Media Marketing",
    href: "/services/social-media",
    icon: Share2,
  },
  {
    index: "04",
    title: "Video Editing & Content Production",
    tagline: "Turn good ideas into content people want to watch.",
    paragraphs: [
      "Video is one of the most versatile ways to communicate a message, explain a product or bring a brand to life.",
      "We provide professional video editing and content production support, shaping raw footage and creative ideas into polished content for digital platforms, marketing campaigns and business communication.",
    ],
    capabilities: ["Corporate video editing", "Promotional videos", "Social media videos", "Short-form content", "Reels", "Motion graphics", "Video post-production", "Content adaptation"],
    cta: "Explore Video & Content Production",
    href: "/contact#form",
    icon: Clapperboard,
  },
  {
    index: "05",
    title: "Broadcast & Media Services",
    tagline: "Professional media support, built around the final output.",
    paragraphs: [
      "We support broadcast and media requirements with a focus on quality, consistency and dependable production workflows.",
      "From video editing and post-production to preparing media for different formats and distribution channels, we help turn production requirements into professional outputs.",
    ],
    capabilities: ["Broadcast media support", "Video post-production", "Media editing", "Content preparation", "Digital media production workflows"],
    cta: "Explore Broadcast & Media Services",
    href: "/contact#form",
    icon: Radio,
  },
  {
    index: "06",
    title: "Website Design & Development",
    tagline: "A better digital experience starts with a better-built website.",
    paragraphs: [
      "Your website should explain your business clearly, work smoothly across devices and make it easy for visitors to take action.",
      "We design and develop modern websites that bring together thoughtful user experience, performance, accessibility and search-friendly technical foundations.",
      "From business websites to more advanced digital platforms, every build starts with understanding what the experience needs to achieve.",
    ],
    capabilities: ["Website design", "UI/UX", "Custom web development", "Business websites", "E-commerce development", "Landing pages", "CMS development", "Website performance and maintenance"],
    cta: "Explore Website Design & Development",
    href: "/services/website-development",
    icon: Globe,
  },
  {
    index: "07",
    title: "AI Automation & Intelligent Workflows",
    tagline: "Spend less time on repetitive work. Give your team more room to think.",
    paragraphs: [
      "Many business processes involve repetitive tasks: handling enquiries, updating records, organising information, sending follow-ups and moving data between systems.",
      "We build practical AI-powered workflows and automation systems that help businesses manage these processes more efficiently.",
      "From AI agents and lead qualification to CRM integrations and internal workflows, we design systems around real business requirements, with human oversight wherever decisions need attention.",
    ],
    capabilities: ["AI agents", "Workflow automation", "CRM automation", "Lead qualification", "AI-powered assistants", "System integrations", "Reporting automation", "Business process automation"],
    cta: "Explore AI Automation",
    href: "/services/ai-automation",
    icon: Bot,
  },
  {
    index: "08",
    title: "Lead Generation & Marketing Funnels",
    tagline: "Create a clearer journey from first interaction to enquiry.",
    paragraphs: [
      "Attracting attention is only part of the process. Your audience also needs a clear journey from discovering your business to understanding your offering and making an enquiry.",
      "We connect landing pages, marketing campaigns, content and follow-up journeys to create a more structured approach to lead generation.",
    ],
    capabilities: ["Lead generation strategy", "Landing pages", "Conversion optimisation", "Marketing funnels", "Enquiry forms", "CRM integration", "Lead nurturing"],
    cta: "Explore Lead Generation",
    href: "/services/lead-generation",
    icon: Filter,
  },
  {
    index: "09",
    title: "Brand Strategy & Identity",
    tagline: "Build a brand people recognise and remember.",
    paragraphs: [
      "A strong brand gives people a clearer understanding of who you are, what you offer and why it matters.",
      "We bring together positioning, messaging and visual direction to create a more consistent brand experience across your digital touchpoints.",
    ],
    capabilities: ["Brand strategy", "Brand positioning", "Visual identity", "Brand guidelines", "Creative direction", "Digital brand communication"],
    cta: "Explore Brand Strategy",
    href: "/services/branding",
    icon: PenTool,
  },
  {
    index: "10",
    title: "Content Marketing",
    tagline: "Useful content creates lasting visibility.",
    paragraphs: [
      "We develop content that answers real questions, explains complex subjects and helps your audience make informed decisions.",
      "From search-led articles and website copy to educational resources, our focus is on content with a clear purpose, a relevant audience and genuine value.",
    ],
    capabilities: ["Content strategy", "SEO content", "Website copywriting", "Blog writing", "Educational content", "Editorial planning"],
    cta: "Explore Content Marketing",
    href: "/services/content-marketing",
    icon: FileText,
  },
];

/** "Additional capabilities" line; href only where a page exists. */
export const additionalCapabilities: { label: string; href?: string }[] = [
  { label: "Local SEO", href: "/services/local-seo" },
  { label: "Email Marketing", href: "/services/email-marketing" },
  { label: "Ecommerce Growth", href: "/services/ecommerce" },
  { label: "Conversion Rate Optimisation" },
  { label: "Graphic Design" },
  { label: "Digital Strategy", href: "/services/digital-marketing-strategy" },
];
