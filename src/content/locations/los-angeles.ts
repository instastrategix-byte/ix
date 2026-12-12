import type { LocationPage } from "./types";

export const location: LocationPage = {
  slug: "digital-marketing-agency-los-angeles",
  city: "Los Angeles",
  region: "California",
  market: "usa",
  timeZone: "America/Los_Angeles",
  languages: ["English", "Spanish"],
  metaTitle: "Los Angeles Digital Marketing | SEO, Ads & Automation",
  metaDescription:
    "Digital marketing for Los Angeles brands and service firms: local SEO, Meta and Google Ads, bilingual campaigns, websites and AI automation, privacy-aware.",
  headline: "Digital marketing built for Los Angeles brands",
  intro:
    "Los Angeles runs on visuals, word of mouth and a constant stream of new brands chasing the same audiences. We help Los Angeles businesses earn attention that turns into revenue, from search and social to the automated follow-up behind every enquiry, working with your team remotely and on Pacific Time.",
  context: {
    heading: "A sprawling region where image and reach both count",
    paragraphs: [
      "Film, television, music and streaming shape the city's identity, but the wider economy is much broader. Fashion and apparel, beauty and wellness brands, food and drink, aerospace and engineering, health systems and the logistics trade around the ports of Los Angeles and Long Beach all market here. Many consumer brands launch online first and rely on creators and paid social to find their earliest customers, which keeps social feeds especially crowded.",
      "Geography is the other challenge. Los Angeles County contains dozens of separate cities, so Santa Monica, Pasadena, Burbank, Glendale and Long Beach are their own places in search results, not neighbourhoods of one city. Buyers also think in terms of the Westside, the Valley, the South Bay or the Eastside, and long drives mean people rarely cross the region for a routine service. A plumber in Van Nuys and a med spa in Beverly Hills need very different maps strategies.",
      "Language matters too. Spanish is spoken in a large share of households across the region, and established Korean, Armenian, Chinese and Filipino communities shop and search in their own languages as well as English. Bilingual campaigns built with care often reach customers that English-only competitors overlook.",
    ],
  },
  sectors: [
    { name: "Entertainment and production services", note: "Studios, post-production houses and vendors that win work through reputation, referrals and niche search." },
    { name: "Fashion, beauty and wellness", note: "Direct-to-consumer brands that depend on short-form video, creators and strong product pages." },
    { name: "Food, drink and hospitality", note: "Restaurants, cafés and venues where Instagram, maps listings and reviews drive reservations." },
    { name: "Home services and construction", note: "Contractors and trades serving specific valleys and cities, where call tracking and fast quotes matter." },
    { name: "Healthcare and aesthetics", note: "Clinics and practices that need local visibility alongside careful claims and patient privacy." },
    { name: "Logistics and import trade", note: "Freight, warehousing and distribution firms selling business to business around the port complex." },
  ],
  services: [
    { slug: "meta-ads", why: "Video-led Instagram and Facebook campaigns for a city where buyers expect polished creative and discover brands through their feeds." },
    { slug: "social-media", why: "A consistent content rhythm and creator partnerships, with paid relationships disclosed properly." },
    { slug: "local-seo", why: "Separate listings and pages for the cities and districts you serve, from the San Fernando Valley to the South Bay." },
    { slug: "google-ads", why: "English and Spanish campaigns with location targeting drawn around realistic drive times rather than the whole county." },
    { slug: "ai-automation", why: "Bilingual chat and text follow-up, booking links and lead routing that keep pace with enquiries from multiple channels." },
    { slug: "marketing-funnels", why: "Landing pages, offers and email sequences that turn social attention into customers instead of passing likes." },
  ],
  considerations: [
    {
      title: "California privacy law",
      body: "The CCPA, as amended by the CPRA, gives California residents rights over their personal information, including opting out of its sale or sharing for cross-context advertising. Businesses covered by the law must honour Global Privacy Control browser signals, so we configure pixels and tags to respect those choices.",
    },
    {
      title: "Disclosing chatbots",
      body: "California law requires bots used to encourage a sale to be disclosed as bots when they talk to people in the state. Our automated chat and text flows identify themselves clearly and hand over to a person when needed.",
    },
    {
      title: "Subscriptions and auto-renewal",
      body: "California's automatic renewal law sets disclosure, consent and easy cancellation requirements for recurring offers. For subscription brands we design checkout and email flows with those requirements in mind and ask your counsel to confirm them.",
    },
    {
      title: "Spanish-language and multicultural marketing",
      body: "Translate meaning, not words. We write Spanish ads and pages for the audience directly, check cultural references with native speakers and keep tracking separate so you can see which language really performs.",
    },
  ],
  faqs: [
    {
      question: "Do you run an office in Los Angeles?",
      answer:
        "No. Los Angeles clients work with us remotely, with video calls booked on Pacific Time, a shared project board and a live performance dashboard that your team can check whenever it likes.",
    },
    {
      question: "Can you manage campaigns in both English and Spanish?",
      answer:
        "Yes. We build parallel campaigns with their own keywords, ad copy and landing pages, and we recommend native-speaker review before anything goes live so the tone feels natural.",
    },
    {
      question: "We sell to customers across Southern California. How do you set ad locations?",
      answer:
        "We start from where your past customers actually came from and how far they will realistically travel or where you can deliver, then adjust targeting as fresh conversion data comes in.",
    },
    {
      question: "Do you work with influencers and creators?",
      answer:
        "We help plan creator partnerships and paid amplification of their posts, and we make sure every paid relationship carries a clear disclosure that meets FTC guidance.",
    },
    {
      question: "Does the CCPA apply to my business?",
      answer:
        "It depends on factors such as your revenue and how much California consumer data you handle. We can set up tracking and consent tools that support compliance, but your attorney should confirm whether and how the law applies.",
    },
  ],
};
