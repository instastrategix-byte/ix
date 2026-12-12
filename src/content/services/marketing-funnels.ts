import type { ServiceDetail } from "./types";

export const service: ServiceDetail = {
  slug: "marketing-funnels",
  metaTitle: "Marketing Funnels & Conversion Rate Optimisation",
  metaDescription:
    "Journey mapping, conversion rate optimisation, A/B testing and nurture sequences that fix the leaks between click and customer. See how we work and what we measure.",
  headline: "Marketing funnels and CRO that fix the leaks between click and customer",
  standfirst:
    "We map how people actually move from first visit to purchase, find where they drop out, and fix it with research-led changes, properly run tests and nurture sequences that keep the conversation going.",
  overview: [
    "Plenty of businesses pay good money to bring visitors to their site and then lose most of them without knowing why. The traffic report looks fine, but the path from ad or search result to enquiry or checkout has gaps: a landing page that does not match the promise, a form that asks too much, a checkout that surprises people with costs, or simply no follow-up for the many visitors who are interested but not ready yet.",
    "Our funnel and conversion rate optimisation work starts with evidence rather than opinions. We look at analytics, session recordings, heatmaps, form data and customer feedback to understand where and why people stop. Then we prioritise fixes by likely impact and effort, make the clear improvements straight away, and test the changes where the answer is genuinely uncertain.",
    "Not everyone converts on the first visit, especially for considered purchases. So alongside on-site optimisation we build nurture sequences by email and retargeting that bring people back with the right message for where they are. Throughout, we make sure measurement is trustworthy, because optimising against broken tracking is worse than not optimising at all.",
  ],
  signals: [
    "Traffic is growing but enquiries or sales are not keeping pace.",
    "You can see people dropping out of a form, basket or checkout but do not know why.",
    "Website changes are made on opinion, and nobody can say whether the last redesign helped.",
    "Visitors who are interested but not ready to buy never hear from you again.",
    "Your analytics and ad platforms report different conversion numbers, and you are not sure which to trust.",
    "Ad costs are rising and you need more customers from the traffic you already pay for.",
  ],
  audience: [
    {
      title: "Ecommerce brands",
      description:
        "Stores that want more of their visitors to add to basket, complete checkout and come back, without simply buying more traffic.",
    },
    {
      title: "B2B and SaaS companies",
      description:
        "Businesses with longer journeys from first visit to demo, trial or sale, where nurture and multi-step funnels make the difference.",
    },
    {
      title: "Lead-driven service businesses",
      description:
        "Firms whose website exists to generate enquiries and bookings, and who suspect it is losing good prospects along the way.",
    },
    {
      title: "Businesses spending heavily on paid media",
      description:
        "Teams running Google, Meta or LinkedIn campaigns who want each click to be worth more before they increase budget.",
    },
  ],
  notFor: [
    "Sites with very little traffic expecting rapid A/B test results. Without enough visitors, tests cannot reach reliable conclusions; we would focus on research-led fixes and traffic first.",
    "Anyone looking for tricks such as fake countdown timers or misleading urgency. These undermine trust and can breach consumer protection rules.",
  ],
  deliverables: [
    {
      title: "Journey mapping and funnel audit",
      description: "A clear picture of how people move through your funnel and where they leave.",
      items: [
        "Customer journey map from first touch to purchase and repeat",
        "Funnel drop-off analysis by step, device and traffic source",
        "Landing page, form and checkout review against usability principles",
        "Message match review between ads, emails and landing pages",
      ],
    },
    {
      title: "Conversion research",
      description: "Understanding why visitors behave as they do.",
      items: [
        "Heatmap and session recording analysis",
        "On-site and post-purchase surveys",
        "Customer and sales team interviews",
        "Moderated or remote usability testing",
      ],
    },
    {
      title: "Optimisation and testing",
      description: "Prioritised changes, tested where the answer is uncertain.",
      items: [
        "Prioritised hypothesis backlog scored for impact, confidence and effort",
        "Copy, layout and design changes for key pages",
        "A/B and multivariate tests with sample sizes planned upfront",
        "Form, basket and checkout friction fixes",
        "Test log documenting results and learnings",
      ],
    },
    {
      title: "Nurture sequences",
      description: "Bringing back the visitors who were interested but not ready.",
      items: [
        "Email nurture sequences mapped to funnel stage",
        "Retargeting audiences and messaging by behaviour",
        "Abandoned form, basket and booking follow-ups",
        "Lead magnets and mid-funnel offers",
      ],
    },
    {
      title: "Analytics and tracking",
      description: "Measurement you can trust and act on.",
      items: [
        "GA4 and Google Tag Manager audit and set-up",
        "Funnel and conversion event tracking for every key step",
        "Consent mode and server-side tagging where appropriate",
        "Funnel dashboard in Looker Studio",
      ],
    },
  ],
  process: [
    {
      title: "Measurement check",
      timing: "Weeks 1–2",
      description:
        "We audit analytics and tag set-up and fix anything that would make the data unreliable, so every later decision rests on accurate numbers.",
      outputs: ["Tracking audit", "Fixed conversion events"],
    },
    {
      title: "Journey mapping and research",
      timing: "Weeks 2–4",
      description:
        "We map the journey, analyse drop-off, review recordings and heatmaps, and gather feedback from customers and your team to understand the reasons behind the numbers.",
      outputs: ["Journey map", "Funnel audit", "Research findings"],
    },
    {
      title: "Prioritise",
      timing: "Weeks 4–5",
      description:
        "We turn findings into a scored backlog, separating obvious fixes to make now from hypotheses worth testing, and agree the roadmap with you.",
      outputs: ["Prioritised hypothesis backlog", "Optimisation roadmap"],
    },
    {
      title: "Fix, build and test",
      timing: "From week 5, ongoing",
      description:
        "We ship quick wins, design and run A/B tests on the bigger questions, and build nurture sequences for visitors who need more time.",
      outputs: ["Live improvements", "Running tests", "Nurture sequences"],
    },
    {
      title: "Review and iterate",
      timing: "Every month",
      description:
        "We report on test results and funnel performance, document what we learned, and update the backlog so each round builds on the last.",
      outputs: ["Monthly report", "Test log", "Updated backlog"],
    },
  ],
  metrics: [
    { name: "Conversion rate by funnel step", why: "Shows exactly where people drop out, so effort goes to the step that matters most." },
    { name: "Overall conversion rate by source and device", why: "Reveals whether particular channels or mobile visitors are being let down." },
    { name: "Revenue per visitor or cost per acquisition", why: "Connects optimisation to commercial outcomes rather than clicks alone." },
    { name: "Test win rate and learnings", why: "How many tests produced a clear result, and what each taught us about your customers." },
    { name: "Nurture engagement and re-conversion", why: "Whether follow-up sequences bring interested visitors back to complete the next step." },
    { name: "Form and checkout completion", why: "Pinpoints friction in the final steps, where small fixes often have the most effect." },
  ],
  engagements: [
    {
      name: "Funnel audit and roadmap",
      description:
        "Tracking check, journey map, conversion research and a prioritised optimisation roadmap your team can implement.",
      timeline: "4–6 weeks",
      bestFor: "Businesses that want an evidence-based view of where their funnel leaks before committing to ongoing work.",
    },
    {
      name: "Ongoing CRO programme",
      description:
        "Continuous research, testing, page improvements, nurture sequences and reporting, run with a named strategist and designer.",
      timeline: "Monthly, with a 6-month initial term",
      bestFor: "Sites with enough traffic to test regularly that want steady, compounding improvement.",
    },
    {
      name: "Funnel build",
      description:
        "Design and build of a new funnel for a product, offer or campaign, including landing pages, tracking and nurture sequences.",
      timeline: "Usually 4–8 weeks",
      bestFor: "Businesses launching a new offer or channel that want it built properly from the start.",
    },
  ],
  stack: ["GA4", "Google Tag Manager", "Looker Studio", "Hotjar", "Microsoft Clarity", "VWO", "Optimizely", "HubSpot", "Klaviyo"],
  faqs: [
    {
      question: "How much traffic do we need for A/B testing?",
      answer:
        "It depends on your current conversion rate and the size of change you want to detect. Low-traffic sites often cannot reach reliable results in a reasonable time. We calculate sample sizes before every test and, where traffic is limited, focus on research-led improvements and testing bigger changes instead.",
    },
    {
      question: "How long does a test run?",
      answer:
        "Usually at least two full weeks, to cover weekday and weekend behaviour, and longer if traffic is lower. We set the duration and sample size in advance and do not stop tests early just because one version looks ahead.",
    },
    {
      question: "Can you promise a higher conversion rate?",
      answer:
        "No. Many tests do not produce a winner, and that is normal. What we commit to is a disciplined process: good research, sensible priorities, properly run tests and honest reporting, which over time is how funnels improve.",
    },
    {
      question: "What is the difference between CRO and a website redesign?",
      answer:
        "A redesign changes many things at once, which makes it hard to know what helped or hurt. CRO makes evidence-based changes in a measured way. Where a redesign is genuinely needed, we can use funnel research to inform it and protect what already works.",
    },
    {
      question: "Do you build the pages and tests yourselves?",
      answer:
        "Yes. Our designers and developers build tests and page changes, or we work alongside your developers if you prefer to keep changes in-house.",
    },
    {
      question: "Which testing tool should we use?",
      answer:
        "Since Google Optimize closed in 2023, common choices include VWO, Optimizely and Convert, along with testing features in some ecommerce and email platforms. We recommend based on your traffic, budget and tech stack.",
    },
    {
      question: "Does CRO affect our SEO?",
      answer:
        "Done properly, no harm is caused. We follow Google's guidance on testing, such as using canonical tags on variant URLs and not running tests longer than needed. Many CRO improvements, like clearer content and faster pages, help search too.",
    },
  ],
  relatedServices: ["lead-generation", "website-development", "email-marketing", "google-ads"],
  tools: ["conversion-rate-calculator", "roi-roas-calculator", "cpc-cpa-calculator", "utm-builder"],
  guides: [
    "marketing-funnels-customer-journeys",
    "ux-conversion-rate-optimisation",
    "high-converting-business-website",
    "landing-page-design-lead-generation",
    "digital-marketing-metrics",
  ],
};
