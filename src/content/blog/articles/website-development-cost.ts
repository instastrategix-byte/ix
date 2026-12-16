import type { Article } from "../types";

export const article: Article = {
  slug: "website-development-cost",
  title: "How Much Does Website Development Cost?",
  metaTitle: "Website Development Cost: What Drives the Price",
  metaDescription:
    "What a business website really costs depends on scope. Learn the cost drivers, the ongoing fees after launch, and how to brief and compare quotes like-for-like.",
  excerpt:
    "Website prices vary enormously because no two projects share the same scope. This guide explains the cost drivers, the running costs after launch, and how to brief suppliers so quotes can be compared fairly.",
  category: "Web Development",
  primaryKeyword: "website development cost",
  relatedKeywords: [
    "how much does a business website cost",
    "website cost factors",
    "website maintenance costs",
    "how to compare website quotes",
    "website design brief template",
    "agency vs freelancer website cost",
  ],
  searchIntent: "commercial",
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  takeaways: [
    "There is no honest single price for a website: cost follows scope, and the biggest drivers are site type, design approach, platform, number of templates, content and integrations.",
    "Budget for running costs from day one, because domains must be renewed, hosting and subscriptions recur, and software needs regular updates.",
    "A clear written brief is the cheapest way to get accurate quotes, since it lets every supplier price the same thing.",
    "Compare quotes line by line on scope, ownership, content, testing and support, not on the bottom-line figure alone.",
  ],
  intro: [
    "Ask ten web developers what a website costs and you will hear ten different answers, and most of them will begin with \"it depends\". That is frustrating when you are trying to set a budget, but it is also accurate. A five-page site for a consultant and an online shop with thousands of products are both called websites, yet they share little beyond a domain name.",
    "Rather than quote price ranges that would not fit your project, this guide explains what actually moves the number: the decisions that add hours, the costs that keep arriving after launch, and how to write a brief so that the quotes you receive can be compared fairly. By the end you should be able to read any proposal and see where the money is going.",
  ],
  body: [
    { type: "h2", text: "Why website prices vary so much" },
    {
      type: "p",
      text: "Most of a website budget is people's time: discovery, design, development, content, testing and project management. Anything that adds time adds cost. Two quotes for \"a new website\" can differ several times over simply because one supplier has assumed you will provide all the text and images, while the other has included copywriting, photography and a round of user testing.",
    },
    {
      type: "answer",
      question: "So how much does a website cost?",
      text: "It depends on the type of site, how much is designed from scratch, the platform, the number of distinct page layouts, who produces the content, which systems it must connect to, and who builds it. A trustworthy quote breaks the price down against those items. For our own published figures, see the [pricing page](/pricing).",
    },
    {
      type: "p",
      text: "The rest of this article works through each driver in turn, so you can decide where to spend and where a simpler option will do.",
    },

    { type: "h2", text: "The type of site sets the baseline" },
    {
      type: "p",
      text: "Start by being honest about what the site has to do. The job it performs shapes almost every later decision, from the platform to the testing effort.",
    },
    {
      type: "table",
      caption: "Common site types and what pushes their cost up or down",
      head: ["Site type", "Typical purpose", "What affects the cost most"],
      rows: [
        ["Brochure site", "Explain who you are and how to get in touch", "Number of pages, custom design, quality of copy and photography"],
        ["Lead-generation site", "Turn visitors into enquiries or bookings", "Landing page templates, forms, CRM connection, tracking and analytics setup"],
        ["Ecommerce store", "Sell products or services online", "Catalogue size, product variants, payments, shipping and tax rules, stock or ERP integration"],
        ["Web application", "Let users log in and do things, such as manage accounts or bookings", "User roles, business logic, data storage, security reviews, ongoing development"],
      ],
    },
    {
      type: "p",
      text: "Many projects blend types: a lead-generation site with a small shop, or a brochure site with a client portal. Each extra capability brings its own design, build and testing work. If you are weighing up an online store, our guide to [ecommerce website development](/blog/ecommerce-website-development) covers the platform and integration decisions in detail.",
    },

    { type: "h2", text: "Design approach and platform choice" },
    {
      type: "p",
      text: "Two choices made early have a large effect on the build effort: how original the design is, and what the site is built on.",
    },
    {
      type: "compare",
      title: "Template-based versus custom design",
      left: {
        label: "Template or theme",
        items: [
          "Faster to launch because layouts already exist",
          "Lower design effort, though adapting a theme still takes time",
          "Your site may resemble others using the same theme",
          "Can carry unused features that slow pages down",
        ],
      },
      right: {
        label: "Custom design",
        items: [
          "Layouts are shaped around your content and customers",
          "Requires discovery, wireframes and design rounds",
          "Easier to build in accessibility and speed from the start",
          "Higher upfront cost and a longer timeline",
        ],
      },
    },
    {
      type: "p",
      text: "Platform matters too, mainly through licence fees and the skills required. WordPress describes itself as open source software released under the GPL, so the core software has no licence fee, although you still pay for hosting, any premium themes or plugins, and the time to configure it. Hosted ecommerce platforms work differently: Shopify's pricing page shows a recurring plan subscription, fees on card payments that vary by plan, and possible extra transaction fees if you use a third-party payment provider. Frameworks such as Next.js trade a ready-made admin area for more flexibility and usually more developer time; our comparison of [Next.js and traditional website development](/blog/nextjs-website-development) sets out those trade-offs.",
    },
    {
      type: "callout",
      tone: "note",
      title: "Count templates, not pages",
      text: "Developers price mostly by the number of distinct layouts, not the total page count. Fifty service pages that share one layout can cost less to build than ten pages that each look different. Ask suppliers to list the templates they plan to design and build.",
    },

    { type: "h2", text: "Content, integrations and quality standards" },
    {
      type: "p",
      text: "These three areas are where quotes diverge most, because they are easy to leave vague and expensive to add later.",
    },
    { type: "h3", text: "Content and copywriting" },
    {
      type: "p",
      text: "Content is the most underestimated part of most projects. Someone has to write the words, source or commission images, and migrate anything worth keeping from an old site. If you plan to supply the content yourself, say so and set a realistic deadline, because late content is a common reason launches slip. If the supplier is writing it, check how many pages and revision rounds are included.",
    },
    { type: "h3", text: "Integrations" },
    {
      type: "p",
      text: "Each connection to another system adds specification, development and testing. Typical examples include a CRM, email marketing platform, booking calendar, payment gateway, accounting software, inventory system or live chat. Off-the-shelf connectors are usually quicker to set up than custom integrations, but they may come with their own subscriptions.",
    },
    { type: "h3", text: "SEO and accessibility" },
    {
      type: "p",
      text: "Basic technical SEO, such as clean URLs, sensible headings, metadata, an XML sitemap and fast page loads, should be part of any professional build rather than an optional extra. Accessibility deserves the same treatment. The W3C's Web Content Accessibility Guidelines (WCAG) are the international standard for making web content accessible to people with disabilities; WCAG 2.2 is the latest version, and its success criteria are grouped into levels A, AA and AAA. Ask which level a supplier designs and tests against, and how. Retrofitting accessibility after launch nearly always costs more than building it in; our [accessibility guide](/blog/web-accessibility-guide) explains the practical checks.",
    },

    { type: "h2", text: "Who builds it: DIY, freelancer or agency" },
    {
      type: "p",
      text: "The same scope can be delivered in different ways, and each carries different costs, risks and amounts of your own time.",
    },
    {
      type: "table",
      caption: "Build options compared without prices",
      head: ["Option", "Where the cost goes", "Watch out for"],
      rows: [
        ["DIY website builder", "A recurring subscription plus your own time", "Limits on design, features and moving your site elsewhere later"],
        ["Freelancer", "One person's time, often for design and build together", "Capacity, holiday cover and who maintains the site if they move on"],
        ["Agency", "A team covering strategy, design, development, content and testing", "Overhead for features you do not need; check who actually does the work"],
      ],
    },
    {
      type: "p",
      text: "None of these is automatically better value. A builder can suit a sole trader testing an idea, a skilled freelancer can deliver an excellent brochure site, and a project with integrations, ecommerce or strict accessibility requirements tends to need several disciplines working together. Instastrategix offers [website development](/services/website-development) as a team service, so it is worth comparing our scope with others on the same brief.",
    },

    { type: "h2", text: "Ongoing costs after launch" },
    {
      type: "p",
      text: "A website is not a one-off purchase. Budget for these recurring items from the outset so they do not arrive as surprises.",
    },
    {
      type: "ul",
      items: [
        "**Domain name.** ICANN explains that a domain is registered for the period you choose, typically between one and ten years, and must be renewed before it expires to keep your site and email working. Registrars set their own prices, and ICANN notes that the first-year fee may be lower than later renewals.",
        "**Hosting.** Costs depend on the platform and traffic. Some hosts charge a flat plan fee; others, such as Vercel, combine a monthly plan with usage-based charges for things like data transfer and compute once included allowances are used.",
        "**Software updates and security.** WordPress's own documentation advises always updating to the latest version, backing up before you do, and checking plugin and theme compatibility. Someone has to do that work regularly, whatever platform you use.",
        "**Plugins, apps and subscriptions.** Premium plugins, ecommerce apps, form tools, fonts and stock imagery often bill monthly or yearly.",
        "**Content and improvements.** New pages, campaign landing pages and fixes found through analytics all take time after launch.",
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Do not let the domain lapse",
      text: "ICANN warns that a domain not renewed in time may be released and made available for anyone to register. Keep the registration in your organisation's name, keep contact details current and consider auto-renewal.",
    },
    {
      type: "p",
      text: "Maintenance is also where security lives. Our article on [website security and performance](/blog/website-security-and-performance) covers backups, patching and access control in more depth.",
    },

    { type: "h2", text: "Writing a brief that gets accurate quotes" },
    {
      type: "p",
      text: "Suppliers can only price what you describe. A two- or three-page brief removes most of the guesswork that inflates or deflates quotes, and it gives you a fixed reference point when comparing them.",
    },
    {
      type: "steps",
      title: "What to put in your website brief",
      items: [
        { title: "Goals", text: "What the site must achieve, such as enquiries, bookings or sales, and how you will measure it." },
        { title: "Audience", text: "Who the visitors are, which countries and languages you serve, and what they need to find." },
        { title: "Scope", text: "A list of page types, features and integrations, marked as essential or nice to have." },
        { title: "Content", text: "Who writes copy, who supplies images, and what must move across from any existing site." },
        { title: "Standards", text: "Accessibility level, performance expectations, browsers and devices to support, and any legal requirements." },
        { title: "Constraints", text: "Your budget band or ceiling, deadline, preferred platform if any, and who signs off decisions." },
      ],
    },
    {
      type: "p",
      text: "Sharing a budget band can feel risky, but it usually produces better proposals. It lets suppliers suggest what is achievable within your limits instead of guessing, and it quickly filters out those who are a poor fit.",
    },

    { type: "h2", text: "Comparing quotes like-for-like and spotting red flags" },
    {
      type: "flow",
      title: "A fair comparison process",
      items: ["Send the same brief", "Request itemised quotes", "Map each to your scope list", "Ask about gaps", "Check ownership and support", "Decide"],
    },
    {
      type: "p",
      text: "Put each proposal into a simple spreadsheet with your scope items down the side. Mark what is included, excluded or unclear. Gaps often explain a large price difference: one quote may include content entry, testing on real devices, analytics setup and training, while a cheaper one leaves all of that to you. Also confirm who will own the domain, design files, code and hosting accounts once the project is paid for.",
    },
    { type: "p", text: "Be cautious if a proposal shows any of the following:" },
    {
      type: "ul",
      items: [
        "A single total price with no breakdown of what it covers.",
        "No questions asked about your goals, audience or content before quoting.",
        "Guaranteed search rankings or traffic numbers, which no developer can promise.",
        "The domain or hosting registered in the supplier's name rather than yours.",
        "No mention of testing, accessibility, backups or what happens after launch.",
        "Vague payment terms, or a large upfront payment with no milestones.",
        "No examples of comparable work you can view live, such as entries in a portfolio or [case studies](/case-studies).",
      ],
    },
  ],
  faqs: [
    {
      question: "Why do website quotes for the same project differ so much?",
      answer:
        "Usually because suppliers have assumed different scopes. One may include copywriting, testing, training and support while another excludes them. Sending everyone the same written brief and asking for itemised quotes makes the differences visible.",
    },
    {
      question: "Is a website builder cheaper than hiring a developer?",
      answer:
        "Upfront it often is, because you pay a subscription and do the work yourself. Over time you should factor in your own hours, the plan's limits on design and features, and how easy it would be to move the site if you outgrow the builder.",
    },
    {
      question: "What ongoing costs should I budget for after my website launches?",
      answer:
        "Plan for domain renewal, hosting, software and security updates, backups, any paid plugins or apps, and time for content changes and improvements. Ask your supplier to list every recurring cost in the proposal.",
    },
    {
      question: "Where can I find Instastrategix's prices?",
      answer:
        "Our published figures are on the [pricing page](/pricing). For a quote based on your own brief, [contact us](/contact) with your goals, scope and timeline.",
    },
  ],
  conclusion: [
    "The honest answer to \"how much does a website cost?\" is that it costs whatever your scope requires, and a good supplier will show you exactly how they arrived at their number. Decide what the site must do, keep the design and integrations proportionate, budget for running costs, and judge quotes on what they include rather than the headline total.",
    "If you would like to see how we price this work, start with our [pricing](/pricing), or [get in touch](/contact) with your brief and we will put together an itemised proposal.",
  ],
  sources: [
    { title: "FAQs for Registrants: Domain Name Renewals and Expiration", publisher: "ICANN", url: "https://www.icann.org/resources/pages/domain-name-renewal-expiration-faqs-2018-12-07-en" },
    { title: "WCAG 2 Overview", publisher: "W3C Web Accessibility Initiative", url: "https://www.w3.org/WAI/standards-guidelines/wcag/", date: "2026-09-17" },
    { title: "About", publisher: "WordPress.org", url: "https://wordpress.org/about/", date: "2026-10-22" },
    { title: "Updating WordPress", publisher: "WordPress.org", url: "https://wordpress.org/documentation/article/updating-wordpress/", date: "2026-11-07" },
    { title: "Shopify Pricing", publisher: "Shopify", url: "https://www.shopify.com/pricing" },
    { title: "Vercel Pricing", publisher: "Vercel", url: "https://vercel.com/pricing" },
  ],
  related: ["nextjs-website-development", "ecommerce-website-development", "website-redesign-guide", "website-security-and-performance", "high-converting-business-website"],
  services: ["website-development", "ecommerce"],
  tools: [],
};
