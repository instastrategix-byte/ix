import type { LocationPage } from "./types";

export const location: LocationPage = {
  slug: "digital-marketing-agency-montreal",
  city: "Montreal",
  region: "Quebec",
  market: "canada",
  timeZone: "America/Toronto",
  languages: ["French", "English"],
  metaTitle: "Digital Marketing Agency Montreal | Bilingual SEO",
  metaDescription:
    "Digital marketing for Montreal businesses in French and English: SEO, Google and Meta Ads, websites and AI automation planned around Quebec's rules.",
  headline: "Digital marketing for Montreal businesses, in French and English",
  intro:
    "Montreal is a French-speaking city with a sizeable English-speaking community and its own language and privacy rules that shape every campaign. We help Montreal businesses plan search, advertising and websites in French first, with English where it adds reach, and we work with you remotely on Eastern Time.",
  context: {
    heading: "French first, bilingual where it counts",
    paragraphs: [
      "Montreal is Quebec's largest city and an economic centre for aerospace, life sciences, video games, visual effects and artificial intelligence research, supported by several major universities. It also has a dense mix of restaurants, boutiques, festivals and cultural venues that depend on local and visitor traffic. Many firms serve customers in Quebec as well as buyers elsewhere in Canada or abroad, which puts language planning at the centre of their marketing.",
      "French is the official language of Quebec, and the Charter of the French Language, strengthened by the Bill 96 amendments, sets rules for commercial communications. In general, websites, advertising, catalogues and product information aimed at Quebec consumers need to be available in French, and the French version should be available on terms at least as favourable as any other language. A bilingual site therefore needs complete French content, not a partial translation.",
      "Search behaviour follows the same pattern. Many Montrealers search in French using Quebec vocabulary that differs from European French, while others switch between French and English depending on the subject. Keyword research, ad copy and local listings need to be prepared in both languages, and the French should read as natural Quebec French rather than text adapted from France.",
    ],
  },
  sectors: [
    { name: "Aerospace and advanced manufacturing", note: "B2B buyers with long procurement cycles who look for technical depth and credibility." },
    { name: "Life sciences and health", note: "Pharmaceutical, biotech and clinic businesses working within strict limits on health claims." },
    { name: "Video games, VFX and digital media", note: "Studios that market both to players or clients and to the specialist talent they recruit." },
    { name: "Artificial intelligence and software", note: "Technology companies explaining complex products to buyers in Quebec, the rest of Canada and overseas." },
    { name: "Tourism, restaurants and culture", note: "Hotels, restaurants and venues that rely on bilingual listings, reviews and festival-season demand." },
    { name: "Fashion and independent retail", note: "Boutiques and online stores that need a French-first shopping experience from product page to checkout." },
  ],
  services: [
    { slug: "website-development", why: "French-first bilingual websites with proper language switching, hreflang tags and French pages as complete as the English ones." },
    { slug: "seo", why: "Keyword research in Quebec French and English, so you rank for the words Montrealers actually type." },
    { slug: "local-seo", why: "Bilingual Google Business Profile details, review requests and listings for the boroughs and suburbs you serve." },
    { slug: "google-ads", why: "Separate French and English campaigns with their own keywords, ads and landing pages instead of mixed-language ad groups." },
    { slug: "content-marketing", why: "Articles and guides written in French from the outset, with English versions adapted rather than copied." },
    { slug: "ai-automation", why: "Bilingual auto-replies, lead routing and CRM updates set up to respect consent and Quebec's privacy requirements." },
  ],
  considerations: [
    {
      title: "The Charter of the French Language",
      body: "Commercial advertising, websites, product information and standard-form contracts aimed at Quebec customers are generally subject to French-language requirements, overseen by the Office québécois de la langue française. We plan copy, ads and creative in French first and check that any English material has a French equivalent.",
    },
    {
      title: "Law 25 and tracking technologies",
      body: "Quebec's Law 25 modernised the province's private-sector privacy rules. Among other things, it calls for a person responsible for protecting personal information, clear privacy notices, and for technologies that can identify, locate or profile someone to be switched off by default until the person activates them. Cookie banners, analytics and ad pixels need to be configured with that in mind.",
    },
    {
      title: "Advertising to children",
      body: "Quebec's Consumer Protection Act generally prohibits commercial advertising directed at children under 13. Toy, entertainment and family brands should aim campaigns at parents and review creative, placements and timing carefully.",
    },
    {
      title: "Quebec French in search and ads",
      body: "Keywords and phrasing from European French can sound out of place in Montreal. We research the terms Quebec buyers use, which differ for everyday ideas such as shopping and email, and test French ad copy separately from English.",
    },
  ],
  faqs: [
    {
      question: "Do you have an office in Montreal?",
      answer:
        "No. We collaborate with Montreal businesses remotely, using video calls, shared workspaces and written plans. Meetings run on Eastern Time, and we agree at the outset which language each deliverable should be in.",
    },
    {
      question: "Do we really need a full French version of our website?",
      answer:
        "If you sell to customers in Quebec, the language rules generally expect your website and commercial material to be available in French. We treat the French version as the main site rather than an add-on, and your legal adviser can confirm the details for your business.",
    },
    {
      question: "Can our ads run in English only?",
      answer:
        "Advertising aimed at Quebec consumers is generally expected to be in French, though other languages may accompany it. In practice we build the French campaigns first and add English ones where they reach people the French campaigns miss.",
    },
    {
      question: "How does Law 25 affect our analytics and ad tracking?",
      answer:
        "It affects how consent is gathered and how tracking technologies behave by default. We configure consent tools, analytics and advertising tags to respect visitors' choices, and document the set-up for whoever is responsible for privacy in your organisation.",
    },
    {
      question: "Can you also market us to the rest of Canada?",
      answer:
        "Yes. Plenty of Montreal companies sell nationally and internationally, so we keep Quebec campaigns apart from national or overseas ones, each with its own language, messaging and reporting.",
    },
  ],
};
