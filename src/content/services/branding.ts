import type { ServiceDetail } from "./types";

export const service: ServiceDetail = {
  slug: "branding",
  metaTitle: "Branding: Positioning, Identity & Design Systems",
  metaDescription:
    "Brand positioning, messaging, visual identity and design systems that make your business easy to understand and recognise. See what is included and how we work.",
  headline: "A brand that explains what you do and why it matters, everywhere it appears",
  standfirst:
    "Positioning and messaging first, then a visual identity and design system your team can use consistently across the website, sales materials and campaigns.",
  overview: [
    "Most branding problems are not really about logos. They show up as a sales team describing the business five different ways, a website that sounds like every competitor, and campaigns that each look as if a different company made them. Buyers notice, even if they cannot say why.",
    "We start with positioning: who you are for, what you do better than the alternatives, and why a buyer should believe it. That becomes a messaging framework your team can actually use, and only then do we design the visual identity that expresses it.",
    "A brand is only useful if it is applied consistently. So we turn the identity into practical tools: guidelines people read, templates they can reuse and, for digital products and websites, a design system and component library that keeps every new page on-brand without starting from scratch.",
  ],
  signals: [
    "Prospects struggle to explain what you do, or confuse you with competitors.",
    "Your team describes the business differently depending on who you ask.",
    "The website, decks and social channels each look and sound different.",
    "You have moved upmarket or changed focus, and the brand still reflects the old business.",
    "Every new page or campaign is designed from scratch because there is no system to work from.",
    "You are launching a new company, product or sub-brand and need it right from the start.",
  ],
  audience: [
    {
      title: "Founders and growing companies",
      description:
        "Businesses that have outgrown the brand they launched with and need one that matches the size of customer they now want to win.",
    },
    {
      title: "B2B and professional services firms",
      description:
        "Firms selling expertise, where clear positioning and a credible, consistent presence shape whether buyers take the first meeting.",
    },
    {
      title: "SaaS and digital product teams",
      description:
        "Teams that need the brand carried through into a design system and component library shared by marketing and product.",
    },
    {
      title: "New launches and sub-brands",
      description:
        "Companies launching a new business, product line or acquisition that needs its own identity within a wider portfolio.",
    },
  ],
  notFor: [
    "Anyone who only needs a quick logo. A freelance designer or logo service is a better fit; our process is built around positioning and systems.",
    "Businesses that cannot give leadership time to the strategy stage. Positioning decisions need input from the people who run the company.",
  ],
  deliverables: [
    {
      title: "Positioning and strategy",
      description: "Agree who you are for, what makes you different and why buyers should believe it.",
      items: [
        "Leadership and customer interviews",
        "Competitor and category audit",
        "Audience definitions and buying triggers",
        "Positioning statement and value proposition",
        "Brand architecture for multiple products or sub-brands",
      ],
    },
    {
      title: "Messaging and verbal identity",
      description: "Words your team can use consistently in sales, marketing and on the website.",
      items: [
        "Messaging framework with key messages and proof points",
        "Tone of voice guidelines with examples",
        "Taglines and elevator pitches",
        "Naming for the company, products or services (optional)",
      ],
    },
    {
      title: "Visual identity system",
      description: "A recognisable look built to work across screens, print and motion.",
      items: [
        "Logo suite and usage rules",
        "Colour palette tested for accessible contrast",
        "Typography system",
        "Iconography, illustration and photography direction",
        "Key brand applications such as decks, social templates and stationery",
      ],
    },
    {
      title: "Design system and guidelines",
      description: "The tools that keep the brand consistent long after launch.",
      items: [
        "Brand guidelines document",
        "Design tokens for colour, type, spacing and radius",
        "Figma component library",
        "Coded component library in React and Tailwind (optional)",
        "Editable templates for everyday use",
      ],
    },
  ],
  process: [
    {
      title: "Discovery",
      timing: "Weeks 1–3",
      description:
        "We interview leadership, customers and front-line staff, audit your current brand and competitors, and review sales conversations to understand how buyers really decide.",
      outputs: ["Discovery findings", "Competitor and category audit"],
    },
    {
      title: "Positioning and messaging",
      timing: "Weeks 3–6",
      description:
        "We draft positioning options, test them with your team in a workshop and refine the chosen direction into a messaging framework and tone of voice.",
      outputs: ["Positioning statement", "Messaging framework", "Tone of voice guide"],
    },
    {
      title: "Visual identity",
      timing: "Weeks 6–10",
      description:
        "We explore distinct creative routes, show each applied to real examples such as your homepage and a sales deck, then develop the chosen route into a full identity.",
      outputs: ["Creative routes", "Final identity system"],
    },
    {
      title: "Design system and guidelines",
      timing: "Weeks 10–14",
      description:
        "The identity is turned into guidelines, design tokens, a component library and templates so your team and partners can use it without us.",
      outputs: ["Brand guidelines", "Figma component library", "Templates"],
    },
    {
      title: "Rollout",
      timing: "From week 14, as needed",
      description:
        "We help prioritise where the new brand goes first, brief internal teams and other agencies, and apply it to the website and key materials.",
      outputs: ["Rollout plan", "Team briefing session"],
    },
  ],
  metrics: [
    { name: "Message clarity", why: "Whether prospects and new staff can explain what you do after seeing your site or deck, checked through short interviews or tests." },
    { name: "Brand consistency", why: "How many live touchpoints follow the guidelines, from the website to sales decks and social posts." },
    { name: "Branded search demand", why: "Searches for your company name over time show whether more people are remembering and looking for you." },
    { name: "Sales conversation quality", why: "Feedback from your sales team on whether prospects arrive better informed and objections change." },
    { name: "Design system adoption", why: "How often teams build from shared components and templates rather than one-off designs." },
  ],
  engagements: [
    {
      name: "Brand strategy",
      description:
        "Positioning, audience definitions, messaging framework and tone of voice, without a visual redesign.",
      timeline: "4–6 weeks",
      bestFor: "Businesses whose look is fine but whose message is unclear or inconsistent.",
    },
    {
      name: "Full brand identity",
      description:
        "Strategy, messaging, visual identity, guidelines and core templates, with optional naming.",
      timeline: "Typically 10–16 weeks",
      bestFor: "Rebrands, new companies and businesses that have changed direction.",
    },
    {
      name: "Design system",
      description:
        "Design tokens, a Figma component library and optional coded components built from an existing brand.",
      timeline: "6–10 weeks",
      bestFor: "Teams with a settled brand that need it applied consistently across web and product.",
    },
  ],
  stack: ["Figma", "Figma Variables", "Storybook", "React", "Tailwind CSS", "Adobe Illustrator", "Adobe InDesign", "Frontify"],
  faqs: [
    {
      question: "Do we need a full rebrand or just a refresh?",
      answer:
        "Often a refresh is enough. If buyers already recognise and trust your brand, sharpening the message and tidying the visual system may achieve what you need with less disruption. Discovery tells us which, and we will recommend the smaller change if it does the job.",
    },
    {
      question: "Why do you start with positioning rather than design?",
      answer:
        "Because design has to express something. Without agreed positioning, visual choices become a matter of taste and are hard to judge. With it, every decision can be checked against whether it helps the right buyer understand why you are different.",
    },
    {
      question: "How many design options will we see?",
      answer:
        "We usually present a small number of distinct creative routes, each applied to real examples so you can judge them in context. We then develop one route in depth rather than producing endless variations.",
    },
    {
      question: "Can you help name our company or product?",
      answer:
        "Yes, as an optional stage. We generate and shortlist names against your positioning, then run initial checks on domain and social availability. Formal trademark clearance should always be confirmed by a qualified trademark lawyer.",
    },
    {
      question: "What is a design system and do we need one?",
      answer:
        "It is a shared set of design tokens, components and rules that teams build from, so new pages and screens stay consistent without redesigning each one. If you publish a lot of web pages or run a digital product, it usually saves time quickly. Smaller businesses may only need guidelines and templates.",
    },
    {
      question: "Who owns the brand assets at the end?",
      answer:
        "You do. You receive the source files, font licensing guidance, Figma libraries and any code, with full rights to use and adapt them.",
    },
  ],
  relatedServices: ["website-development", "seo", "email-marketing"],
  tools: ["seo-meta-preview", "content-readability-checker"],
  guides: ["brand-positioning-digital-identity", "high-converting-business-website", "digital-marketing-strategy", "web-accessibility-guide"],
};
