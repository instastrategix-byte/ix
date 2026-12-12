import type { Article } from "../types";

export const article: Article = {
  slug: "ecommerce-website-development",
  title: "Ecommerce Website Development Strategy",
  metaTitle: "Ecommerce Website Development: Platform to Launch",
  metaDescription:
    "Plan an ecommerce build: choose between Shopify, WooCommerce, headless or custom, structure your catalogue, design checkout, handle PCI DSS and launch safely.",
  excerpt:
    "The decisions that shape an online shop for years — platform, catalogue data, checkout, integrations and payment security — made in the right order, with a launch plan to match.",
  category: "Web Development",
  primaryKeyword: "ecommerce website development",
  relatedKeywords: [
    "shopify vs woocommerce vs headless",
    "how to plan an ecommerce website build",
    "pci dss for ecommerce websites",
    "ecommerce checkout best practices",
    "when to choose headless commerce",
    "ecommerce erp and inventory integration",
  ],
  searchIntent: "commercial",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Choose the platform last, after you have written down your catalogue, integration and checkout requirements; the requirements usually make the choice for you.",
    "Clean, structured product data is the foundation of search, filtering, feeds and SEO — decide where it lives before you design templates.",
    "Checkout is where most revenue is lost: Baymard's research puts the average documented cart abandonment rate at just over 70%.",
    "Hosted platforms reduce your PCI DSS burden but do not remove it; scripts on payment pages now carry explicit requirements.",
    "Launch in stages with a rehearsed cutover, redirects and order-flow testing, not a single big-bang switch.",
  ],
  intro: [
    "An ecommerce website is not a brochure site with a basket attached. It is an operational system that touches stock, finance, fulfilment, customer service and marketing — and the platform you choose will shape what each of those teams can do for years.",
    "That is why the most expensive ecommerce mistakes are made before any design work starts: a platform chosen for its theme gallery rather than its integrations, a catalogue structure that cannot support filtering, or a payment setup nobody checked against PCI requirements. This guide sets out a strategy for getting those early decisions right, and a launch plan that protects revenue on the way in.",
  ],
  body: [
    { type: "h2", text: "Start with requirements, not platforms" },
    {
      type: "p",
      text: "Before comparing Shopify, WooCommerce or anything else, write a one-page requirements brief. It should answer questions that reveal the true shape of the business rather than the look of the shop.",
    },
    {
      type: "ul",
      items: [
        "**Catalogue** — how many products and variants, how often they change, and whether you sell bundles, subscriptions, made-to-order or B2B price lists.",
        "**Markets** — currencies, languages, tax regimes and shipping zones, now and in two years.",
        "**Systems** — which ERP, inventory, accounting, CRM and fulfilment tools must stay, and which direction data flows between them.",
        "**Content** — how much editorial and landing-page content the marketing team needs to publish without a developer.",
        "**Team** — who will maintain the site after launch, and what skills they have.",
      ],
    },
    {
      type: "p",
      text: "That last point is underrated. A platform that suits your developers today but leaves your in-house team unable to update a banner will cost more in the long run than one with fewer features and more independence.",
    },

    { type: "h2", text: "Choosing a platform: hosted, open source, headless or custom" },
    {
      type: "table",
      caption: "Ecommerce platform approaches compared",
      head: ["Approach", "Best fit", "Main trade-off"],
      rows: [
        ["Hosted SaaS (e.g. Shopify)", "Most direct-to-consumer brands wanting speed to market and low operational overhead", "Less control over checkout logic and data model; reliance on apps for extras"],
        ["Open source (e.g. WooCommerce)", "Content-led businesses already on WordPress, or with unusual product logic", "You own hosting, updates, security and performance"],
        ["Headless (e.g. Shopify Storefront API, Hydrogen)", "Brands with a distinctive front end, a separate CMS, or several sales channels", "Higher build and running costs; needs ongoing developer capacity"],
        ["Custom build", "Genuinely unusual models — marketplaces, complex configurators", "Highest cost and risk; you rebuild what platforms give you for free"],
      ],
    },
    {
      type: "p",
      text: "WooCommerce has matured as a platform for larger stores: its High-Performance Order Storage moves orders into dedicated database tables, improving scalability and reliability, and has been enabled by default for new installations since WooCommerce 8.2. Existing stores must opt in, which is worth doing as part of any rebuild.",
    },
    {
      type: "answer",
      question: "When should an online store go headless?",
      text: "Go headless when your platform's themes and apps genuinely cannot deliver the storefront you need — for example a highly custom experience, content managed in a separate CMS, or commerce added to an existing application. Shopify's own documentation is candid that a headless storefront costs more to build and run than a theme and needs developers to maintain it after launch.",
    },
    {
      type: "p",
      text: "If you do go headless, the front-end framework becomes a long-term commitment. Our comparison of [Next.js and traditional website development](/blog/nextjs-website-development) covers the trade-offs in rendering, editing and hosting that apply to commerce front ends too.",
    },

    { type: "h2", text: "Architecture and catalogue data" },
    {
      type: "p",
      text: "Product data feeds almost everything: on-site search, filters, product pages, marketplace and shopping feeds, email recommendations and structured data. If it is inconsistent, every channel inherits the mess. Decide early where the master record for each attribute lives — the ERP, a product information management (PIM) system or the ecommerce platform itself — and never let two systems both believe they own the same field.",
    },
    {
      type: "steps",
      title: "Designing the catalogue model",
      items: [
        { title: "Define attributes per category", text: "List the facts shoppers filter and compare on — size, material, compatibility, wattage — and make them structured fields, not sentences in a description." },
        { title: "Separate products from variants", text: "Decide what is a distinct product with its own page and what is a variant of one, because this drives URLs, stock and reviews." },
        { title: "Plan the category tree", text: "Keep it shallow and shopper-led; use filters, not new categories, for attributes like colour." },
        { title: "Assign data ownership", text: "Name the system and the person responsible for each attribute, and how updates flow to the storefront." },
      ],
    },
    {
      type: "p",
      text: "Faceted filters create a large number of URL combinations, which is an SEO decision as much as a UX one. Agree which filter pages should be indexable with whoever owns search; our [ecommerce SEO guide](/blog/ecommerce-seo-guide) covers that in detail, and the [schema generator](/tools/schema-generator) can help you produce valid product markup for templates.",
    },

    { type: "h2", text: "Checkout and payments" },
    {
      type: "p",
      text: "Baymard Institute's analysis of 50 studies puts the average documented online cart abandonment rate at 70.22%. Its survey of reasons is instructive: excluding people who were just browsing, 40% of US shoppers who abandoned cited extra costs such as shipping, tax and fees; 19% did not trust the site with their card details; 18% were asked to create an account; and 17% found the checkout too long or complicated.",
    },
    {
      type: "p",
      text: "Each of those is a design and development decision. Baymard also reports that the average checkout in its benchmark has 11.3 form fields, while most sites need only around eight.",
    },
    {
      type: "ul",
      items: [
        "Show delivery costs and thresholds on product and basket pages, not as a surprise at the final step.",
        "Offer guest checkout prominently, and invite account creation after the order is placed.",
        "Cut optional fields, use address lookup, and validate inline with clear messages.",
        "Support the wallets your customers use, so many buyers never type a card number at all.",
        "Keep the payment step visually consistent with the rest of the site, with recognisable trust and returns information nearby.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Test checkout changes carefully",
      text: "Checkout changes have a direct revenue effect, which makes them ideal candidates for structured experiments. Our guide to [UX and conversion rate optimisation](/blog/ux-conversion-rate-optimisation) explains how to size those tests so you can trust the result.",
    },

    { type: "h2", text: "PCI DSS and payment security" },
    {
      type: "p",
      text: "Any business that accepts card payments falls under the Payment Card Industry Data Security Standard. The current version is PCI DSS v4.0.1, published by the PCI Security Standards Council in June 2024; v4.0 was retired at the end of that year. Hosted platforms carry much of the burden — Shopify, for example, states that it is certified Level 1 PCI DSS compliant and that this extends by default to all stores on its platform — but merchants still have responsibilities, including securing their own accounts and completing the validation their acquirer asks for.",
    },
    {
      type: "p",
      text: "The area that changed most in v4.0.1 is scripts on payment pages, the route used by card-skimming attacks. Requirements covering script authorisation, integrity and tamper detection took effect from 31 March 2025. For merchants who embed a provider's payment form in an iframe and validate with the shorter SAQ A, the Council's February 2025 guidance adds an eligibility criterion: you must confirm your site is not susceptible to script attacks that could affect the payment process, either by applying protective techniques yourself or by obtaining confirmation from your PCI-compliant payment provider.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Not legal or compliance advice",
      text: "PCI scope depends on exactly how payments are integrated. Confirm your validation route with your acquirer or payment provider, and treat this section as orientation rather than a compliance assessment.",
    },
    {
      type: "p",
      text: "Practically, keep payment pages as free of third-party tags as possible, prefer redirect or fully hosted payment options where they suit your experience, and maintain an inventory of every script that does load. The broader hardening steps in our guide to [website security and performance](/blog/website-security-and-performance) apply to every shop.",
    },

    { type: "h2", text: "Integrations, performance and the launch plan" },
    {
      type: "p",
      text: "Integrations are where ecommerce projects overrun. Map every data flow — orders to the ERP, stock levels from the warehouse, customers to the email platform — with its direction, frequency and failure behaviour. Decide what happens when a sync fails at 2am on a sale day; queued retries and alerts are cheaper than overselling. Performance deserves the same discipline: product listing pages with large images and many apps are typically the slowest templates on a store, so set a performance budget for them early.",
    },
    {
      type: "flow",
      title: "A staged ecommerce launch",
      items: ["Data migration rehearsal", "Integration testing", "Test orders end to end", "Redirects & tracking", "Soft launch", "Full cutover"],
    },
    {
      type: "ol",
      items: [
        "Rehearse product, customer and order migration at least twice, comparing record counts and spot-checking prices and stock.",
        "Place real test orders through every payment method, shipping zone and discount type, and follow each through to fulfilment and refund.",
        "Map every old product and category URL to its new equivalent with permanent redirects; our [website redesign guide](/blog/website-redesign-guide) covers the process.",
        "Verify analytics and ad conversion tracking on the new checkout before switching, so you can compare performance immediately.",
        "Launch outside your peak season, with the team on hand for the first week and a rollback plan agreed in advance.",
      ],
    },
  ],
  faqs: [
    {
      question: "Is Shopify or WooCommerce better for a new online store?",
      answer:
        "It depends on your requirements and team. Shopify suits businesses wanting low maintenance and fast launch; WooCommerce suits those who want full control, already use WordPress, or need unusual product logic and can manage hosting, updates and security. List your requirements first and the better fit is usually clear.",
    },
    {
      question: "How long does it take to build an ecommerce website?",
      answer:
        "Timelines vary with catalogue size, integrations and design ambition. A themed store with a modest catalogue can launch in weeks; a custom or headless build with ERP integration and data migration typically takes several months. Integrations and data quality are the usual sources of delay.",
    },
    {
      question: "Do I need to be PCI compliant if I use Shopify or Stripe?",
      answer:
        "Yes, every merchant accepting cards has PCI DSS obligations, but using a compliant hosted platform or payment provider greatly reduces them. You will usually still complete an annual self-assessment questionnaire. Check the correct questionnaire with your acquirer or payment provider.",
    },
    {
      question: "What is a PIM and do I need one?",
      answer:
        "A product information management system is a central place to create and enrich product data before it is published to your store and other channels. Smaller catalogues can manage within the ecommerce platform; a PIM becomes worthwhile when you have many attributes, several channels or teams editing the same data.",
    },
  ],
  conclusion: [
    "A successful ecommerce build follows a clear order: requirements, then platform, then data, checkout, security and integrations, then a staged launch. Each decision constrains the next, so getting the early ones right saves far more than any optimisation after launch.",
    "If you are planning a new store or replatforming an existing one, our [ecommerce team](/services/ecommerce) can help you choose the right platform, design the catalogue and checkout, and manage a safe launch — see our [pricing](/pricing) or get in touch to discuss your project.",
  ],
  sources: [
    { title: "Cart Abandonment Rate Statistics", publisher: "Baymard Institute", url: "https://baymard.com/lists/cart-abandonment-rate", date: "2026-10-28" },
    { title: "Checkout Optimization: Minimize Form Fields", publisher: "Baymard Institute", url: "https://baymard.com/blog/checkout-flow-average-form-fields", date: "2024-06-26" },
    { title: "Just Published: PCI DSS v4.0.1", publisher: "PCI Security Standards Council", url: "https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1", date: "2024-06-11" },
    { title: "FAQ Clarifies New SAQ A Eligibility Criteria for E-Commerce Merchants", publisher: "PCI Security Standards Council", url: "https://blog.pcisecuritystandards.org/faq-clarifies-new-saq-a-eligibility-criteria-for-e-commerce-merchants", date: "2025-02-28" },
    { title: "PCI compliant ecommerce", publisher: "Shopify", url: "https://www.shopify.com/security/pci-compliant" },
    { title: "Headless storefronts", publisher: "Shopify Developers", url: "https://shopify.dev/docs/storefronts/headless" },
    { title: "High-Performance Order Storage", publisher: "WooCommerce", url: "https://woocommerce.com/document/high-performance-order-storage/" },
  ],
  related: ["ecommerce-seo-guide", "website-security-and-performance", "ux-conversion-rate-optimisation", "website-redesign-guide"],
  services: ["ecommerce", "website-development"],
  tools: ["schema-generator", "conversion-rate-calculator"],
};
