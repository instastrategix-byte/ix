import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "eu-ai-act-omnibus-december-deadlines",
  headline: "EU AI Act: two Omnibus deadlines have now passed, and high-risk rules wait until December 2027",
  subtitle:
    "Since 2 December 2026, AI tools that create non-consensual intimate images are banned in the EU, and older generative systems must mark their output. Most high-risk duties are postponed to late 2027 and 2028.",
  metaTitle: "EU AI Act Omnibus: What Applies Since 2 December",
  metaDescription:
    "The Digital Omnibus on AI moved high-risk deadlines to 2027–28 but brought new duties from 2 December 2026. What changed, who is affected and what to do now.",
  category: "artificial-intelligence",
  tags: ["ai-regulation", "frontier-models", "ai-safety"],
  format: "briefing",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "The amended AI Act is in force, but Commission guidance, harmonised standards and national enforcement arrangements are still being finalised. Dates are as stated in Regulation (EU) 2026/1744 as of December 2026.",
  },
  takeaways: [
    "Regulation (EU) 2026/1744, the Digital Omnibus on AI, was published in the Official Journal on 24 July 2026 and amends the AI Act.",
    "Since 2 December 2026, AI systems that generate non-consensual intimate images of identifiable people, or child sexual abuse material, are prohibited practices.",
    "Generative AI systems placed on the market before 2 August 2026 had until 2 December 2026 to meet the Article 50(2) duty to mark synthetic output.",
    "High-risk obligations now apply from 2 December 2027 for Annex III uses such as employment and credit, and from 2 August 2028 for AI built into regulated products.",
    "The AI literacy duty was softened to taking measures that support staff literacy, but it was not removed.",
  ],
  intro: [
    "Two dates written into the EU's revised AI Act took effect on 2 December 2026. From that day, a new ban covers AI systems that generate realistic intimate images of identifiable people without their consent, and providers of older generative AI systems had to start marking their output as machine-generated. Both come from Regulation (EU) 2026/1744, the so-called Digital Omnibus on AI.",
    "The same law pushed back the obligations most businesses were bracing for. Rules for stand-alone high-risk AI systems, originally due on 2 August 2026, now apply from 2 December 2027. For companies that build on or deploy AI in the EU, the result is a calendar that is both longer and more crowded than it was a year ago.",
  ],
  body: [
    { type: "h2", text: "What the Digital Omnibus on AI changed" },
    {
      type: "p",
      text: "The European Commission proposed the Omnibus on 19 November 2025 as part of a wider digital simplification package. According to the [European Parliament's research briefing](https://www.europarl.europa.eu/thinktank/en/document/EPRS_BRI(2026)782651), negotiators reached agreement on 7 May 2026 and Parliament approved the text on 16 June 2026. The Council gave its final approval at the end of June, and the [final regulation on EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) is dated 8 July 2026. It was published on 24 July and entered into force on the third day after publication, a few days before the original high-risk deadline.",
    },
    {
      type: "p",
      text: "The briefing explains the reasoning: designation of national authorities had been slow, and the harmonised standards and compliance tools that high-risk providers need were not ready. The Omnibus therefore replaces the single August 2026 date with fixed later dates rather than an open-ended pause.",
    },
    {
      type: "table",
      caption: "Key AI Act dates after Regulation (EU) 2026/1744",
      head: ["Obligation", "Applies from", "Status in December 2026"],
      rows: [
        ["Prohibited practices and AI literacy (original)", "2 February 2025", "In force"],
        ["General-purpose AI model obligations", "2 August 2025", "In force"],
        ["Commission enforcement powers for general-purpose AI", "2 August 2026", "In force"],
        ["Transparency obligations (Article 50)", "2 August 2026", "In force"],
        ["New bans on non-consensual intimate content and CSAM", "2 December 2026", "In force"],
        ["Article 50(2) marking for systems placed on the market before 2 August 2026", "2 December 2026", "In force"],
        ["National regulatory sandboxes operational", "2 August 2027", "Pending"],
        ["General-purpose AI models placed on the market before 2 August 2025", "2 August 2027", "Pending"],
        ["High-risk systems under Article 6(2) and Annex III", "2 December 2027", "Pending"],
        ["High-risk AI in products under Article 6(1) and Annex I", "2 August 2028", "Pending"],
      ],
    },
    {
      type: "p",
      text: "The general-purpose AI dates come from the [Commission's guidance for model providers](https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers), last updated in November 2026. The others are set out in the amended Article 113 and Article 111 of the AI Act.",
    },

    { type: "h2", text: "The two December changes in detail" },
    { type: "h3", text: "A new prohibited practice" },
    {
      type: "p",
      text: "The Omnibus adds two items to the list of banned AI practices in Article 5. The first covers placing on the market, putting into service or using AI systems that generate or manipulate realistic intimate images or material of identifiable people without their consent. The second covers systems that generate or manipulate child sexual abuse material. Both apply from 2 December 2026. Mainstream business tools are unlikely to be designed for either purpose, but any company that offers image or video generation should check that its safeguards, terms and abuse handling would stand up if a regulator asked.",
    },
    { type: "h3", text: "Marking duties for older generative systems" },
    {
      type: "p",
      text: "Article 50(2) requires providers of systems that generate synthetic audio, images, video or text to mark the output in a machine-readable way so that it can be detected as artificially generated. The general transparency obligations applied from 2 August 2026. For systems already on the market before that date, the Omnibus set a transition: providers had to take the necessary steps to comply by 2 December 2026. The Council's announcement described this as cutting the proposed grace period from six months to three.",
    },
    {
      type: "p",
      text: "To help, the Commission published a voluntary [Code of Practice on marking and labelling AI-generated content](https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content) on 10 June 2026. It addresses providers and deployers of generative AI, and covers labelling deepfakes, labelling AI-generated text published on matters of public interest, and telling people when they are talking to a chatbot.",
    },

    { type: "h2", text: "What else the Omnibus changed for businesses" },
    {
      type: "ul",
      items: [
        "**AI literacy**: providers and deployers must now take measures to support the AI literacy of their staff, rather than ensure a sufficient level of it. The Commission and member states take on a duty to support those efforts.",
        "**Smaller firms**: new definitions of SMEs and small mid-caps come with simplified technical documentation and quality management that is proportionate to organisation size.",
        "**Registration**: the information required when a provider registers a system it has assessed as not high-risk under Article 6(3) is streamlined, though the assessment must still be documented.",
        "**Supervision**: the AI Office's competence is clarified for AI systems built on a general-purpose model when the same provider develops both.",
        "**Sector overlaps**: machinery is taken out of direct application of the Act, and a mechanism lets the Commission limit duplication where sectoral law already sets AI-specific requirements.",
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Deferred is not cancelled",
      text: "The high-risk requirements themselves were not rewritten away. If you use AI for recruitment, employee management, credit scoring or other Annex III purposes, the obligations are the same; you have until 2 December 2027 to meet them.",
    },

    { type: "h2", text: "Who is affected and what to do now" },
    {
      type: "steps",
      title: "A practical checklist for December 2026",
      items: [
        { title: "Inventory your AI use", text: "List every AI system you build, buy or deploy in the EU, and note whether you act as provider or deployer for each." },
        { title: "Check generative features", text: "If you offer image, video, audio or text generation to EU users, confirm that output is marked and that deepfake or public-interest text labelling is handled." },
        { title: "Screen for the new bans", text: "Review abuse controls on any image or video tool so it cannot readily be used to create intimate images of real people." },
        { title: "Flag likely high-risk uses", text: "Identify HR, credit and similar uses now; December 2027 leaves time for documentation, risk management and human oversight, but not much slack." },
        { title: "Keep literacy measures on record", text: "Training and guidance for staff who use AI remain expected; document what you provide." },
      ],
    },
    {
      type: "p",
      text: "Much of this overlaps with sound security and governance practice. Our guide to [AI automation security](/blog/ai-automation-security) covers DPIAs, vendor checks and logging, and [building an AI-ready business](/blog/building-an-ai-ready-business) covers policies and ownership. If you need help mapping automations against these duties, our [AI automation service](/services/ai-automation) starts with exactly that inventory.",
    },

    { type: "h2", text: "What is still uncertain" },
    {
      type: "p",
      text: "Several pieces are not yet settled. Harmonised standards for high-risk systems were one of the reasons for the delay, and businesses will need them to show compliance. National authorities and sandboxes are still being set up, with sandboxes due by 2 August 2027. Commission guidance on how sectoral law and the AI Act interact is still to come. And while the Commission has held enforcement powers over general-purpose AI providers since 2 August 2026, how it will use them is only beginning to emerge. For the model releases that sit under those rules, see our report on [gated access to frontier AI models](/digital-pulse/frontier-ai-models-gated-cyber-access).",
    },
  ],
  faqs: [
    {
      question: "Does the AI Act's high-risk regime still apply to my business?",
      answer: "If you provide or deploy AI for an Annex III purpose, such as recruitment or credit scoring, yes. The Omnibus moved the start date to 2 December 2027 but did not remove the obligations.",
    },
    {
      question: "Is the AI literacy requirement gone?",
      answer: "No. It was reworded so that providers and deployers must take measures to support staff AI literacy, rather than guarantee a particular level. Keeping a record of training remains sensible.",
    },
    {
      question: "Is the Code of Practice on AI-generated content mandatory?",
      answer: "The Commission describes it as voluntary. It is a way to show how you meet the Article 50 transparency duties, which are themselves binding.",
    },
  ],
  sources: [
    { title: "Regulation (EU) 2026/1744 (Digital Omnibus on AI)", publisher: "EUR-Lex, Official Journal of the European Union", url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj", date: "2026-07-24", kind: "primary" },
    { title: "Artificial Intelligence: Council gives final green light to simplify and streamline rules", publisher: "Council of the EU (via EEAS)", url: "https://eeas.europa.eu/delegations/chile/artificial-intelligence-council-gives-final-green-light-simplify-and-streamline-rules_en", date: "2026-06-30", kind: "primary" },
    { title: "Digital Omnibus on AI (EPRS briefing)", publisher: "European Parliamentary Research Service", url: "https://www.europarl.europa.eu/thinktank/en/document/EPRS_BRI(2026)782651", date: "2026-06-16", kind: "primary" },
    { title: "Commission publishes Code of Practice on marking and labelling of AI-generated content", publisher: "European Commission", url: "https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content", date: "2026-06-10", kind: "primary" },
    { title: "Guidelines for providers of general-purpose AI models", publisher: "European Commission", url: "https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers", date: "2026-11-25", kind: "primary" },
  ],
  relatedPulse: ["frontier-ai-models-gated-cyber-access", "ai-copyright-rulings-training-data-licensing"],
  relatedBlog: ["ai-automation-security", "building-an-ai-ready-business"],
  services: ["ai-automation"],
  tools: [],
};
