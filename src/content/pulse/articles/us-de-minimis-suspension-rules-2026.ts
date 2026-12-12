import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "us-de-minimis-suspension-rules-2026",
  headline: "US formalises its de minimis suspension: what CBP's June 2026 rules mean for cross-border online sellers",
  subtitle:
    "Two CBP interim final rules turned the suspension of the $800 duty-free exemption into regulation, created a new postal entry process and set the stage for the statutory repeal on 1 July 2027.",
  metaTitle: "US de minimis suspension: CBP's 2026 rules explained",
  metaDescription:
    "CBP's June 2026 rules require formal or informal entry for US imports of $800 or less. Dates, entry types, who is affected and what sellers should do now.",
  category: "ecommerce-growth",
  tags: ["ecommerce-platforms", "payments"],
  format: "briefing",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "Both CBP rules are interim final rules and the agency can amend them by Federal Register notice. Duty rates on affected goods depend on separate trade measures that may change.",
  },
  takeaways: [
    "CBP Dec. 26-12, effective 24 June 2026, requires formal or informal entry for non-postal shipments valued at $800 or less, ending release from manifest and suspending the Entry Type 86 test.",
    "CBP Dec. 26-13 set up a postal informal entry process for mail shipments of $2,500 or less, effective 24 July 2026, with a compliance date of 22 October 2026 for certain excluded goods.",
    "The Supreme Court's February 2026 ruling against IEEPA tariffs did not restore de minimis; Executive Order 14388 continued the suspension the same day.",
    "Congress has already legislated the exemption's end from 1 July 2027, so sellers should plan for duty-paid shipping as the permanent model.",
  ],
  intro: [
    "Duty-free entry for low-value parcels into the United States is not coming back. On 24 June 2026 US Customs and Border Protection (CBP) published two interim final rules in the Federal Register that write the suspension of the de minimis exemption into its regulations, one covering couriers and freight and one covering international mail.",
    "For online sellers outside the US, and for US merchants who ship from overseas suppliers, the rules settle a year of legal uncertainty. Every shipment worth $800 or less now needs a customs entry and payment of applicable duties, taxes and fees, and the statutory repeal already passed by Congress takes over on 1 July 2027.",
  ],
  body: [
    { type: "h2", text: "What CBP published in June 2026" },
    {
      type: "table",
      caption: "The two CBP interim final rules, published 24 June 2026",
      head: ["Rule", "Scope", "Key dates", "What it requires"],
      rows: [
        ["CBP Dec. 26-12", "All modes other than international mail", "Effective 24 June 2026", "Formal or informal entry for goods valued at $800 or less; Entry Type 11 becomes the main informal route"],
        ["CBP Dec. 26-13", "International postal shipments", "Effective 24 July 2026; compliance date 22 October 2026 for excluded goods", "New postal informal entry for mail valued at $2,500 or less, with duty paid by the 7th of the following month"],
      ],
    },
    {
      type: "p",
      text: "The [non-postal rule](https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12670.htm) states that release from manifest is no longer available for formerly de minimis goods and that the Entry Type 86 test has been suspended. CBP notes that importers must now supply more data than the old process required. The suspension lasts until CBP announces otherwise in the Federal Register.",
    },
    {
      type: "p",
      text: "The [postal rule](https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12669.htm) lets the owner or purchaser of mailed goods, or a licensed customs broker they designate, file the entry. It covers goods classifiable in HTSUS chapters 1 to 97, requires a basic importation and entry bond, and applies the duty rate in effect when the entry is completed. From 22 October 2026, goods subject to quotas, anti-dumping or countervailing duties, partner government agency requirements or certain duty-free claims must use formal entry or the optional Entry Type 13 test instead.",
    },
    { type: "h2", text: "How the exemption was dismantled" },
    {
      type: "flow",
      title: "From $800 duty-free to duty-paid parcels",
      items: [
        "May 2025: China excluded",
        "July 2025: Congress legislates repeal from July 2027",
        "July 2025: E.O. 14324 extends suspension to all countries",
        "Feb 2026: Supreme Court limits IEEPA tariffs",
        "Feb 2026: E.O. 14388 continues suspension",
        "June 2026: CBP rules published",
        "July 2027: statutory end",
      ],
    },
    {
      type: "p",
      text: "According to the rule's background section, Executive Order 14256 removed duty-free de minimis treatment for China from 2 May 2025. The One Big Beautiful Bill Act, enacted on 4 July 2025, terminates the exemption with effect from 1 July 2027. Executive Order 14324, signed on 30 July 2025, suspended it for most imports in the meantime.",
    },
    {
      type: "p",
      text: "On 20 February 2026 the Supreme Court held in *Learning Resources, Inc. v. Trump* that IEEPA does not authorise the President to impose additional tariffs, though CBP notes the Court did not address the de minimis suspension. The same day, [Executive Order 14388](https://www.whitehouse.gov/presidential-actions/2026/02/continuing-the-suspension-of-duty-free-de-minimis-treatment-for-all-countries/) continued the suspension, while a separate order ended certain IEEPA duties.",
    },
    {
      type: "callout",
      tone: "note",
      title: "The scale CBP was dealing with",
      text: "CBP says it processed more than 1.36 billion de minimis shipments in fiscal year 2024, against 139 million in 2015. It also cites an internal estimate of 34.8 million violations in Entry Type 86 entries in FY2024.",
    },
    { type: "h2", text: "Who is affected" },
    {
      type: "ul",
      items: [
        "**Non-US direct-to-consumer brands**, including UK and EU sellers, that ship individual orders to American customers by courier or post.",
        "**US merchants using overseas dropshipping or fulfilment**, whose parcels previously cleared without duty.",
        "**Marketplace sellers** whose economics depended on low-value parcels entering without formal entry or duty.",
        "**Customers**, who may now face duties, brokerage charges or delays if the seller has not arranged clearance in advance.",
      ],
    },
    {
      type: "p",
      text: "Two exemptions remain untouched, according to CBP: bona fide gifts (generally $100 or less) and personal articles accompanying travellers ($200 or less). Neither helps a business selling online, because CBP's guidance says gifts exclude articles acquired by purchase.",
    },
    { type: "h2", text: "What cross-border sellers should do now" },
    {
      type: "steps",
      items: [
        { title: "Confirm your clearance route", text: "Ask your carrier or broker how they file Entry Type 11 or postal entries for your parcels, and who holds the bond." },
        { title: "Classify your catalogue", text: "Assign HTS codes and countries of origin to every SKU you ship to the US. Duty depends on both." },
        { title: "Decide who pays", text: "Choose between collecting duties at checkout or leaving them to the buyer on delivery, and say so clearly on product and shipping pages." },
        { title: "Re-run your margins", text: "Model duties, brokerage and slower delivery into US pricing. Our [ROI and ROAS calculator](/tools/roi-roas-calculator) helps test whether paid campaigns into the US still pay back." },
        { title: "Update the storefront", text: "Shipping estimates, returns terms and FAQs should reflect duty-paid delivery. Our [ecommerce team](/services/ecommerce) can help adapt checkout and international settings." },
      ],
    },
    {
      type: "p",
      text: "If you are reconsidering how your store handles international markets more broadly, our guide to [ecommerce website development](/blog/ecommerce-website-development) covers the platform decisions involved.",
    },
    { type: "h2", text: "What is still uncertain" },
    {
      type: "p",
      text: "Both rules are interim, and CBP took comments until 24 July 2026, so the procedures could still be revised. The duty owed on a given parcel depends on whatever tariff measures apply at entry, and those have shifted repeatedly in 2025 and 2026. What is settled is the direction: as of December 2026 the exemption is suspended by executive order and regulation, and Congress has set its permanent end for 1 July 2027.",
    },
  ],
  faqs: [
    {
      question: "Does the suspension apply to parcels sent by post?",
      answer:
        "Yes. CBP's FAQ says the suspension covers goods valued at $800 or less arriving by all modes, including mail. Postal shipments use the new postal informal entry process that took effect on 24 July 2026.",
    },
    {
      question: "Will de minimis return after 1 July 2027?",
      answer:
        "Not under current law. The One Big Beautiful Bill Act terminates the exemption from that date, so it would take new legislation to restore it.",
    },
  ],
  sources: [
    { title: "Indefinite Suspension of the De Minimis Exemption for Merchandise Arriving Through All Modes Other Than the International Postal Network (CBP Dec. 26-12)", publisher: "Federal Register / U.S. Customs and Border Protection", url: "https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12670.htm", date: "2026-06-24", kind: "primary" },
    { title: "Indefinite Suspension of the De Minimis Exemption for Mail Shipments and New Postal Informal Entry Process (CBP Dec. 26-13)", publisher: "Federal Register / U.S. Customs and Border Protection", url: "https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12669.htm", date: "2026-06-24", kind: "primary" },
    { title: "Continuing the Suspension of Duty-Free De Minimis Treatment for All Countries", publisher: "The White House", url: "https://www.whitehouse.gov/presidential-actions/2026/02/continuing-the-suspension-of-duty-free-de-minimis-treatment-for-all-countries/", date: "2026-02-20", kind: "primary" },
    { title: "E-Commerce Frequently Asked Questions", publisher: "U.S. Customs and Border Protection", url: "https://www.cbp.gov/trade/basic-import-export/e-commerce/faqs", date: "2026-11-06", kind: "primary" },
  ],
  relatedPulse: ["online-share-of-retail-q3-2026", "agentic-commerce-2026-checkout-shake-out"],
  relatedBlog: ["ecommerce-website-development", "sustainable-online-growth-strategy"],
  services: ["ecommerce"],
  tools: ["roi-roas-calculator"],
};
