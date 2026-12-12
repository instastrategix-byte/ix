import type { Article } from "../types";

export const article: Article = {
  slug: "high-converting-business-website",
  title: "What Makes a High-Converting Business Website?",
  metaTitle: "What Makes a High-Converting Business Website?",
  metaDescription:
    "The site-wide principles behind business websites that turn visitors into enquiries: value proposition, trust, speed, CTAs, forms — plus a scorecard.",
  excerpt:
    "Conversion is rarely won on one page. These are the site-wide principles that turn visitors into enquiries — plus a scorecard to rate your own website against them.",
  category: "Web Development",
  primaryKeyword: "high-converting website",
  relatedKeywords: [
    "how to make a business website that converts",
    "why is my website not getting enquiries",
    "website trust signals",
    "website call to action best practices",
    "website conversion checklist",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Visitors decide quickly whether a site is worth their time, so every key page must state who you help, with what, and why you, within seconds.",
    "Navigation should lead to conversion paths, not mirror your organisation chart; every important page needs an obvious next step.",
    "Trust comes from specifics — upfront pricing guidance, real contact details, verifiable proof — more than from badges and slogans.",
    "Speed, mobile usability and short forms are conversion features, not technical extras.",
    "Score your site against a consistent checklist before redesigning; most gains come from fixing a few weak principles site-wide.",
  ],
  intro: [
    "When a business website underperforms, the usual reaction is to blame the design and commission a new one. Months later the new site looks fresher, but enquiries are much the same. Usually the visual design was never the main problem. The site failed on a handful of principles that apply to every page: it did not say clearly what the business does, made the next step hard to find, gave visitors little reason to trust it, or was slow and awkward on a phone.",
    "This article sets out those site-wide principles and ends with a scorecard you can use to rate your own site. It deliberately does not cover the anatomy of a single campaign page — that is in our guide to [landing page design for lead generation](/blog/landing-page-design-lead-generation) — or how to run experiments, which belongs to [UX and conversion rate optimisation](/blog/ux-conversion-rate-optimisation).",
  ],
  body: [
    { type: "h2", text: "Principle 1: A value proposition visitors grasp in seconds" },
    {
      type: "p",
      text: "Nielsen Norman Group's analysis of dwell-time research found that the likelihood of a visitor leaving is highest in the first few seconds, and concluded that pages need to communicate their value proposition within about 10 seconds to earn longer attention. For most business sites, that means the top of the homepage and every service page must answer three questions without scrolling: what do you do, who is it for, and why should I choose you?",
    },
    {
      type: "compare",
      title: "Vague versus specific headlines",
      left: {
        label: "Says nothing",
        items: [
          "“Innovative solutions for a changing world”",
          "“Your trusted partner in success”",
          "“Excellence, delivered”",
        ],
      },
      right: {
        label: "Says what, who and why",
        items: [
          "“Commercial roofing repairs across Greater Manchester, with 24-hour call-out”",
          "“Bookkeeping for UK restaurants, fixed monthly fee, Xero certified”",
          "“IT support for law firms of 10–100 staff, with a four-hour response guarantee”",
        ],
      },
    },
    {
      type: "p",
      text: "The examples on the right are hypothetical, but notice the pattern: a concrete service, a defined audience and one differentiator that can be checked. If you cannot write that sentence for your business, the website is not the first thing to fix — your [brand positioning](/blog/brand-positioning-digital-identity) is.",
    },

    { type: "h2", text: "Principle 2: Navigation that leads to conversion paths" },
    {
      type: "p",
      text: "Many business sites organise navigation the way the company sees itself — About, Our Story, Divisions, News — rather than the way buyers think: what problem do you solve, how much does it cost, can I trust you, how do I start? A high-converting site maps its structure to those buying questions.",
    },
    {
      type: "flow",
      title: "A typical conversion path on a service business site",
      items: ["Search or ad", "Service page", "Proof: case study or reviews", "Pricing or process", "Enquiry form", "Thank-you page"],
    },
    {
      type: "ul",
      items: [
        "Name navigation items in customers' words — “Boiler repair”, not “Heating Solutions Division”.",
        "Give every important page a primary next step, and keep the main call to action visible in the header.",
        "Link related pages to each other so visitors can move from a service to proof to pricing without returning to the menu.",
        "Show the main navigation on desktop rather than hiding it behind a menu icon; NN/g's research found hidden navigation reduced discoverability.",
      ],
    },

    { type: "h2", text: "Principle 3: Trust signals that are specific and verifiable" },
    {
      type: "p",
      text: "NN/g's research on trustworthy design identifies four factors that consistently shape whether people trust a site: design quality, upfront disclosure, comprehensive and current content, and connection to the rest of the web. In practice those translate into things visitors can check.",
    },
    {
      type: "table",
      caption: "Trust signals: what works and what to avoid",
      head: ["Signal", "Stronger", "Weaker"],
      rows: [
        ["Contact details", "Phone number, address and named people", "A contact form only"],
        ["Pricing", "Typical price ranges or “from” prices and what affects them", "“Contact us for a quote” on every page"],
        ["Proof", "Case studies with the problem, approach and measurable outcome", "Anonymous one-line testimonials"],
        ["Third-party validation", "Links to independent review profiles and accreditations", "Unlinked badges and logos"],
        ["Freshness", "Dated articles, current team, current copyright year", "A news page last updated years ago"],
      ],
    },
    {
      type: "p",
      text: "Two details from the same research are worth noting. People appreciated sites that were upfront about costs, fees and policies, and grew suspicious when information was withheld or gated behind sign-ups. And testimonials hosted on external review sites were trusted more than those published on the company's own site. Small errors — typos, broken links — damaged credibility quickly.",
    },

    { type: "h2", text: "Principle 4: Speed and mobile usability as conversion features" },
    {
      type: "p",
      text: "A visitor who waits for a page, mis-taps a tiny button or loses their place when the layout jumps is less likely to enquire. Google's self-assessment questions for page experience — is the page served securely, does it display well on mobile, does it avoid intrusive interstitials, does it pass Core Web Vitals — make a sensible minimum standard for any business site, regardless of search.",
    },
    {
      type: "ul",
      items: [
        "Check field data for your key templates, not just the homepage; our [Core Web Vitals guide](/blog/core-web-vitals-guide) explains how to diagnose problems.",
        "Review the full enquiry journey on a phone, using mobile data, from search result to thank-you page.",
        "Replace full-screen pop-ups with small banners or inline offers.",
        "Make phone numbers tappable and addresses open in a maps app.",
      ],
    },
    {
      type: "p",
      text: "Our guide to [mobile-first website design](/blog/mobile-first-website-design) covers the design process behind these checks.",
    },

    { type: "h2", text: "Principle 5: Calls to action that match the visitor's stage" },
    {
      type: "p",
      text: "Not every visitor is ready to book a call. Someone reading a blog article in the evening may welcome a checklist or a price guide; someone on your pricing page may want a consultation today. A site with only one heavy commitment — “Contact us” — loses the people in between.",
    },
    {
      type: "table",
      caption: "Matching calls to action to intent",
      head: ["Visitor stage", "Typical page", "Appropriate call to action"],
      rows: [
        ["Researching the problem", "Blog article or guide", "Download a checklist, use a free tool, subscribe"],
        ["Comparing options", "Service page or case study", "See pricing, view examples, request a sample"],
        ["Ready to act", "Pricing or contact page", "Book a call, request a quote, call now"],
      ],
    },
    {
      type: "p",
      text: "Write button labels that describe the outcome — “Get my fixed-price quote” rather than “Submit” — and keep one visually dominant action per section so visitors are not choosing between five equal buttons.",
    },

    { type: "h2", text: "Principle 6: Short forms and content that answers objections" },
    { type: "h3", text: "Forms" },
    {
      type: "p",
      text: "Every field is a small cost to the visitor. NN/g's form-usability guidance starts with keeping forms short — removing fields you can derive, collect later or do without — and cites a study in which forms following its guidelines produced error-free first submissions 78% of the time, against 42% for forms that broke them. Ask only for what you need to respond well; budget, timeline and company size can often wait for the first conversation.",
    },
    { type: "h3", text: "Objection-handling content" },
    {
      type: "p",
      text: "Visitors arrive with doubts: is this too expensive, will it work for a business like mine, how long does it take, what if I'm unhappy? Pages that answer those doubts directly — through FAQs, process explanations, guarantees and relevant case studies — remove reasons to delay. NN/g's eyetracking work on the F-shaped scanning pattern suggests putting the key points in the first two paragraphs, using informative subheadings and bolding important phrases, because many visitors will scan rather than read.",
    },
    {
      type: "answer",
      question: "Why is my website getting traffic but no enquiries?",
      text: "Usually because visitors cannot quickly see that you solve their specific problem, cannot find a clear next step, do not yet trust you, or find the enquiry process too much effort. Check that key pages state what you do and for whom, offer an obvious call to action, show verifiable proof and pricing guidance, and use a short form that works well on a phone.",
    },

    { type: "h2", text: "A scorecard for your own website" },
    {
      type: "p",
      text: "Rate each principle from 0 to 2 for your homepage and your three most important service pages: 0 means absent, 1 partly met, 2 fully met. The total matters less than the pattern — a principle that scores low across every page points to a site-wide fix, usually in a template.",
    },
    {
      type: "table",
      caption: "High-converting website scorecard (0 = absent, 1 = partial, 2 = fully met)",
      head: ["Principle", "Question to ask", "Score 0–2"],
      rows: [
        ["Value proposition", "Could a stranger say what we do, for whom and why us after five seconds?", "—"],
        ["Conversion paths", "Does every key page offer an obvious, relevant next step?", "—"],
        ["Trust", "Are contact details, proof, pricing guidance and third-party validation visible?", "—"],
        ["Speed and mobile", "Do key templates pass Core Web Vitals and work one-handed on a phone?", "—"],
        ["Calls to action", "Are there options for visitors at different stages, with outcome-led labels?", "—"],
        ["Forms", "Does every field earn its place, and do errors explain how to fix them?", "—"],
        ["Objection handling", "Do pages answer cost, fit, timing and risk questions directly?", "—"],
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Measure before and after",
      text: "Record your current enquiry conversion rate per page before changing anything, so you can tell whether fixes worked. Our [conversion rate calculator](/tools/conversion-rate-calculator) does the arithmetic, and the [UTM builder](/tools/utm-builder) keeps campaign traffic separable in your analytics.",
    },
  ],
  faqs: [
    {
      question: "What is a good conversion rate for a business website?",
      answer:
        "There is no universal benchmark worth relying on, because rates vary enormously by industry, traffic source, offer and how a conversion is defined. The most useful comparison is with your own site over time, measured per page and per traffic source.",
    },
    {
      question: "Do I need a redesign to improve conversions?",
      answer:
        "Often not. Clearer headlines, better calls to action, shorter forms, visible proof and faster templates can be implemented on an existing site. A redesign makes sense when the platform itself blocks these changes; our website redesign guide covers how to plan one safely.",
    },
    {
      question: "How many calls to action should a page have?",
      answer:
        "One primary action per page or section, repeated where it makes sense, plus a lower-commitment secondary option for visitors who are not ready. Several competing actions of equal weight tend to dilute attention.",
    },
    {
      question: "Are trust badges worth adding?",
      answer:
        "Only when they are relevant and verifiable — an accreditation customers recognise, linked to the awarding body, or a review score linked to the independent profile. Generic badges add clutter without adding credibility.",
    },
  ],
  conclusion: [
    "High-converting business websites are built on a short list of principles applied consistently: say clearly what you do and for whom, lead every visitor to a sensible next step, prove your claims in ways people can check, and remove friction from speed, mobile use and forms. Score your site honestly, fix the weakest principle across every template, and measure the result.",
    "If you would like experts to review and rebuild your site around these principles, our [website development team](/services/website-development) designs for conversion from the first wireframe — and you can [contact us](/contact) for an initial review.",
  ],
  sources: [
    { title: "How Long Do Users Stay on Web Pages?", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/", date: "2011-09-11" },
    { title: "Trustworthiness in Web Design: 4 Credibility Factors", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/trustworthy-design/", date: "2016-05-08" },
    { title: "Hamburger Menus and Hidden Navigation Hurt UX Metrics", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/hamburger-menus/", date: "2016-06-26" },
    { title: "Website Forms Usability: Top 10 Recommendations", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/web-form-design/", date: "2016-05-01" },
    { title: "F-Shaped Pattern of Reading on the Web: Misunderstood, But Still Relevant (Even on Mobile)", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/", date: "2017-11-12" },
    { title: "Understanding page experience in Google Search results", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/page-experience" },
    { title: "Avoid intrusive interstitials and dialogs", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials" },
  ],
  related: ["landing-page-design-lead-generation", "ux-conversion-rate-optimisation", "mobile-first-website-design", "website-redesign-guide"],
  services: ["website-development", "branding"],
  tools: ["conversion-rate-calculator", "utm-builder"],
};
