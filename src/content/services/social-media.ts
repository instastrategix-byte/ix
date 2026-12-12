import type { ServiceDetail } from "./types";

export const service: ServiceDetail = {
  slug: "social-media",
  metaTitle: "Social Media Management: Planning to Community",
  metaDescription:
    "Organic social media management: channel strategy, content calendars, production, publishing and community management, with monthly insight on what works.",
  headline: "Social media that shows up consistently and sounds like you",
  standfirst:
    "A clear plan for the channels your buyers use, content produced in your voice, reliable publishing and a community that gets answered, with honest reporting on what is working.",
  overview: [
    "Most businesses know they should be on social media. Fewer know why, which channels matter, or what good looks like. The result is often a burst of activity followed by weeks of silence, posts that could belong to any company, and comments and messages that go unanswered.",
    "Organic social is rarely a direct sales channel on its own. What it does well is build familiarity and trust, show the people and proof behind the business, support your sales team and give paid campaigns and search a brand people already recognise. That only works with consistency and a clear point of view.",
    "We start by deciding which channels deserve your time and what role each one plays. Then we build content pillars around your expertise and your customers' questions, plan a realistic calendar, produce the content, publish it and manage the conversation that follows. Every month we look at what resonated and adjust.",
    "We are honest about effort. Good social content needs input from your team: access to people, products, events and opinions. We make that as light as possible, but we cannot invent your expertise.",
  ],
  signals: [
    "Your social channels go quiet for weeks whenever the team gets busy.",
    "Posts get little engagement and you are not sure what your audience wants to see.",
    "Comments and direct messages sit unanswered for days.",
    "You are on every platform but doing none of them well.",
    "Your social content looks and sounds different from your website and brand.",
    "Nobody can say what social media is contributing to the business.",
  ],
  audience: [
    {
      title: "Small and mid-sized businesses",
      description:
        "Companies that want a consistent, professional presence without hiring a full-time social media manager.",
    },
    {
      title: "B2B and professional services",
      description:
        "Firms using LinkedIn to build credibility, support sales conversations and raise the profile of founders and experts.",
    },
    {
      title: "Consumer and ecommerce brands",
      description:
        "Brands using Instagram, TikTok and Facebook to show products in use, build community and support paid campaigns.",
    },
    {
      title: "In-house marketers who need capacity",
      description:
        "Teams that own the strategy but need help with production, publishing or community management.",
    },
  ],
  notFor: [
    "Businesses expecting organic social alone to drive immediate sales. For quick, measurable demand, paid social or search is usually the better lever.",
    "Teams unable to give any access to people, products or subject knowledge. Without it, content becomes generic.",
  ],
  deliverables: [
    {
      title: "Strategy and planning",
      description: "A clear reason to be on each channel and a plan for what to say there.",
      items: [
        "Channel audit and recommendation on where to focus",
        "Audience and competitor review",
        "Content pillars tied to your expertise and customer questions",
        "Tone of voice and visual guidelines for social",
        "Monthly content calendar for approval",
      ],
    },
    {
      title: "Content production",
      description: "Posts that look and sound like your brand, in the formats each platform rewards.",
      items: [
        "Copywriting for posts, captions and carousels",
        "Graphics and templated designs",
        "Short-form video editing for Reels, TikTok and Shorts",
        "Repurposing of blogs, webinars and case studies into social formats",
        "LinkedIn content for founders and subject experts",
      ],
    },
    {
      title: "Publishing and community",
      description: "Reliable posting and a community that gets a timely, human reply.",
      items: [
        "Scheduling and publishing across agreed channels",
        "Comment and direct message management within agreed hours",
        "Escalation process for complaints, leads and sensitive issues",
        "Profile and bio optimisation",
        "Social listening for brand mentions and relevant conversations",
      ],
    },
    {
      title: "Insight and reporting",
      description: "Monthly analysis of what resonated and what to change.",
      items: [
        "Monthly performance report with commentary",
        "Top and bottom content review with lessons",
        "Social referral traffic and conversions from GA4",
        "Quarterly strategy review",
      ],
    },
  ],
  process: [
    {
      title: "Audit and discovery",
      timing: "Weeks 1–2",
      description:
        "We review your current channels, audience, competitors and past content, and talk to your team about goals, customers and the stories worth telling.",
      outputs: ["Channel audit", "Competitor review"],
    },
    {
      title: "Strategy",
      timing: "Weeks 2–3",
      description:
        "We agree which channels to focus on, the role each plays, content pillars, tone of voice and how success will be measured.",
      outputs: ["Social media strategy", "Content pillars", "Tone of voice guide"],
    },
    {
      title: "Set-up and first calendar",
      timing: "Weeks 3–4",
      description:
        "We tidy up profiles, set up scheduling and approval workflows, build design templates and plan the first month of content for your sign-off.",
      outputs: ["Optimised profiles", "Design templates", "First content calendar"],
    },
    {
      title: "Produce, publish and engage",
      timing: "Every month",
      description:
        "We produce and publish content to the agreed calendar, manage comments and messages, and flag leads and issues to your team.",
      outputs: ["Published content", "Community log", "Escalated leads and issues"],
    },
    {
      title: "Review and refine",
      timing: "Monthly and quarterly",
      description:
        "We look at what resonated, adjust formats and topics, and review channel focus and goals each quarter.",
      outputs: ["Monthly report", "Quarterly strategy review"],
    },
  ],
  metrics: [
    { name: "Engagement rate by content pillar", why: "Shows which topics and formats your audience actually values, so we make more of them." },
    { name: "Reach and follower quality", why: "Growth only matters if it is the right people. We look at who is following, not just how many." },
    { name: "Response time to comments and messages", why: "Slow replies lose leads and damage trust. We track how quickly people get an answer." },
    { name: "Social referral traffic and conversions", why: "Visits, sign-ups and enquiries from social in GA4 connect activity to business outcomes." },
    { name: "Saves, shares and profile visits", why: "Stronger signals of interest than likes, and often better predictors of future demand." },
  ],
  engagements: [
    {
      name: "Social media strategy",
      description:
        "Channel audit, strategy, content pillars, tone of voice and a first content calendar your team can run with.",
      timeline: "3–4 weeks",
      bestFor: "Teams who will run social in-house but want a clear plan first.",
    },
    {
      name: "Managed social media",
      description:
        "Strategy, monthly content production, publishing, community management and reporting across agreed channels.",
      timeline: "Monthly, with a 3-month initial term",
      bestFor: "Businesses that want social media handled end to end.",
    },
    {
      name: "Content production support",
      description:
        "Design, copy and video editing to your existing plan, with your team handling publishing and community.",
      timeline: "Monthly",
      bestFor: "In-house teams who need production capacity.",
    },
  ],
  stack: ["Meta Business Suite", "LinkedIn", "Instagram", "TikTok", "YouTube", "Canva", "Adobe Creative Cloud", "CapCut", "Buffer", "Google Analytics 4"],
  faqs: [
    {
      question: "Which platforms should we be on?",
      answer:
        "The ones where your buyers spend time and where you can show up consistently. For most B2B firms that means LinkedIn first; for consumer brands it is often Instagram, TikTok or Facebook. Doing two channels well usually beats doing five badly.",
    },
    {
      question: "How many posts will you publish?",
      answer:
        "We agree a realistic frequency per channel in the strategy, based on your goals, resources and what the platform rewards. Consistency matters more than volume.",
    },
    {
      question: "Do we get to approve content before it goes out?",
      answer:
        "Yes. You see and approve each monthly calendar before anything is published. Once we know your voice well, many clients move to lighter-touch approval, but that is your choice.",
    },
    {
      question: "Who responds to comments and messages?",
      answer:
        "We do, within agreed hours and guidelines. Routine questions get answered directly; leads, complaints and anything sensitive are escalated to your team with an agreed process.",
    },
    {
      question: "What do you need from us?",
      answer:
        "Access to your accounts, brand assets, a point of contact for approvals and regular input: photos, product news, events, opinions and time with your experts. The more real material we have, the less generic the content.",
    },
    {
      question: "How does organic social fit with paid social?",
      answer:
        "They support each other. Organic content builds familiarity and tests ideas cheaply; the best-performing posts often make strong ad creative. If you run paid campaigns with us too, we plan both together.",
    },
  ],
  relatedServices: ["meta-ads", "content-marketing", "branding"],
  tools: ["utm-builder", "content-readability-checker", "conversion-rate-calculator"],
  guides: ["social-media-marketing-for-business", "brand-positioning-digital-identity", "ai-workflows-for-marketing-teams", "digital-marketing-strategy"],
};
