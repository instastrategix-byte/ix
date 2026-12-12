import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "web-accessibility-deadlines-2026-ada-title-ii-eaa",
  headline: "Accessibility deadlines in flux: the US Title II delay is in court while Europe's standard moves to WCAG 2.2",
  subtitle:
    "The US Justice Department pushed its web accessibility deadlines for public bodies back a year, and campaigners sued. In Europe, the EAA has applied since June 2025 and its technical standard now follows WCAG 2.2.",
  metaTitle: "ADA Title II Delay and EAA: Accessibility Deadlines",
  metaDescription:
    "DOJ moved ADA Title II web deadlines to 2027 and 2028 and faces a lawsuit; the EAA applies and EN 301 549 now uses WCAG 2.2. What changes for websites.",
  category: "web-design-development",
  tags: ["accessibility", "web-platform"],
  format: "briefing",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "The National Federation of the Blind's challenge to the Title II extension was still pending when we checked, and we could not confirm that EN 301 549 v4.1.1 has been cited in the EU's Official Journal. Either could change the position.",
  },
  takeaways: [
    "A US interim final rule of 20 April 2026 moved ADA Title II web deadlines to 26 April 2027 for larger public bodies and 26 April 2028 for smaller ones.",
    "The technical standard in the US rule is unchanged at WCAG 2.1 Level AA, and the National Federation of the Blind is suing to restore the original dates.",
    "The European Accessibility Act has applied to consumer services, including e-commerce, since 28 June 2025, with an exemption for service microenterprises.",
    "EN 301 549 v4.1.1, published in September 2026, adopts WCAG 2.2 but was not yet the EU's legal reference standard when last reported.",
  ],
  intro: [
    "Two of the most important accessibility timelines for websites moved in 2026. On 20 April the US Department of Justice published an interim final rule giving state and local governments an extra year to meet its web and mobile app accessibility rule. A month later, on 21 May, the National Federation of the Blind sued to undo the delay.",
    "In Europe the direction is the opposite. The European Accessibility Act has applied since 28 June 2025, and in September 2026 the European standard used to show compliance was updated to WCAG 2.2. This briefing sets out where each regime stands as of December 2026, who is affected and what to do while the details settle.",
  ],
  body: [
    { type: "h2", text: "United States: Title II deadlines moved by a year" },
    {
      type: "p",
      text: "Title II of the Americans with Disabilities Act covers state and local government bodies. The Justice Department's 2024 rule required their websites and mobile apps to meet WCAG 2.1 Level AA. The interim final rule published in the Federal Register on 20 April 2026, and effective that day, changed only the compliance dates.",
    },
    {
      type: "table",
      caption: "ADA Title II web and mobile app compliance dates, per the April 2026 interim final rule",
      head: ["Public entity", "Original date", "New date"],
      rows: [
        ["Total population of 50,000 or more", "24 April 2026", "26 April 2027"],
        ["Population under 50,000, or a special district government", "26 April 2027", "26 April 2028"],
      ],
    },
    {
      type: "p",
      text: "The department said it had \"overestimated the capabilities (whether staffing or technology)\" of covered entities and cited resource and staffing constraints. It stated that the amendments do not alter any other provisions of the 2024 rule, so the standard remains WCAG 2.1 Level AA, and that entities' existing Title II obligations continue regardless of the dates. Comments were invited until 22 June 2026, and the department said it will consider issuing a proposed rule on the substance of the regulation.",
    },
    {
      type: "p",
      text: "The Department of Health and Human Services made a parallel one-year extension to its Section 504 rule for organisations receiving its funding. Deque reports the new dates as 11 May 2027 for recipients with 15 or more employees and 10 May 2028 for smaller ones.",
    },
    { type: "h3", text: "The court challenge" },
    {
      type: "p",
      text: "The National Federation of the Blind filed suit against both departments in the US District Court for the District of Maryland on 21 May 2026. According to accounts of the complaint from Seyfarth Shaw and Deque, it argues that the agencies wrongly skipped notice and comment under the Administrative Procedure Act and acted in an arbitrary and capricious way. It asks the court to vacate both interim rules, which would restore the original deadlines. We found no reported ruling as of early December 2026.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Do not treat the delay as settled",
      text: "If the court vacates the interim rules, the earlier dates could apply again. Public bodies and the agencies and suppliers that build their sites should keep working towards WCAG 2.1 AA now.",
    },
    { type: "h2", text: "Europe: the EAA has applied since June 2025" },
    {
      type: "p",
      text: "The European Accessibility Act is [Directive (EU) 2019/882](https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng). Member states had to apply their national rules from 28 June 2025, and the services it covers include e-commerce services provided to consumers after that date. Unlike Title II, it reaches private businesses selling to EU consumers.",
    },
    {
      type: "ul",
      items: [
        "**Microenterprise exemption**: businesses providing services with fewer than 10 staff and annual turnover or balance sheet total of no more than €2 million are exempt from the accessibility requirements.",
        "**Transitional period**: service providers may keep using products they lawfully used before that date until 28 June 2030, and service contracts agreed before 28 June 2025 can run until they expire, for no more than five years.",
        "**Self-service terminals**: those already in use may continue until the end of their economically useful life, up to 20 years.",
      ],
    },
    {
      type: "p",
      text: "Enforcement is national. In Ireland, for example, the Competition and Consumer Protection Commission is the compliance authority for e-commerce and e-books. Retailers should identify the authority in each market they sell to. Our guide to [ecommerce website development](/blog/ecommerce-website-development) covers how accessibility fits a store build.",
    },
    { type: "h2", text: "The European standard now follows WCAG 2.2" },
    {
      type: "p",
      text: "EN 301 549 is the European standard used to demonstrate conformity. Version 4.1.1 was published in September 2026. According to the Commission's AccessibleEU centre, it adopts WCAG 2.2 as the benchmark for websites, software and documents, adds six new requirements drawn from WCAG 2.2, removes the obsolete 4.1.1 Parsing criterion and adds an annex linking its requirements to the EAA.",
    },
    {
      type: "p",
      text: "AccessibleEU also stressed that the new version is not yet the legal reference standard for the EAA or the Web Accessibility Directive until the Commission cites it in the Official Journal, and that there is no new compliance deadline linked to the publication. We could not confirm a citation as of early December 2026.",
    },
    {
      type: "compare",
      title: "The two regimes side by side",
      left: {
        label: "US ADA Title II rule",
        items: [
          "Covers state and local government bodies",
          "WCAG 2.1 Level AA",
          "Deadlines: April 2027 and April 2028",
          "Extension under legal challenge",
        ],
      },
      right: {
        label: "EU European Accessibility Act",
        items: [
          "Covers listed consumer products and services, including e-commerce",
          "Applied from 28 June 2025",
          "Standard moving from WCAG 2.1 to 2.2 basis",
          "Enforced by national authorities",
        ],
      },
    },
    { type: "h2", text: "What to do now" },
    {
      type: "steps",
      items: [
        { title: "Work out which regime applies", text: "US public bodies and their suppliers fall under Title II; anyone selling online to EU consumers should check the EAA, including the microenterprise exemption." },
        { title: "Target WCAG 2.2 AA", text: "The W3C says the 2.1 success criteria are essentially the same in 2.2, apart from the removed Parsing criterion, so aiming at 2.2 AA serves both regimes and the new European standard. Our [WCAG 2.2 guide](/blog/web-accessibility-guide) explains the extra criteria." },
        { title: "Fix shared components first", text: "Forms, buttons, navigation and checkout templates repeat across every page, so fixing them once has the widest effect." },
        { title: "Test with people, not only scanners", text: "Automated tools miss many issues; include keyboard and screen reader testing before launch and after major changes." },
        { title: "Get help where it matters", text: "Build accessibility into redesigns rather than auditing at the end. Our [website development team](/services/website-development) can plan it into new builds and rebuilds from the first design review." },
      ],
    },
    {
      type: "p",
      text: "We will update this briefing when the Maryland court rules or the Commission cites the new standard. Related coverage sits in our [web design and development section](/digital-pulse/category/web-design-development).",
    },
  ],
  faqs: [
    {
      question: "Does the Title II extension apply to private businesses?",
      answer: "No. The rule covers state and local government bodies. Private businesses open to the public fall under ADA Title III, which the April 2026 rule did not change.",
    },
    {
      question: "Is WCAG 2.2 now legally required under the EAA?",
      answer: "Not yet formally. EN 301 549 v4.1.1 uses WCAG 2.2, but it only becomes the reference for a presumption of conformity once cited in the EU's Official Journal. Building to WCAG 2.2 AA now is the safer course.",
    },
  ],
  sources: [
    { title: "Extension of Compliance Dates for Nondiscrimination on the Basis of Disability; Accessibility of Web Information and Services of State and Local Government Entities (interim final rule)", publisher: "US Department of Justice, Federal Register", url: "https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm", date: "2026-04-20", kind: "primary" },
    { title: "Directive (EU) 2019/882 on the accessibility requirements for products and services", publisher: "EUR-Lex, European Union", url: "https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng", date: "2019-04-17", kind: "primary" },
    { title: "What's New in WCAG 2.2", publisher: "W3C Web Accessibility Initiative", url: "https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/", date: "2023-10-05", kind: "primary" },
    { title: "The European accessibility standard EN 301 549 has been updated", publisher: "AccessibleEU (European Commission)", url: "https://accessible-eu-centre.ec.europa.eu/content-corner/news/european-accessibility-standard-en-301-549-has-been-updated-2026-09-07_en", date: "2026-09-07", kind: "primary" },
    { title: "European Accessibility Act becomes law in Ireland on 28 June 2025", publisher: "Competition and Consumer Protection Commission", url: "https://www.ccpc.ie/business/european-accessibility-act-becomes-law-in-ireland-on-28-june-2025/", date: "2025-06-26", kind: "primary" },
    { title: "National Federation of the Blind Challenges Last-Minute Deadline Extensions for Website and Mobile App Accessibility", publisher: "Seyfarth Shaw (ADA Title III blog)", url: "https://www.adatitleiii.com/2026/06/national-federation-of-the-blind-challenges-last-minute-deadline-extensions-for-website-and-mobile-app-accessibility/", date: "2026-06-01", kind: "secondary" },
    { title: "NFB sues DOJ and HHS over deadline extensions", publisher: "Deque", url: "https://www.deque.com/blog/nfb-sues-doj-and-hhs-over-deadline-extensions-ada-title-ii-and-section-504/", date: "2026-06-02", kind: "secondary" },
  ],
  relatedPulse: ["interop-2026-baseline-css-features-designers"],
  relatedBlog: ["web-accessibility-guide", "ecommerce-website-development", "website-redesign-guide"],
  services: ["website-development"],
  tools: [],
};
