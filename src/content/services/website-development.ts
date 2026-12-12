import type { ServiceDetail } from "./types";

export const service: ServiceDetail = {
  slug: "website-development",
  metaTitle: "Website Development: Fast, Accessible Next.js Sites",
  metaDescription:
    "Next.js and headless websites designed to convert, built for Core Web Vitals and WCAG 2.2 AA, with a CMS your team can use. See what is included and how we work.",
  headline: "Websites built to load fast, read clearly and turn visitors into enquiries",
  standfirst:
    "Design, build and launch on a modern stack, with performance, accessibility and search built in from the first sprint rather than bolted on at the end.",
  overview: [
    "A website is usually the place where every other marketing channel ends up. Ads, search, email and social all send people there, and if the page is slow, confusing or hard to use on a phone, the money spent getting them there is wasted.",
    "Many business sites have grown by accident: a theme bought years ago, plugins stacked on plugins, and content nobody on the team can edit without breaking a layout. They are slow, they are hard to change, and nobody can say with confidence which pages produce enquiries.",
    "We design and build sites around what your buyers need to see before they get in touch, on a stack that stays fast and maintainable: Next.js and React, Tailwind, a headless CMS your team can edit, and hosting on Vercel. Speed, accessibility and SEO are acceptance criteria for every page, and once the site is live we keep testing and improving it rather than calling it finished.",
  ],
  signals: [
    "Your site feels slow on mobile and fails Core Web Vitals in Search Console.",
    "Small content changes need a developer, so they wait weeks or never happen.",
    "Traffic arrives from ads and search, but very few visitors enquire or buy.",
    "The design no longer reflects the business you have become.",
    "You are stuck on an ageing platform or theme and worried a move will cost you rankings.",
    "Nobody can tell you which pages or forms actually produce leads.",
  ],
  audience: [
    {
      title: "Service and B2B businesses",
      description:
        "Firms that win work through enquiries and need a site that explains what they do clearly and makes it easy to get in touch.",
    },
    {
      title: "SaaS and product companies",
      description:
        "Teams that need a fast marketing site, landing pages they can ship without engineering tickets, and clean tracking into their product funnel.",
    },
    {
      title: "Growing brands outgrowing a template",
      description:
        "Businesses whose off-the-shelf theme or page builder has become slow, fragile or limiting as content and traffic grow.",
    },
    {
      title: "Teams planning a redesign or re-platform",
      description:
        "Companies moving from WordPress, Wix, Squarespace or a legacy CMS who need the move handled without losing search visibility.",
    },
  ],
  notFor: [
    "Anyone who needs a simple brochure page live this week. A good template or site builder is quicker and cheaper for that.",
    "Projects where the design is fixed and only needs coding with no input on structure, content or conversion. We do our best work when we can shape the whole page.",
    "Businesses without anyone who can supply content or make decisions. A site cannot launch on schedule without copy, approvals and a named owner.",
  ],
  deliverables: [
    {
      title: "Strategy and design",
      description: "Decide what each page needs to do before anything is drawn, then design it for real devices.",
      items: [
        "Discovery workshop and stakeholder interviews",
        "Sitemap, page goals and user journeys",
        "Wireframes for key templates",
        "Responsive UI design in Figma, mobile first",
        "Clickable prototype for review before build",
      ],
    },
    {
      title: "Build and performance",
      description: "A codebase that is fast by default and easy for the next developer to pick up.",
      items: [
        "Next.js and React build with Tailwind CSS",
        "Reusable component library matched to the design",
        "Core Web Vitals budgets for LCP, INP and CLS",
        "Image, font and script optimisation",
        "WCAG 2.2 AA accessibility testing with keyboard and screen reader checks",
      ],
    },
    {
      title: "Content management",
      description: "A CMS shaped around your content, so your team can publish without a developer.",
      items: [
        "Headless CMS set-up in Sanity or Contentful",
        "Structured content models and flexible page sections",
        "Live preview and editorial roles",
        "CMS training session and written editor guide",
      ],
    },
    {
      title: "SEO-ready launch and migration",
      description: "Protect what you already rank for and give new pages the best start.",
      items: [
        "Redirect map from old URLs to new",
        "Metadata, canonical tags and XML sitemap",
        "Structured data for key page types",
        "Analytics, GA4 events and conversion tracking set-up",
        "Pre-launch QA and post-launch monitoring",
      ],
    },
    {
      title: "Conversion optimisation",
      description: "Keep improving the live site using evidence rather than opinion.",
      items: [
        "Funnel and form analysis",
        "Session recordings and heatmap review",
        "A/B test planning, build and analysis",
        "Landing pages for campaigns",
      ],
    },
  ],
  process: [
    {
      title: "Discovery",
      timing: "Weeks 1–2",
      description:
        "We review your current site, analytics and Search Console, talk to your team about customers and sales, and agree what the new site must achieve and how we will measure it.",
      outputs: ["Project brief", "Sitemap and page goals", "Content and migration plan"],
    },
    {
      title: "Design",
      timing: "Weeks 2–5",
      description:
        "Wireframes come first so structure and messaging are settled before visual design. We then design key templates for mobile and desktop and test them as a clickable prototype.",
      outputs: ["Wireframes", "UI designs", "Clickable prototype"],
    },
    {
      title: "Build",
      timing: "Weeks 4–10",
      description:
        "We build in short sprints on a staging site you can review throughout. Components, CMS models and integrations are built together, with performance and accessibility checked as each template is finished.",
      outputs: ["Staging site", "Configured CMS", "Component library"],
    },
    {
      title: "Content and QA",
      timing: "Weeks 8–11",
      description:
        "Content is loaded and checked, redirects are tested, and the site goes through cross-browser, device, accessibility and performance testing before sign-off.",
      outputs: ["QA report", "Tested redirect map", "Editor training"],
    },
    {
      title: "Launch",
      timing: "Usually weeks 10–12",
      description:
        "We deploy, verify tracking, submit sitemaps and watch crawl errors, rankings and conversions closely through the first weeks after launch.",
      outputs: ["Live site", "Launch checklist", "Post-launch monitoring report"],
    },
    {
      title: "Improve",
      timing: "Ongoing after launch",
      description:
        "With real traffic on the new site, we look for drop-off points, run A/B tests on the pages closest to revenue and ship improvements on a regular cadence.",
      outputs: ["Test roadmap", "Monthly improvement report"],
    },
  ],
  metrics: [
    { name: "Conversion rate by page and source", why: "Shows which pages and channels turn visitors into enquiries or sales, and where the site is losing them." },
    { name: "Core Web Vitals (field data)", why: "LCP, INP and CLS from real visitors affect both search visibility and whether people stay long enough to act." },
    { name: "Form and funnel completion", why: "Drop-off between steps points to the exact field, page or message that needs work." },
    { name: "Accessibility issues", why: "Open WCAG 2.2 AA issues by severity, so accessibility is tracked like any other defect rather than assumed." },
    { name: "Organic visibility after launch", why: "Indexed pages, clicks and impressions before and after launch confirm a migration has not lost ground." },
    { name: "Publishing speed", why: "How quickly your team can get a new page or change live without a developer is a direct measure of whether the CMS works." },
  ],
  engagements: [
    {
      name: "Website design and build",
      description:
        "Discovery, design, build, CMS, migration and launch for a new marketing site or a full redesign.",
      timeline: "Typically 8–14 weeks, depending on size and content readiness",
      bestFor: "Businesses replacing or redesigning their main website.",
    },
    {
      name: "Landing pages and site sprints",
      description:
        "Focused design and build work on part of a site: campaign landing pages, a new section, a performance fix or an accessibility remediation.",
      timeline: "2–6 weeks per sprint",
      bestFor: "Teams with a sound site that needs specific pages or problems fixed.",
    },
    {
      name: "Ongoing optimisation and support",
      description:
        "Monthly development, A/B testing, performance monitoring and content support for a live site.",
      timeline: "Monthly, with a 3-month initial term",
      bestFor: "Businesses that want the site to keep improving after launch.",
    },
  ],
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Sanity", "Contentful", "Shopify", "Vercel", "Figma", "GA4", "Google Tag Manager", "PageSpeed Insights"],
  faqs: [
    {
      question: "How long does a new website take?",
      answer:
        "Most marketing sites take somewhere between eight and fourteen weeks from discovery to launch. The biggest variable is usually content: projects move fastest when copy and images are ready, or when we write them as part of the scope.",
    },
    {
      question: "Why Next.js rather than WordPress?",
      answer:
        "Next.js gives us fine control over performance, accessibility and SEO, and a headless CMS keeps editing separate from the code, so there are fewer plugins to update and less to break. WordPress is a reasonable choice for some sites, and we will tell you if we think it suits you better.",
    },
    {
      question: "Will we be able to edit the site ourselves?",
      answer:
        "Yes. We set up Sanity or Contentful with content models and page sections designed around how your team works, then train your editors. Most day-to-day changes, including new pages built from existing sections, need no developer.",
    },
    {
      question: "Will we lose our Google rankings when we move?",
      answer:
        "A migration always carries some risk, but most losses come from missing redirects, changed content or blocked pages. We map every important URL, carry over metadata and structured data, test before launch and monitor Search Console afterwards so problems are caught and fixed quickly.",
    },
    {
      question: "What does WCAG 2.2 AA mean for our site?",
      answer:
        "It is the accessibility standard most organisations and regulators point to. In practice it means readable contrast, full keyboard use, clear focus states, meaningful labels and content that works with screen readers. We test against it during build, not as an afterthought.",
    },
    {
      question: "Who owns the code and the site?",
      answer:
        "You do. The code lives in a repository you own, and the hosting, CMS and analytics accounts are set up in your name. If you later move to another team, everything comes with you.",
    },
    {
      question: "Do you run A/B tests after launch?",
      answer:
        "Yes, as part of ongoing optimisation. We prioritise tests by traffic and closeness to revenue, run them long enough to reach a clear answer, and report what we learned even when a variant loses.",
    },
  ],
  relatedServices: ["seo", "branding", "ecommerce"],
  tools: ["seo-meta-preview", "schema-generator", "conversion-rate-calculator", "sitemap-validator"],
  guides: ["high-converting-business-website", "nextjs-website-development", "core-web-vitals-guide", "web-accessibility-guide", "website-redesign-guide"],
};
