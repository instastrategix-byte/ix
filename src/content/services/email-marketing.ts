import type { ServiceDetail } from "./types";

export const service: ServiceDetail = {
  slug: "email-marketing",
  metaTitle: "Email Marketing: Lifecycle Flows & Deliverability",
  metaDescription:
    "Lifecycle email flows, segmentation and deliverability set-up that turn subscribers into repeat customers. See what is included, how we work and what we measure.",
  headline: "Email marketing that turns one-time buyers into loyal customers",
  standfirst:
    "Automated lifecycle flows, campaigns sent to the right segments, and the authentication and list hygiene that keep your emails out of the spam folder.",
  overview: [
    "Email is one of the few channels you genuinely own. Nobody can change the algorithm on your list or raise the price of reaching it overnight. Yet many businesses treat it as an afterthought: a welcome email written years ago, a newsletter blasted to everyone, and no idea which messages actually lead to sales.",
    "Our email work starts with the customer lifecycle. We build the automated flows that respond to what people do, such as signing up, browsing, abandoning a basket, buying or going quiet, then layer a campaign calendar on top, sent to segments that make sense for your business. Every message has a job, and we measure whether it does it.",
    "Deliverability underpins all of it. Since Gmail and Yahoo introduced their bulk-sender requirements, authentication, easy unsubscribes and low complaint rates are no longer optional. We set up SPF, DKIM and DMARC properly, keep lists clean and watch sender reputation, so the emails you write actually reach the inbox.",
  ],
  signals: [
    "Your welcome, abandoned cart and post-purchase emails are missing, generic or years out of date.",
    "Every campaign goes to the whole list, regardless of what people bought or how engaged they are.",
    "Open rates looked great but revenue from email has not moved, and you are not sure which numbers to trust.",
    "Emails are landing in spam or promotions tabs more often, or you have seen warnings from Gmail or Yahoo.",
    "Your list is growing slowly, or it is large but most subscribers never engage.",
    "You cannot say how much revenue or pipeline email actually drives.",
  ],
  audience: [
    {
      title: "Ecommerce brands",
      description:
        "Stores on Shopify or similar platforms that want browse, cart, post-purchase and win-back flows working hard for every visitor they pay to acquire.",
    },
    {
      title: "B2B and SaaS companies",
      description:
        "Businesses with longer buying cycles that need nurture sequences, onboarding emails and product updates tied to CRM and product data.",
    },
    {
      title: "Service businesses",
      description:
        "Firms that want to stay front of mind between enquiries, bring past clients back and ask for reviews and referrals at the right moment.",
    },
    {
      title: "Teams with an in-house marketer",
      description:
        "Marketers who write well but need a partner to build the automation, segmentation and deliverability foundations properly.",
    },
  ],
  notFor: [
    "Anyone wanting to email purchased or scraped lists. It breaks data protection law in many markets and damages sender reputation for everyone on your domain.",
    "Businesses with very few customers or subscribers and no plan to grow the list. List growth has to come first, or the effort will not pay back.",
  ],
  deliverables: [
    {
      title: "Lifecycle flows",
      description: "Automated emails that respond to what customers do, running every day without manual effort.",
      items: [
        "Welcome series for new subscribers and new customers",
        "Abandoned cart, checkout and browse abandonment flows",
        "Post-purchase flows covering onboarding, cross-sell and review requests",
        "Win-back and sunset flows for lapsed customers and inactive subscribers",
        "Lead nurture and onboarding sequences for B2B and SaaS",
      ],
    },
    {
      title: "Segmentation and campaigns",
      description: "The right message to the right people, on a plan rather than a scramble.",
      items: [
        "Segments built on purchase history, engagement, lifecycle stage and declared preferences",
        "Monthly campaign calendar aligned to launches, seasons and promotions",
        "Copywriting, design and mobile-friendly templates in your brand",
        "Structured A/B tests on subject lines, content and send times",
      ],
    },
    {
      title: "Deliverability",
      description: "The technical and list-hygiene work that gets emails into the inbox.",
      items: [
        "SPF, DKIM and DMARC set-up and alignment on your sending domain",
        "Compliance with Gmail and Yahoo bulk-sender requirements, including one-click unsubscribe",
        "Spam complaint, bounce and blocklist monitoring",
        "Engagement-based sending and list cleaning",
        "Domain warm-up plan when changing platform or sending domain",
      ],
    },
    {
      title: "List growth",
      description: "More of the right subscribers, collected lawfully.",
      items: [
        "Sign-up forms and pop-ups designed for conversion without annoying visitors",
        "Lead magnets and incentives matched to your audience",
        "Consent capture and preference centre in line with GDPR and PECR",
        "Double opt-in where it suits your market and risk",
      ],
    },
    {
      title: "Reporting",
      description: "Numbers that tell you what email is really contributing.",
      items: [
        "Revenue and conversion reporting by flow and by campaign",
        "UTM tagging so email traffic is attributed correctly in GA4",
        "Monthly report with commentary and next actions",
        "Deliverability health dashboard",
      ],
    },
  ],
  process: [
    {
      title: "Audit",
      timing: "Weeks 1–2",
      description:
        "We review your platform set-up, existing flows and campaigns, list health, sign-up forms, domain authentication and reporting, and talk to you about customers, margins and goals.",
      outputs: ["Email programme audit", "Deliverability check", "Opportunity list"],
    },
    {
      title: "Strategy and plan",
      timing: "Weeks 2–3",
      description:
        "We map the customer lifecycle, define segments, decide which flows to build first based on likely impact, and set out a campaign calendar and measurement plan for your approval.",
      outputs: ["Lifecycle map", "Prioritised flow roadmap", "Campaign calendar"],
    },
    {
      title: "Fix deliverability foundations",
      timing: "Weeks 2–4",
      description:
        "Authentication, unsubscribe handling and list hygiene are sorted before we send more email, so new flows build on a healthy sender reputation.",
      outputs: ["SPF, DKIM and DMARC in place", "Cleaned list"],
    },
    {
      title: "Build core flows",
      timing: "Weeks 3–8",
      description:
        "We write, design, build and test the priority flows, usually starting with welcome, abandoned cart and post-purchase, then add browse, win-back and nurture.",
      outputs: ["Live lifecycle flows", "Template library"],
    },
    {
      title: "Campaigns, testing and reporting",
      timing: "Every month",
      description:
        "We run the campaign calendar, test systematically, report on what drove results and refine flows and segments based on the data.",
      outputs: ["Monthly campaigns", "Monthly report", "Test log"],
    },
  ],
  metrics: [
    { name: "Revenue or pipeline from email", why: "Attributed sales or opportunities by flow and campaign: the number that justifies the channel." },
    { name: "Click-through and conversion rate", why: "More reliable than opens since Apple Mail Privacy Protection inflates open data, and closer to real intent." },
    { name: "Inbox placement and spam complaint rate", why: "Mailbox providers watch complaints closely; keeping them low protects every future send." },
    { name: "List growth and engaged subscribers", why: "Net new subscribers and the share who are actually engaging show whether the list is getting healthier." },
    { name: "Unsubscribe and bounce rate", why: "Early warnings that content, frequency or list quality needs attention." },
    { name: "Repeat purchase rate", why: "For ecommerce, whether lifecycle emails are turning first-time buyers into returning customers." },
  ],
  engagements: [
    {
      name: "Email audit and flow build",
      description:
        "A full audit, deliverability fixes and the build of your core lifecycle flows, handed over to your team to run.",
      timeline: "6–10 weeks",
      bestFor: "Businesses with a marketer who can run campaigns but need the foundations built properly.",
    },
    {
      name: "Managed email marketing",
      description:
        "Strategy, flows, monthly campaigns, testing, deliverability monitoring and reporting, run end to end with a named strategist.",
      timeline: "Monthly, with a 6-month initial term",
      bestFor: "Businesses that want email run as a core revenue channel without hiring in-house.",
    },
    {
      name: "Platform migration",
      description:
        "Moving to Klaviyo, HubSpot or Customer.io with lists, consent records, flows and templates rebuilt, plus a domain warm-up plan.",
      timeline: "Usually 4–8 weeks",
      bestFor: "Anyone changing email platform who wants to protect deliverability and revenue during the switch.",
    },
  ],
  stack: ["Klaviyo", "Mailchimp", "HubSpot", "Customer.io", "Shopify", "Google Postmaster Tools", "GA4", "Litmus"],
  faqs: [
    {
      question: "Which email platform should we use?",
      answer:
        "It depends on your business. Klaviyo suits ecommerce brands with Shopify data, HubSpot suits B2B teams that want email and CRM together, Customer.io suits product-led SaaS with event data, and Mailchimp can be fine for simpler needs. We recommend based on your data, volume and team, and work with what you already have where it fits.",
    },
    {
      question: "Why don't you report on open rates?",
      answer:
        "We still look at them, but with caution. Since Apple Mail Privacy Protection, Apple Mail pre-loads emails and can register opens that never happened, so open rates are inflated and unreliable. We focus on clicks, conversions, revenue and complaint rates instead.",
    },
    {
      question: "What are the Gmail and Yahoo sender requirements?",
      answer:
        "Since 2024, bulk senders to Gmail and Yahoo addresses must authenticate with SPF, DKIM and DMARC, offer one-click unsubscribe and honour it promptly, and keep spam complaints below the thresholds the providers publish. We set these up and monitor them as part of every engagement.",
    },
    {
      question: "How often should we email our list?",
      answer:
        "There is no single right answer. It depends on your audience, product and how much you have to say. We start with a sensible cadence, segment by engagement so less active subscribers hear from you less often, and adjust based on clicks, conversions and unsubscribes.",
    },
    {
      question: "How long before we see results?",
      answer:
        "Core flows such as abandoned cart and welcome can start contributing soon after they go live, because they reach people at a moment of intent. Building a strong list and campaign programme takes longer, typically several months of steady work. We report on progress from the first month.",
    },
    {
      question: "Do you write the emails?",
      answer:
        "Yes. We write and design flows and campaigns in your brand voice, or work from your drafts if you prefer. Everything is approved by you before it goes out.",
    },
    {
      question: "Is our email marketing GDPR compliant?",
      answer:
        "We review how consent is collected and recorded, make sure unsubscribe and preference options work, and set up forms in line with GDPR and PECR. We are not lawyers, so for complex questions we recommend confirming with your legal adviser.",
    },
  ],
  relatedServices: ["ecommerce", "ai-automation", "website-development"],
  tools: ["utm-builder", "conversion-rate-calculator", "roi-roas-calculator"],
  guides: [
    "email-marketing-automation",
    "marketing-funnels-customer-journeys",
    "digital-marketing-metrics",
    "sustainable-online-growth-strategy",
  ],
};
