import type { ServiceDetail } from "./types";

export const service: ServiceDetail = {
  slug: "lead-generation",
  metaTitle: "Lead Generation for B2B & Service Businesses",
  metaDescription:
    "Offers, landing pages, channels, lead scoring and CRM handover joined up so your sales team spends time on real opportunities. See what is included and how we work.",
  headline: "Lead generation that brings in more of the right enquiries",
  standfirst:
    "A joined-up system of offers, landing pages, channels and qualification, with fast follow-up and a clean handover to your CRM, so sales talks to people who are ready to buy.",
  overview: [
    "Most lead generation problems are not really about volume. Forms fill up with students, competitors and people who wanted something free. Good enquiries sit in an inbox for a day before anyone replies. Marketing reports a healthy number of leads while sales says none of them are any good, and nobody can agree on what a qualified lead even is.",
    "We treat lead generation as one system rather than a set of campaigns. That means an offer worth responding to, landing pages built for a single action, channels chosen for where your buyers actually are, and qualification rules agreed with sales. Every enquiry is captured, scored, routed and followed up quickly, and its outcome flows back so we can see which sources produce revenue, not just form fills.",
    "Speed to lead matters more than most businesses realise. Buyers who enquire are often contacting several suppliers at once, and the first useful response tends to win the conversation. We use automation and, where it helps, AI to acknowledge, qualify and route enquiries straight away, while keeping a person in the loop for the conversations that need one.",
  ],
  signals: [
    "Sales complains that most leads are poor quality, and marketing has no clear definition of a good one.",
    "Enquiries can wait hours or days for a reply, especially out of hours or at weekends.",
    "You cannot say which channel or campaign produced last quarter's best customers.",
    "Your only offer is a contact form or a request to book a call.",
    "Leads live in inboxes and spreadsheets instead of your CRM, so follow-up depends on memory.",
    "Cost per lead keeps rising and you are not sure whether to spend more or less.",
  ],
  audience: [
    {
      title: "B2B companies",
      description:
        "Businesses selling to other businesses with longer sales cycles, multiple decision-makers and a sales team that needs qualified conversations rather than raw contacts.",
    },
    {
      title: "Professional and local service businesses",
      description:
        "Law firms, accountants, consultancies, clinics, trades and agencies that rely on enquiries and win work by responding quickly and professionally.",
    },
    {
      title: "SaaS with a sales-assisted motion",
      description:
        "Software companies that need demo requests and trials qualified and routed to the right rep without manual sorting.",
    },
    {
      title: "Teams scaling beyond referrals",
      description:
        "Businesses that have grown through word of mouth and now need a predictable, measurable source of new enquiries.",
    },
  ],
  notFor: [
    "Anyone looking to buy contact lists or send unsolicited bulk email. It breaks data protection and electronic marketing law in many markets and damages your reputation.",
    "Businesses without capacity to follow up. If nobody can respond to new enquiries promptly, the first priority is the sales process, not more leads.",
  ],
  deliverables: [
    {
      title: "Offer and positioning",
      description: "Reasons for the right people to raise their hand.",
      items: [
        "Ideal customer profile and buying-group definition",
        "Lead magnets such as guides, calculators, audits or assessments",
        "Low-friction offers matched to each stage, from download to consultation",
        "Messaging that addresses the objections your sales team hears",
      ],
    },
    {
      title: "Landing pages and capture",
      description: "Pages and forms built for one clear action.",
      items: [
        "Dedicated landing pages with message match to each campaign",
        "Forms designed to balance lead quality and completion",
        "Thank-you pages and confirmation emails that set the next step",
        "Booking and calendar integration for consultations",
        "Consent capture aligned with GDPR and PECR",
      ],
    },
    {
      title: "Channels and campaigns",
      description: "Getting offers in front of buyers where they already look.",
      items: [
        "Google Ads and Microsoft Ads for high-intent searches",
        "LinkedIn and Meta campaigns for audience-based targeting",
        "Content and SEO assets that generate enquiries over time",
        "Retargeting for visitors who did not convert first time",
      ],
    },
    {
      title: "Qualification and CRM handover",
      description: "The right leads to the right person, quickly.",
      items: [
        "Lead scoring based on fit and behaviour, agreed with sales",
        "MQL and SQL definitions with a written service-level agreement",
        "Instant acknowledgement and qualification via automation or AI assistant",
        "Routing rules and alerts so leads reach the right rep",
        "CRM set-up with source, campaign and stage tracking",
      ],
    },
    {
      title: "Reporting",
      description: "Lead numbers tied to pipeline and revenue.",
      items: [
        "Source-to-revenue reporting connecting campaigns to closed deals",
        "Offline conversion import to Google Ads and Meta",
        "Speed-to-lead and follow-up monitoring",
        "Monthly report with commentary and next actions",
      ],
    },
  ],
  process: [
    {
      title: "Audit and alignment",
      timing: "Weeks 1–2",
      description:
        "We review your current lead sources, forms, CRM, follow-up process and reporting, and sit down with sales to agree what a good lead looks like.",
      outputs: ["Lead generation audit", "Agreed lead definitions", "Opportunity list"],
    },
    {
      title: "Offer and funnel plan",
      timing: "Weeks 2–3",
      description:
        "We define the ideal customer, choose offers for each stage, select channels and set out the measurement plan for your approval.",
      outputs: ["Ideal customer profile", "Offer plan", "Channel and measurement plan"],
    },
    {
      title: "Build capture and handover",
      timing: "Weeks 3–6",
      description:
        "We build landing pages, forms, scoring, routing, instant follow-up and CRM tracking, and test the whole path from click to sales notification.",
      outputs: ["Live landing pages", "Scoring and routing rules", "CRM tracking"],
    },
    {
      title: "Launch campaigns",
      timing: "Weeks 5–8",
      description:
        "We put campaigns live on the agreed channels with modest budgets first, so we learn which offers and audiences produce qualified leads before scaling.",
      outputs: ["Live campaigns", "Early performance read-out"],
    },
    {
      title: "Optimise and scale",
      timing: "Every month",
      description:
        "We review lead quality with sales, shift budget towards sources that produce pipeline, test new offers and pages, and refine scoring as data builds up.",
      outputs: ["Monthly report", "Test log", "Budget recommendations"],
    },
  ],
  metrics: [
    { name: "Qualified leads (SQLs)", why: "Leads that sales accepts as real opportunities, which matter far more than raw form fills." },
    { name: "Cost per qualified lead", why: "Shows what it actually costs to put a genuine opportunity in front of sales, by channel." },
    { name: "Lead-to-customer rate by source", why: "Reveals which channels and offers produce customers, not just contacts." },
    { name: "Speed to lead", why: "Time from enquiry to first meaningful response, one of the easiest levers to improve." },
    { name: "Pipeline and revenue attributed", why: "Connects marketing activity to deals in the CRM, so budget decisions are based on revenue." },
    { name: "Landing page conversion rate", why: "Whether pages and offers persuade the right visitors to take the next step." },
  ],
  engagements: [
    {
      name: "Lead system build",
      description:
        "Audit, lead definitions, offers, landing pages, scoring, routing and CRM handover built and tested, then handed over to your team.",
      timeline: "6–10 weeks",
      bestFor: "Businesses with existing traffic or campaigns that leak leads between click and sale.",
    },
    {
      name: "Managed lead generation",
      description:
        "Offers, campaigns, landing pages, qualification and reporting run end to end, with monthly lead-quality reviews alongside your sales team.",
      timeline: "Monthly, with a 6-month initial term",
      bestFor: "Businesses that want a predictable flow of qualified enquiries without hiring a demand generation team.",
    },
    {
      name: "Speed-to-lead automation",
      description:
        "Instant acknowledgement, qualification questions, routing and booking automation connected to your CRM, with human handoff built in.",
      timeline: "Usually 3–6 weeks",
      bestFor: "Service businesses losing enquiries because follow-up is slow or inconsistent.",
    },
  ],
  stack: ["HubSpot", "Pipedrive", "Salesforce", "Google Ads", "LinkedIn Ads", "Meta Ads", "Calendly", "Zapier", "GA4"],
  faqs: [
    {
      question: "Can you tell us how many leads we will get?",
      answer:
        "Not honestly before we have tested. Lead volume depends on your market, offer, budget and how competitive your channels are. We start with modest budgets, measure cost and quality per qualified lead, and give you realistic forecasts once there is real data behind them.",
    },
    {
      question: "What is the difference between an MQL and an SQL?",
      answer:
        "A marketing qualified lead fits your ideal customer and has shown interest, for example by downloading a guide. A sales qualified lead has been checked by sales, or by agreed criteria, and is ready for a sales conversation. We agree both definitions with your team in writing so everyone counts the same thing.",
    },
    {
      question: "Which channels work best for B2B lead generation?",
      answer:
        "It depends on how your buyers search and decide. Google Ads captures people already looking for a solution, LinkedIn targets by role and company, and content and SEO build demand over time. Most businesses do best with a small number of channels done properly rather than a little of everything.",
    },
    {
      question: "Do you use AI to qualify leads?",
      answer:
        "Where it helps. AI assistants can acknowledge enquiries instantly, ask qualifying questions and route leads out of hours. We design them with clear handoff to a person, review conversations regularly and avoid using AI for decisions that need human judgement.",
    },
    {
      question: "We already have a CRM. Will you work with it?",
      answer:
        "Yes. We regularly work with HubSpot, Pipedrive, Salesforce and Zoho, and connect other systems through native integrations or tools like Zapier and Make. If your CRM is messy, we will recommend a clean-up before adding more leads to it.",
    },
    {
      question: "How long before we see qualified leads?",
      answer:
        "Paid search and social campaigns can produce enquiries within weeks of launch, though it usually takes a couple of months of testing to find the offers and audiences that bring in consistently qualified leads. Content and SEO-led lead generation takes longer to build.",
    },
    {
      question: "Is our lead generation GDPR compliant?",
      answer:
        "We set up forms, consent capture and follow-up in line with GDPR and PECR, and avoid practices such as buying lists. We are not lawyers, so for complex questions we recommend confirming with your legal adviser.",
    },
  ],
  relatedServices: ["marketing-funnels", "google-ads", "ai-automation", "content-marketing"],
  tools: ["cpc-cpa-calculator", "conversion-rate-calculator", "utm-builder", "roi-roas-calculator"],
  guides: [
    "b2b-lead-generation-strategies",
    "landing-page-design-lead-generation",
    "ai-lead-qualification",
    "performance-marketing-roi",
    "marketing-funnels-customer-journeys",
  ],
};
