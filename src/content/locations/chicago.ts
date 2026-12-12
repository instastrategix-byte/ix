import type { LocationPage } from "./types";

export const location: LocationPage = {
  slug: "digital-marketing-agency-chicago",
  city: "Chicago",
  region: "Illinois",
  market: "usa",
  timeZone: "America/Chicago",
  languages: ["English", "Spanish"],
  metaTitle: "Chicago Digital Marketing Agency | SEO, PPC & AI",
  metaDescription:
    "Practical digital marketing for Chicago firms: SEO, Google Ads, lead generation, websites and AI automation, planned around how Chicagoland buyers search.",
  headline: "Practical digital marketing for Chicago businesses",
  intro:
    "Chicago buyers tend to value substance over flash, and many of the city's firms sell to other businesses with long, considered decisions. We help Chicago companies build steady pipelines from search, paid media and well-built websites, add automation where it saves real hours, and work alongside you remotely on Central Time.",
  context: {
    heading: "A business-to-business city with neighbourhood loyalty",
    paragraphs: [
      "Chicago's economy is unusually broad. It is home to major futures and options exchanges, a deep bench of law, accounting and consulting firms, insurers, food manufacturers and brands, healthcare systems and a large manufacturing base across the metro area. Its rail network and O'Hare make it a natural hub for freight and distribution. That mix means plenty of marketing here is aimed at procurement teams, engineers and operations managers rather than impulse shoppers.",
      "Locally, the city is famously divided into neighbourhoods, with 77 official community areas, and residents identify strongly with places like Lincoln Park, Logan Square, Pilsen, Hyde Park or the West Loop. Suburbs such as Naperville, Evanston, Schaumburg and Oak Brook behave as markets of their own. A dentist, gym or HVAC contractor usually wins by owning a few nearby areas well rather than chasing the whole of Chicagoland.",
      "Seasons shape demand more than in many cities. Winter brings spikes in searches for heating repair, snow removal and indoor activities, while summer fills patios, festivals and lakefront events. We plan budgets and content around those swings so you are visible before demand peaks, not after.",
    ],
  },
  sectors: [
    { name: "Manufacturing and industrial suppliers", note: "Technical buyers who search for specifications, certifications and capability, not slogans." },
    { name: "Trading, banking and insurance", note: "Firms where trust, compliance review and accurate claims come before creative flair." },
    { name: "Food brands and food manufacturing", note: "Consumer packaged goods and ingredient suppliers selling to both retailers and shoppers." },
    { name: "Logistics, freight and distribution", note: "Carriers, brokers and warehouses that need steady inbound leads from shippers." },
    { name: "Professional services", note: "Law, accounting and consulting practices competing in the Loop and the suburbs on reputation." },
    { name: "Home services and trades", note: "Seasonal demand for heating, roofing and repair, decided quickly by maps results and reviews." },
  ],
  services: [
    { slug: "lead-generation", why: "Structured campaigns that bring business-to-business enquiries into a qualified pipeline your sales team can work through." },
    { slug: "seo", why: "Technical pages and specification-led content that industrial and professional buyers find during long research phases." },
    { slug: "local-seo", why: "Community area and suburb visibility for service firms whose customers rarely travel across the metro for routine work." },
    { slug: "google-ads", why: "Seasonal budgets that rise before the winter and summer peaks, with tight geography to avoid paying for distant clicks." },
    { slug: "ai-automation", why: "Quote requests, CRM updates and follow-up emails handled automatically, with careful choices about any tool that processes faces or voices." },
    { slug: "digital-marketing-strategy", why: "A clear plan that ties channels to sales targets for firms moving from referrals to a repeatable marketing engine." },
  ],
  considerations: [
    {
      title: "Biometric Information Privacy Act",
      body: "Illinois' BIPA requires notice and written consent before collecting biometric identifiers such as face geometry or voiceprints, and it allows individuals to sue over violations. Before adding AI tools that analyse faces or voices, such as some voice agents or photo features, we check how they handle biometric data and recommend legal review.",
    },
    {
      title: "AI in video interviews",
      body: "Illinois also has a specific law on using AI to analyse video job interviews, with notice and consent requirements. We keep recruitment automation separate from marketing automation and flag it for your legal adviser.",
    },
    {
      title: "Chicagoland search geography",
      body: "Buyers search by community area, suburb and sometimes by side of the city, such as the North Side or South Side. We build location pages and ad targeting around places you can serve promptly and leave out the rest.",
    },
    {
      title: "Spanish and Polish audiences",
      body: "Chicago has large Spanish-speaking communities and a long-standing Polish community. Where your customers prefer those languages, we create dedicated ads and pages instead of relying on automatic translation.",
    },
  ],
  faqs: [
    {
      question: "Do you have a Chicago office?",
      answer:
        "No. We serve Chicago businesses remotely, using video meetings on Central Time, shared reporting and written plans so every decision and next step stays easy to find.",
    },
    {
      question: "We sell to other businesses. Is digital marketing worth it for us?",
      answer:
        "Often, yes. Industrial and professional buyers research online long before they call a supplier. Clear product, service and capability pages, combined with targeted search ads, help you reach them during that research.",
    },
    {
      question: "Can you plan around seasonal demand?",
      answer:
        "Yes. We look at when your enquiries usually rise and fall, then shift budget and publish content ahead of those periods, so you are already visible when Chicago winters or summers change what people search for.",
    },
    {
      question: "Are AI voice agents or chatbots safe to use in Illinois?",
      answer:
        "Many are, but tools that capture voiceprints or facial data may fall under BIPA. We review what data each tool collects, prefer options that avoid biometric processing, and recommend your attorney signs off before launch.",
    },
    {
      question: "Should we target the suburbs as well as the city?",
      answer:
        "That depends on where you can deliver and where past customers came from. Some firms do best focusing on a few city neighbourhoods, others on a ring of suburbs; we use your data to decide.",
    },
  ],
};
