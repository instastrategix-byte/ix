import type { ServiceDetail } from "./types";

export const service: ServiceDetail = {
  slug: "ecommerce",
  metaTitle: "Ecommerce Growth: Shopify, CRO, Feeds & Retention",
  metaDescription:
    "Shopify and headless storefronts, conversion optimisation, product feeds and retention built to grow order value and repeat purchases. See how we work.",
  headline: "Ecommerce growth from the storefront to the second order",
  standfirst:
    "We build and improve Shopify and headless stores, fix what stops shoppers checking out, keep your product feeds clean and set up the flows that bring customers back.",
  overview: [
    "Most online stores do not lose money in one place. They lose it in many small ones: a slow product page on mobile, a confusing variant picker, shipping costs revealed too late, products disapproved in Google Merchant Center, and customers who buy once and never hear from you again.",
    "Our ecommerce work treats the store as one system. We look at how shoppers find products, what happens on category, product, cart and checkout pages, how your catalogue appears in Google Shopping and Meta, and what happens after the first order. Then we fix the biggest leaks first and measure each change against revenue, not clicks.",
    "We work mainly on Shopify, including Shopify Plus, and build headless storefronts with Next.js and Shopify's Storefront API when a brand needs more control over speed or content. Paid search and email marketing are separate services, and we work closely with those teams so the store, the feeds and the campaigns pull in the same direction.",
  ],
  signals: [
    "Plenty of traffic reaches product pages, but few shoppers add to cart or finish checkout.",
    "Products are regularly disapproved or limited in Google Merchant Center or the Meta catalogue.",
    "Your theme is slow on mobile and weighed down by apps you no longer use.",
    "Most customers buy once and never return.",
    "Category and product pages rarely appear in organic search for the things you sell.",
    "You cannot say with confidence which changes to the store moved revenue.",
  ],
  audience: [
    {
      title: "Direct-to-consumer brands on Shopify",
      description:
        "Brands with an established store that want to convert more of the traffic they already pay for and grow repeat purchases.",
    },
    {
      title: "Brands outgrowing their theme",
      description:
        "Stores that need more speed, flexibility or content control than a standard theme allows, and are weighing a rebuild or a headless move.",
    },
    {
      title: "Retailers moving platforms",
      description:
        "Businesses migrating from WooCommerce, Magento or a custom platform to Shopify who need products, customers, orders and search visibility carried across safely.",
    },
    {
      title: "Teams with paid and email in-house",
      description:
        "Marketing teams who run their own ads or email and need a partner to own the storefront, feeds and conversion work.",
    },
  ],
  notFor: [
    "Brand-new stores with no products, traffic or sales history yet. A well-chosen Shopify theme and a focus on finding customers will serve you better at that stage.",
    "Marketplace-only sellers on Amazon or eBay with no plans for their own store. Our work centres on stores you own and control.",
  ],
  deliverables: [
    {
      title: "Storefront build and replatforming",
      description: "A fast, reliable store your team can run day to day.",
      items: [
        "Shopify and Shopify Plus theme builds and rebuilds",
        "Headless storefronts with Next.js and the Storefront API",
        "Migration of products, customers, orders and URLs",
        "App audit and removal of unused scripts",
        "Checkout, payments, shipping and tax configuration",
      ],
    },
    {
      title: "Conversion rate optimisation",
      description: "Find where shoppers drop out and test fixes on the pages closest to revenue.",
      items: [
        "Funnel analysis from landing page to order confirmation",
        "Product and category page UX review",
        "Cart and checkout friction audit",
        "A/B tests on product, collection and cart templates",
        "Site search, filtering and merchandising improvements",
      ],
    },
    {
      title: "Product feeds and catalogues",
      description: "Clean, complete product data wherever your products are shown.",
      items: [
        "Google Merchant Center set-up, diagnostics and disapproval fixes",
        "Meta catalogue set-up and sync",
        "Feed rules for titles, attributes and custom labels",
        "Product data enrichment and taxonomy mapping",
      ],
    },
    {
      title: "Retention and lifecycle",
      description: "The on-site and post-purchase experience that earns the second order.",
      items: [
        "Retention audit of repeat rate and purchase intervals",
        "Lifecycle flow map for welcome, browse, cart, post-purchase and win-back",
        "Subscriptions, bundles and loyalty set-up",
        "Customer segmentation for email, SMS and paid audiences",
      ],
    },
    {
      title: "Ecommerce SEO",
      description: "Category and product pages that can be found for what you sell.",
      items: [
        "Collection and faceted navigation crawl control",
        "Product and category page optimisation",
        "Product, offer and review structured data",
        "Duplicate and variant URL clean-up",
      ],
    },
  ],
  process: [
    {
      title: "Store audit",
      timing: "Weeks 1–3",
      description:
        "We review analytics, Shopify reports, the funnel, Merchant Center diagnostics, theme and app performance, and your customer and order data to find where revenue is leaking.",
      outputs: ["Store audit", "Funnel analysis", "Feed health report"],
    },
    {
      title: "Prioritised plan",
      timing: "Weeks 3–4",
      description:
        "Findings are scored by likely revenue impact and effort, then grouped into quick fixes, tests and larger projects such as a theme rebuild or migration.",
      outputs: ["Prioritised roadmap", "Measurement and tracking plan"],
    },
    {
      title: "Fix the foundations",
      timing: "Months 1–2",
      description:
        "Tracking is checked first so results can be trusted. Then we fix speed, feed errors, broken journeys and checkout friction before running any tests.",
      outputs: ["Tracking verified", "Feed fixes live", "Performance and UX fixes shipped"],
    },
    {
      title: "Build and test",
      timing: "Month 2 onwards",
      description:
        "We run A/B tests on the highest-traffic templates, ship merchandising and content changes, and set up or improve lifecycle flows with your email team.",
      outputs: ["Test results and learnings", "New or improved flows"],
    },
    {
      title: "Report and re-plan",
      timing: "Monthly and quarterly",
      description:
        "Each month we report what changed and what it did to revenue, conversion and retention. Each quarter we revisit the roadmap against the data.",
      outputs: ["Monthly report", "Quarterly roadmap review"],
    },
  ],
  metrics: [
    { name: "Conversion rate by device and channel", why: "The share of sessions that become orders, split so a mobile or channel problem is not hidden by the average." },
    { name: "Average order value", why: "Shows whether bundles, thresholds and merchandising are increasing basket size." },
    { name: "Funnel step completion", why: "Product view to cart, cart to checkout and checkout to order pinpoint where shoppers are dropping out." },
    { name: "Repeat purchase rate", why: "How many customers come back for a second order, the clearest sign retention work is paying off." },
    { name: "Customer lifetime value", why: "Revenue per customer over time tells you how much you can afford to spend acquiring the next one." },
    { name: "Feed approval and coverage", why: "Products disapproved or missing from Merchant Center or Meta cannot appear in Shopping ads or free listings." },
  ],
  engagements: [
    {
      name: "Ecommerce audit and roadmap",
      description:
        "A one-off review of storefront, funnel, feeds, retention and ecommerce SEO with a prioritised plan your team can act on.",
      timeline: "3–4 weeks",
      bestFor: "Brands that want a clear diagnosis before committing to a build or retainer.",
    },
    {
      name: "Store build or migration",
      description:
        "A new Shopify theme, a headless storefront or a replatform, including data migration, redirects, tracking and launch support.",
      timeline: "Typically 8–16 weeks, depending on catalogue size and integrations",
      bestFor: "Stores that have outgrown their theme or platform.",
    },
    {
      name: "Ongoing ecommerce growth",
      description:
        "Monthly CRO, feed management, retention and SEO work with testing, reporting and a named lead.",
      timeline: "Monthly, with a 6-month initial term",
      bestFor: "Established stores that want continuous improvement run end to end.",
    },
  ],
  stack: ["Shopify", "Shopify Plus", "Next.js", "Shopify Storefront API", "Google Merchant Center", "Meta Commerce Manager", "Klaviyo", "GA4", "Google Tag Manager", "Hotjar", "Recharge"],
  faqs: [
    {
      question: "Should we go headless or stay on a Shopify theme?",
      answer:
        "Most stores are best served by a well-built Shopify theme: it is quicker to launch, cheaper to run and easy for your team to manage. Headless makes sense when you need content-heavy experiences, very fine control over performance or several storefronts on one back end. We will recommend the simpler option unless the case for headless is clear.",
    },
    {
      question: "How is this different from your email marketing service?",
      answer:
        "Here we map the retention journey, segment customers and make sure the store captures and passes the right data. Our email marketing service writes, designs and runs the campaigns and flows themselves. The two work well together, but either works on its own.",
    },
    {
      question: "Do you run our Shopping ads too?",
      answer:
        "Campaign management sits with our Google Ads service. Within ecommerce we own the product feed: clean titles, attributes, custom labels and Merchant Center health, which every Shopping and Performance Max campaign depends on.",
    },
    {
      question: "Can you migrate us to Shopify without losing sales or rankings?",
      answer:
        "We move products, customers and order history, map every important URL to its new home, and test checkout, payments and tracking before switching over. We then monitor sales and Search Console closely after launch so any issue is fixed quickly.",
    },
    {
      question: "How long before CRO shows results?",
      answer:
        "Fixes to obvious problems such as broken journeys or slow pages can show up within weeks. Testing takes longer because each test needs enough orders to give a reliable answer, so lower-traffic stores run fewer, bolder tests.",
    },
    {
      question: "What access do you need to start?",
      answer:
        "Collaborator access to Shopify, GA4 and Merchant Center, read access to your email platform, and a conversation about margins, best sellers and customer profile. A named contact who can approve changes keeps work moving.",
    },
  ],
  relatedServices: ["email-marketing", "google-ads", "website-development", "seo"],
  tools: ["conversion-rate-calculator", "roi-roas-calculator", "schema-generator", "utm-builder"],
  guides: ["ecommerce-website-development", "ecommerce-seo-guide", "ux-conversion-rate-optimisation", "email-marketing-automation", "core-web-vitals-guide"],
};
