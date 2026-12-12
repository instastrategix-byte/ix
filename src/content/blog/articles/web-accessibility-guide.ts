import type { Article } from "../types";

export const article: Article = {
  slug: "web-accessibility-guide",
  title: "Accessibility in Modern Web Design",
  metaTitle: "Web Accessibility Guide: WCAG 2.2 in Practice",
  metaDescription:
    "Apply WCAG 2.2 in practice: contrast, keyboard, focus, alt text, forms and ARIA checks, the legal context in the EU and US, and how to test properly.",
  excerpt:
    "Almost every home page still fails basic accessibility checks. Here is how WCAG 2.2 translates into practical design and build decisions, what the law now expects, and how to test.",
  category: "Web Development",
  primaryKeyword: "web accessibility wcag 2.2",
  relatedKeywords: [
    "how to make a website accessible",
    "wcag 2.2 checklist for designers",
    "european accessibility act website requirements",
    "ada website accessibility rule",
    "accessibility testing tools vs manual testing",
    "common aria mistakes",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "WebAIM's 2026 analysis found detectable WCAG failures on 95.9% of the top million home pages, and most come from a handful of fixable issues.",
    "WCAG 2.2 is organised around four principles — perceivable, operable, understandable and robust — and Level AA is the usual target.",
    "Native HTML beats ARIA: pages using ARIA averaged more detected errors, and the W3C's own guidance is that no ARIA is better than bad ARIA.",
    "The European Accessibility Act now applies to many consumer-facing digital services, including ecommerce, so accessibility is a commercial and legal issue as well as an ethical one.",
    "Automated tools catch only part of the problem; keyboard and screen reader testing by people is essential.",
  ],
  intro: [
    "Accessibility is often treated as a final-week audit: a scanner runs, a list of errors appears, and developers patch what they can before launch. That approach is expensive and incomplete, because most barriers are created much earlier — in colour palettes, component choices, form design and content.",
    "The scale of the problem is striking. WebAIM's 2026 analysis of the top one million home pages found detectable WCAG failures on 95.9% of them, averaging 56.1 errors per page. Yet the same handful of issues accounts for most of those errors, which means a design and build process that gets the fundamentals right avoids the large majority. This guide explains those fundamentals, the legal context, and how to test.",
  ],
  body: [
    { type: "h2", text: "WCAG 2.2 and the POUR principles" },
    {
      type: "p",
      text: "The Web Content Accessibility Guidelines are published by the W3C. The current version, WCAG 2.2, is organised around four principles: content must be **perceivable**, interfaces **operable**, information and operation **understandable**, and code **robust** enough to work with assistive technologies. Each principle contains testable success criteria at Levels A, AA and AAA; Level AA is the benchmark most laws and procurement policies reference.",
    },
    {
      type: "answer",
      question: "What is the difference between WCAG 2.1 and WCAG 2.2?",
      text: "WCAG 2.2 keeps almost everything in 2.1 and adds nine success criteria, mainly helping people with low vision, motor impairments and cognitive disabilities — including minimum target sizes, focus that is not hidden by sticky content, alternatives to dragging, and login without memory puzzles. It also removes the obsolete 4.1.1 Parsing criterion. Content meeting 2.2 generally also meets 2.1.",
    },
    {
      type: "table",
      caption: "Selected WCAG 2.2 additions at Levels A and AA",
      head: ["Criterion", "Level", "What it means in practice"],
      rows: [
        ["2.4.11 Focus Not Obscured (Minimum)", "AA", "A focused control must not be completely hidden behind sticky headers, cookie banners or chat widgets"],
        ["2.5.7 Dragging Movements", "AA", "Anything done by dragging, such as a slider, also works with single taps or clicks"],
        ["2.5.8 Target Size (Minimum)", "AA", "Targets are at least 24 by 24 CSS pixels, or spaced so they do not crowd each other"],
        ["3.2.6 Consistent Help", "A", "Help options such as contact details or chat appear in the same relative place across pages"],
        ["3.3.7 Redundant Entry", "A", "Users are not asked to retype information already given in the same process"],
        ["3.3.8 Accessible Authentication (Minimum)", "AA", "Logging in does not depend on memory or puzzles unless an alternative, such as paste or a password manager, works"],
      ],
    },

    { type: "h2", text: "Where real websites fail" },
    {
      type: "p",
      text: "WebAIM's annual scan is the clearest picture of what goes wrong in practice. In 2026, the six most common detected failures were the same familiar list:",
    },
    {
      type: "ul",
      items: [
        "**Low-contrast text** — on 83.9% of home pages",
        "**Missing alternative text for images** — 53.1%",
        "**Missing form input labels** — 51%",
        "**Empty links** — 46.3%",
        "**Empty buttons** — 30.6%",
        "**Missing document language** — 13.5%",
      ],
    },
    {
      type: "p",
      text: "Every item on that list is a design-system or template decision rather than a one-off content slip. Fix the button component, the form field component and the colour tokens once, and the fix propagates everywhere. That is why accessibility belongs at the start of any [website development](/services/website-development) project, not the end.",
    },

    { type: "h2", text: "Practical checks for designers and developers" },
    { type: "h3", text: "Colour and contrast" },
    {
      type: "p",
      text: "WCAG 2.2 requires a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text at Level AA. Criterion 1.4.11 adds 3:1 for the visual parts of interface components, such as input borders and focus indicators, against adjacent colours. Build these ratios into your colour tokens so designers cannot pick a failing pair, and never rely on colour alone to convey meaning such as an error state.",
    },
    { type: "h3", text: "Keyboard and focus" },
    {
      type: "p",
      text: "Unplug the mouse and use Tab, Shift+Tab, Enter, Space and the arrow keys to complete your key journeys. Every interactive element should be reachable in a logical order, show a clearly visible focus indicator, and never trap focus. Check that sticky headers, cookie banners and chat widgets do not cover the focused element — the situation the new Focus Not Obscured criterion addresses.",
    },
    { type: "h3", text: "Images, links and buttons" },
    {
      type: "p",
      text: "Write alt text that conveys the image's purpose in context; decorative images get an empty `alt=\"\"` so screen readers skip them. Icon-only links and buttons need an accessible name — visually hidden text or an `aria-label` — or they are announced as just \"link\" or \"button\", which is exactly the empty-link and empty-button failure WebAIM measures.",
    },
    { type: "h3", text: "Forms" },
    {
      type: "p",
      text: "Every input needs a programmatically associated `<label>`; placeholder text is not a label. Explain format requirements before the field, show errors in text next to the field as well as in a summary, and do not clear valid answers when one field fails. On multi-step forms, pre-fill details the user already gave, as Redundant Entry requires.",
    },
    { type: "h3", text: "Motion and media" },
    {
      type: "p",
      text: "Respect the `prefers-reduced-motion` setting for parallax, auto-playing carousels and large transitions, and give users a way to pause anything that moves automatically. Video needs captions, and audio-only content needs a transcript.",
    },

    { type: "h2", text: "ARIA: use less, and use it correctly" },
    {
      type: "p",
      text: "ARIA attributes let developers describe custom widgets to assistive technology, but they are easy to misuse. WebAIM found that home pages using ARIA averaged 59.1 detected errors against 42 on pages without it — a correlation, not proof of cause, since complex pages are more likely to use ARIA. It also found that around 22% of ARIA menus introduced barriers because required markup or interactions were missing.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "No ARIA is better than bad ARIA",
      text: "The W3C's ARIA Authoring Practices Guide warns that a role is a promise: adding one commits you to building all the keyboard behaviour it implies, because ARIA changes what assistive technology announces but adds no behaviour itself. Reach for a native `<button>`, `<a href>`, `<details>` or `<dialog>` first.",
    },

    { type: "h2", text: "The legal context in Europe and the US" },
    {
      type: "p",
      text: "Accessibility is increasingly a legal requirement for private businesses as well as public bodies. The summary below is orientation, not legal advice; obligations depend on where you trade, your size and what you sell.",
    },
    {
      type: "ul",
      items: [
        "**European Union** — the European Accessibility Act (Directive (EU) 2019/882) covers products and services identified as most important for people with disabilities, including e-commerce, banking services, e-books and passenger transport services. Member States' national rules implementing it had to apply from 28 June 2025. Microenterprises — generally fewer than ten staff and turnover or balance sheet no higher than €2 million — are exempt from many requirements, and national transposition details vary.",
        "**United States, public sector** — the Department of Justice's 2024 rule under Title II of the ADA requires state and local government web content and mobile apps to meet WCAG 2.1 Level AA. An interim final rule published in April 2026 extended compliance to 26 April 2027 for entities serving 50,000 or more people and 26 April 2028 for smaller entities and special districts.",
        "**United States, private sector** — the 2024 technical rule covers state and local government, not private companies, but businesses serving the public should still treat website accessibility as an ADA risk and use WCAG as their working benchmark.",
      ],
    },
    {
      type: "p",
      text: "For online shops in particular, accessibility now sits alongside payment security and checkout design as a core requirement; our [ecommerce website development guide](/blog/ecommerce-website-development) covers the wider build.",
    },

    { type: "h2", text: "Testing: automated tools plus human judgement" },
    {
      type: "p",
      text: "The W3C is direct about the limits of automation: evaluation tools cannot determine accessibility, they can only assist in doing so. Automated checkers are excellent at catching missing labels, empty links and contrast failures at scale, but they cannot tell whether alt text is meaningful, whether focus order makes sense, or whether an error message is understandable.",
    },
    {
      type: "steps",
      title: "A practical testing routine",
      items: [
        { title: "Automated scan", text: "Run an accessibility checker in the browser and in your build pipeline to catch regressions on every release." },
        { title: "Keyboard pass", text: "Complete each key journey — navigation, search, forms, checkout — using only the keyboard." },
        { title: "Screen reader pass", text: "Test key templates with at least one screen reader, such as NVDA on Windows or VoiceOver on macOS and iOS." },
        { title: "Zoom and reflow", text: "Zoom to 200% and 400% and check that content reflows without loss or horizontal scrolling." },
        { title: "Real users", text: "Where possible, include disabled people in usability testing; they will find issues no checklist anticipates." },
      ],
    },
    {
      type: "p",
      text: "Clear, plain writing is part of accessibility too. Run important pages through the [content readability checker](/tools/content-readability-checker) and simplify where the score suggests heavy going. Accessible sites also tend to be easier for search engines and AI systems to parse, which supports the work in our [technical SEO audit framework](/blog/technical-seo-audit-framework).",
    },
  ],
  faqs: [
    {
      question: "Which WCAG level should my website meet?",
      answer:
        "Aim for WCAG 2.2 Level AA. It is the level most regulations and procurement policies reference, and meeting 2.2 AA generally also satisfies 2.1 AA. Level AAA is not usually required for whole sites because some criteria cannot be met by all content.",
    },
    {
      question: "Can an accessibility overlay make my site compliant?",
      answer:
        "We would not rely on one. An overlay adds a script on top of the page, whereas problems such as missing labels, poor focus order or inaccessible custom components live in the underlying code and design. Fixing the source and the design system is the reliable route.",
    },
    {
      question: "Does the European Accessibility Act apply to businesses outside the EU?",
      answer:
        "It can. The Act applies to in-scope products and services placed on the EU market, so a non-EU business selling to EU consumers may be affected. Take legal advice on your specific situation; this is general information, not legal advice.",
    },
    {
      question: "How often should I test accessibility?",
      answer:
        "Run automated checks on every release, do keyboard and screen reader testing whenever key templates or journeys change, and commission a fuller manual audit at least annually or before a major redesign.",
    },
  ],
  conclusion: [
    "Accessibility in modern web design is mostly about getting the basics right, early and systematically: contrast in the colour tokens, labels in the form components, real buttons instead of clickable divs, and testing with keyboards and screen readers as well as scanners. Do that, and compliance becomes a by-product of good craft rather than a last-minute scramble.",
    "If you want an accessibility review of your current site or a new build designed to WCAG 2.2 AA from the start, our [web development team](/services/website-development) can help — [contact us](/contact) to discuss an audit.",
  ],
  sources: [
    { title: "Web Content Accessibility Guidelines (WCAG) 2.2", publisher: "W3C", url: "https://www.w3.org/TR/WCAG22/", date: "2024-12-12" },
    { title: "What's New in WCAG 2.2", publisher: "W3C Web Accessibility Initiative", url: "https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/", date: "2023-10-05" },
    { title: "The WebAIM Million: 2026 report", publisher: "WebAIM", url: "https://webaim.org/projects/million/", date: "2026-03-30" },
    { title: "Read Me First — ARIA Authoring Practices Guide", publisher: "W3C Web Accessibility Initiative", url: "https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/" },
    { title: "Selecting Web Accessibility Evaluation Tools", publisher: "W3C Web Accessibility Initiative", url: "https://www.w3.org/WAI/test-evaluate/tools/selecting/" },
    { title: "European Accessibility Act", publisher: "European Commission", url: "https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en" },
    { title: "European Accessibility Act Compliance: What Businesses in the EU Market Need to Know", publisher: "Greenberg Traurig", url: "https://www.gtlaw.com/en/insights/2025/7/european-accessibility-act-compliance-what-businesses-in-the-eu-market-need-to-know", date: "2025-07-21" },
    { title: "Fact Sheet: New Rule on the Accessibility of Web Content and Mobile Apps Provided by State and Local Governments", publisher: "U.S. Department of Justice (ADA.gov)", url: "https://www.ada.gov/resources/2024-03-08-web-rule/" },
  ],
  related: ["website-redesign-guide", "mobile-first-website-design", "high-converting-business-website", "ecommerce-website-development"],
  services: ["website-development"],
  tools: ["content-readability-checker"],
};
