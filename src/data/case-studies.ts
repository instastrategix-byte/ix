import type { CaseStudy } from "@/types";

/**
 * Real client projects. Every statement here describes the work or what is
 * visible on the live site: no metrics are published until they are verified.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "elvora-private-network",
    client: "ELVORA",
    category: "Platform · Branding",
    title: "ELVORA: a private network and luxury marketplace, from brand to platform",
    summary:
      "We created the ELVORA brand and designed and built its platform: a members-by-review network for founders, executives and public figures, with a curated luxury marketplace.",
    industry: "Private membership network & luxury marketplace",
    location: "International (USD and INR pricing)",
    url: "https://elv0ra.vercel.app/",
    services: ["Branding", "UI/UX design", "Web development", "SEO & content", "Social media & launch"],
    tech: ["Next.js", "Vercel"],
    challenge:
      "ELVORA set out to bring founders, executives, public figures and luxury businesses into one private network. It had to feel exclusive and trustworthy from the first screen, while supporting membership applications, verification, paid plans, private messaging and a marketplace for hotels, villas, yachts, private aviation and experiences.",
    approach: [
      {
        title: "Brand identity",
        description:
          "A spaced wordmark with a gold full stop, an ivory and champagne-gold palette and dusk-lit editorial imagery that signal discretion rather than flash.",
      },
      {
        title: "Product & UX design",
        description:
          "Membership by review: apply or accept an invitation, then review and optional verification. Members control who can message them, and badges are earned through independent checks, never bought.",
      },
      {
        title: "Platform development",
        description:
          "Built on Next.js and deployed on Vercel: sign-up and sign-in, tiered plans with monthly and yearly billing, a marketplace with category filters and location search, and clearly labelled sponsored placements for advertisers.",
      },
      {
        title: "SEO, content & launch",
        description:
          "A Guides section for search-led content, on-page SEO across public pages, and social media and launch marketing to bring in the first members and businesses.",
      },
    ],
    delivered: [
      "Brand identity and visual language",
      "Membership application and invitation flow",
      "Five membership tiers, from free Member to Luxury Business and Advertiser",
      "Curated luxury marketplace with category filters and search",
      "Verification badges based on independent review",
      "Privacy-first messaging controls",
      "Light and dark themes",
      "Guides (blog) for SEO and education",
    ],
    images: {
      desktop: "/images/case-studies/elvora-private-network/desktop.jpg",
      mobile: "/images/case-studies/elvora-private-network/mobile.jpg",
      sections: [
        { src: "/images/case-studies/elvora-private-network/section-1.jpg", caption: "Value pillars and the curated marketplace" },
        { src: "/images/case-studies/elvora-private-network/section-2.jpg", caption: "Marketplace categories and how membership works" },
      ],
    },
  },
  {
    slug: "indo-american-business-chamber",
    client: "Indo-American Business Chamber of SME",
    category: "Website · SEO · Social",
    title: "Indo-American Business Chamber: a website and promotion that keep an international chamber current",
    summary:
      "Website design and development, SEO, social media and ongoing content for the Indo American Friends Group, a not-for-profit business chamber connecting Indian SMEs with international partners.",
    industry: "Business chamber & not-for-profit association",
    location: "New Delhi, India and USA",
    url: "https://indoamericanchamber.us/",
    services: ["Website design & development", "SEO", "Social media & event promotion", "Maintenance & content"],
    tech: ["WordPress"],
    challenge:
      "The chamber runs chapters, delegations, award ceremonies and events across several countries, and has years of photographs and press coverage. Its website has to stay current with upcoming and past events, explain membership clearly and give members, partners and officials one place to follow the chamber's work.",
    approach: [
      {
        title: "Website design & development",
        description:
          "A WordPress site organised around how visitors look for the chamber: About (chairman's message, board, gallery, testimonials, press), The Chamber (affiliates, awards, membership, services), Events, Blogs and Contact.",
      },
      {
        title: "SEO",
        description:
          "Search optimisation for the chamber's name, programmes and events, so people looking for Indo-American SME networking and the chamber's awards can find it.",
      },
      {
        title: "Social media & event promotion",
        description:
          "Promotion of foundation days, award calls, delegations and international events across the chamber's social channels, linked back to the site.",
      },
      {
        title: "Maintenance & content",
        description:
          "Ongoing updates: new event listings, photo and video highlights, gallery albums, blog posts and press features.",
      },
    ],
    delivered: [
      "WordPress website with clear navigation for a large organisation",
      "Upcoming and past event listings",
      "Photo and video highlights from international events",
      "Membership information with downloadable application forms",
      "Gallery, testimonials and press coverage pages",
      "Newsletter sign-up and contact form",
      "Social media and event promotion",
      "Ongoing content updates and maintenance",
    ],
    images: {
      desktop: "/images/case-studies/indo-american-business-chamber/desktop.jpg",
      mobile: "/images/case-studies/indo-american-business-chamber/mobile.jpg",
      sections: [
        { src: "/images/case-studies/indo-american-business-chamber/section-1.jpg", caption: "Event highlights, delegations and award calls" },
      ],
    },
  },
  {
    slug: "arts-of-finance-bhopal",
    client: "Arts Of Finance",
    category: "Branding · Website · Local SEO",
    title: "Arts Of Finance: brand, website and local growth for a Bhopal trading institute",
    summary:
      "Branding, website design and development, local SEO and social campaigns for a stock market training institute in Bhopal offering mentor-led courses online and offline.",
    industry: "Education: stock market training",
    location: "Bhopal, Madhya Pradesh, India",
    url: "https://artsoffinance.in/",
    services: ["Branding & creatives", "Website design & development", "Local SEO & Google Business Profile", "Social media & ads"],
    tech: ["Custom website"],
    challenge:
      "Arts Of Finance needed to stand out as a credible place to learn trading in Bhopal, explain a curriculum that spans several market disciplines, and turn interest into free demo-class bookings, both from search and from social media.",
    approach: [
      {
        title: "Branding & creatives",
        description:
          "A geometric bull mark, a market-green palette and a chart-grid visual language, carried through the website, social posts, reels and ad creatives.",
      },
      {
        title: "Website design & development",
        description:
          "A course ecosystem covering Technical Analysis, Fundamental Analysis, Options, Crypto and Forex, each with its level and modules, plus mentor, why-us, FAQ and blog sections and a step-by-step learning path.",
      },
      {
        title: "Conversion journey",
        description:
          "\"Book free demo\" as the primary action throughout, with a quick message-a-mentor option. A market data preview, clearly labelled as demo data, is ready to connect to a live market data feed.",
      },
      {
        title: "Local SEO & social growth",
        description:
          "Local SEO and Google Business Profile work for stock market training searches in Bhopal, with social media content and ad campaigns that send prospective students to the demo booking.",
      },
    ],
    delivered: [
      "Brand identity, logo and creative system",
      "Website with a structured course catalogue",
      "Free demo booking and mentor contact journeys",
      "Learning path from first lesson to risk management",
      "Market data preview, ready for a live feed",
      "Light and dark themes, blog and FAQ",
      "Local SEO and Google Business Profile",
      "Social media content and ad campaigns",
    ],
    images: {
      desktop: "/images/case-studies/arts-of-finance-bhopal/desktop.jpg",
      mobile: "/images/case-studies/arts-of-finance-bhopal/mobile.jpg",
      sections: [
        { src: "/images/case-studies/arts-of-finance-bhopal/section-1.jpg", caption: "The course ecosystem" },
        { src: "/images/case-studies/arts-of-finance-bhopal/section-2.jpg", caption: "A learning path from analysis to risk management" },
      ],
    },
  },
];
