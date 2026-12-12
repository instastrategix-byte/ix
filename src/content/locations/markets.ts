import type { Market, MarketId } from "./types";

/** Market-wide facts shared by every city page in that market. Order sets the hub page order. */
export const markets: Market[] = [
  {
    id: "uk",
    name: "United Kingdom",
    short: "UK",
    inText: "the UK",
    currency: "GBP (£)",
    teamBased: false,
    regulations: [
      { name: "UK GDPR and the Data Protection Act 2018", note: "Govern how you collect and use personal data, including leads and customer lists." },
      { name: "PECR", note: "Covers cookies, tracking pixels and electronic marketing such as email and SMS." },
      { name: "CAP Code (ASA)", note: "The advertising rulebook for non-broadcast ads, including paid social and influencer posts." },
    ],
  },
  {
    id: "usa",
    name: "United States",
    short: "USA",
    inText: "the USA",
    currency: "USD ($)",
    teamBased: false,
    regulations: [
      { name: "FTC Act and Endorsement Guides", note: "Require truthful advertising and clear disclosure of paid endorsements and reviews." },
      { name: "CAN-SPAM Act", note: "Sets rules for commercial email, including identification and a working unsubscribe." },
      { name: "TCPA", note: "Restricts marketing calls and text messages, and requires consent for many of them." },
    ],
  },
  {
    id: "india",
    name: "India",
    short: "India",
    inText: "India",
    currency: "INR (₹)",
    teamBased: true,
    regulations: [
      { name: "Digital Personal Data Protection Act, 2023", note: "India's main law on collecting and processing personal data, including consent." },
      { name: "ASCI Code", note: "Self-regulatory advertising standards, including disclosure rules for influencer content." },
      { name: "TRAI commercial communication rules", note: "Govern promotional SMS and calls, including sender registration and consent." },
    ],
  },
  {
    id: "canada",
    name: "Canada",
    short: "Canada",
    inText: "Canada",
    currency: "CAD ($)",
    teamBased: false,
    regulations: [
      { name: "CASL", note: "Canada's anti-spam law: consent and identification rules for commercial electronic messages." },
      { name: "PIPEDA", note: "Federal privacy law for how private-sector organisations handle personal information." },
      { name: "Competition Act", note: "Prohibits false or misleading advertising, including on price and reviews." },
    ],
  },
  {
    id: "uae",
    name: "United Arab Emirates",
    short: "UAE",
    inText: "the UAE",
    currency: "AED (د.إ)",
    teamBased: false,
    regulations: [
      { name: "Federal Decree-Law No. 45 of 2021 (PDPL)", note: "The UAE's federal personal data protection law." },
      { name: "Free zone data protection laws", note: "Free zones such as DIFC and ADGM have their own data protection regimes." },
      { name: "UAE media and advertising rules", note: "Cover advertising content and require licensing for paid promotion on social media." },
    ],
  },
];

export const marketById = new Map<MarketId, Market>(markets.map((m) => [m.id, m]));
