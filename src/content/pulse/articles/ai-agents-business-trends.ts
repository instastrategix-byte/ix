import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "ai-agents-business-trends",
  headline: "Businesses are piloting AI agents widely, but Gartner's surveys show governance and value lagging behind",
  subtitle:
    "Eighteen months of Gartner research tells a consistent story: most organisations are experimenting with agents, few trust the controls, and the savings are being tested against workforce and software budgets.",
  metaTitle: "AI agent adoption: what Gartner's surveys show",
  metaDescription:
    "A trend-watch of Gartner surveys from June 2025 to July 2026 on how businesses adopt AI agents, where pilots stall, and what it means for budgets and teams.",
  category: "ai-agents-automation",
  tags: ["ai-agents", "workflow-automation", "measurement"],
  format: "trend-watch",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "verified",
    checkedOn: "2026-12-10",
    note: "Figures come from Gartner press releases dated June 2025 to July 2026. Several are forecasts rather than measurements, and are labelled as such.",
  },
  takeaways: [
    "Gartner's 2025 surveys found three in four IT application leaders and four in five martech leaders were already piloting or running some form of AI agent.",
    "Only 13% of IT application leaders strongly agreed they had the right governance in place, and 45% of martech leaders said vendor agents had not met expectations.",
    "Gartner still forecasts that over 40% of agentic AI projects will be cancelled by the end of 2027, mainly on cost, value and risk grounds.",
    "In 2026 the conversation moved to money: Gartner says up to $234 billion of enterprise application spend is exposed to agents through 2030.",
    "The practical lesson is to pick narrow, measurable use cases and fund the people and controls around them, not just the licences.",
  ],
  intro: [
    "If you only read vendor keynotes, you would assume AI agents are already running large parts of most businesses. Gartner's published survey data paints a more uneven picture. Across a run of press releases from June 2025 to July 2026, the research firm has tracked how quickly organisations are trying agents, where those pilots disappoint, and what agents may do to software budgets and staffing.",
    "We read each release in full and pulled out the figures that matter for business owners and marketing teams. The pattern is consistent: experimentation is now the norm, but trust in the controls, clarity about the problem being solved, and measurable returns are all trailing well behind.",
  ],
  body: [
    { type: "h2", text: "Experimentation has become the default" },
    {
      type: "p",
      text: "The clearest signal is how few organisations are sitting this out. In a survey of 360 IT application leaders run in May and June 2025, Gartner found that 75% were piloting, deploying or had deployed some form of AI agent ([Gartner, September 2025](https://www.gartner.com/en/newsroom/press-releases/2025-09-30-gartner-survey-finds-just-15-percent-of-it-application-leaders-are-considering-piloting-or-deploying-fully-autonomous-ai-agents)). Only 15% were considering, piloting or deploying *fully autonomous* agents, which tells you most of this activity is supervised, task-level automation rather than agents acting alone.",
    },
    {
      type: "p",
      text: "Marketing teams are, if anything, further along. A Gartner survey of 413 martech leaders, fielded from June to August 2025, found 81% piloting or fully running AI agent initiatives ([Gartner, October 2025](https://www.gartner.com/en/newsroom/press-releases/2025-10-29-gartner-survey-finds-45-percent-of-martech-leaders-say-existing-vendor-offered-ai-agents-fail-to-meet-their-expectations-of-promised-business-performance)). The most common uses were content and marketing asset production (52% of those piloting), asset enrichment (49%) and campaign management and optimisation (43%).",
    },
    {
      type: "table",
      caption: "Selected Gartner survey findings on AI agents, 2025–2026",
      head: ["Release", "Who was surveyed", "Headline finding"],
      rows: [
        ["June 2025", "3,412 webinar attendees (January 2025 poll)", "19% had made significant agentic AI investments; 42% conservative ones"],
        ["September 2025", "360 IT application leaders", "75% piloting or deploying some form of agent; 13% strongly agree governance is adequate"],
        ["October 2025", "413 martech leaders", "81% piloting or running agents; 45% say vendor agents fall short"],
        ["April 2026", "321 customer service leaders", "85% are expanding human agent responsibilities"],
        ["May 2026", "350 executives at $1bn+ organisations", "About 80% piloting autonomous capabilities report workforce reductions"],
      ],
    },
    { type: "h2", text: "Where the pilots are stalling" },
    {
      type: "p",
      text: "Adoption is broad, but confidence is thin. In the IT leaders' survey, just 13% strongly agreed they had the right governance structures to manage agents, 19% had high or complete trust in vendors' protection against hallucinations, and 74% saw agents as a new attack vector. Only 14% strongly agreed that IT, business users and leadership were aligned on which problems AI should solve.",
    },
    {
      type: "p",
      text: "That alignment gap matters. Gartner reported that aligned organisations were 1.6 times more likely to describe agents as transformative. Among martech leaders, 45% of those with agents in pilots or production said vendor-supplied agent capabilities had not delivered the business performance promised, half said their technical and data stack was not ready, and half cited a shortage of technical talent.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Watch for agent washing",
      text: "In June 2025 Gartner warned that many vendors were rebranding chatbots, assistants and RPA tools as agentic, and estimated that only about 130 of the thousands of agentic AI vendors were real. Ask any supplier what the product decides and does on its own, and what still needs a human.",
    },
    { type: "h3", text: "The cancellation forecast still stands" },
    {
      type: "p",
      text: "Gartner's best-known prediction in this area is that over 40% of agentic AI projects will be cancelled by the end of 2027, because of escalating costs, unclear business value or inadequate risk controls ([Gartner, June 2025](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)). The same release forecast that at least 15% of day-to-day work decisions will be made autonomously through agentic AI by 2028, and that 33% of enterprise software applications will include agentic AI by then. Treat both as forecasts, not measurements.",
    },
    { type: "h2", text: "In 2026, the debate moved to budgets and headcount" },
    {
      type: "p",
      text: "Gartner's 2026 releases shifted from whether firms are trying agents to what agents do to costs. A survey of 350 executives at organisations with at least $1 billion in revenue, run in the third quarter of 2025, found roughly 80% of those piloting or deploying autonomous capabilities reported workforce reductions. Gartner's headline point was that those cuts may free budget but do not by themselves deliver returns; the firms improving ROI were the ones investing in skills, roles and operating models ([Gartner, May 2026](https://www.gartner.com/en/newsroom/press-releases/2026-05-05-gartner-says-autonomous-business-and-artificial-intelligence-layoffs-may-create-budget-room-but-do-not-deliver-returns)).",
    },
    {
      type: "p",
      text: "Customer service shows the same tension. Of 321 service leaders surveyed in September and October 2025, 80% reported pressure to make workforce changes, 31% had implemented or were planning AI-driven frontline layoffs through the first quarter of 2027, yet 85% were adding new responsibilities to frontline roles ([Gartner, April 2026](https://www.gartner.com/en/newsroom/press-releases/2026-04-28-gartner-survey-finds-eighty-five-percent-of-service-and-support-leaders-are-expanding-human-agent-responsibilities-despite-expectations-of-mass-ai-layoffs)). A separate Gartner customer survey found 54% of US customers trusted human agents more than AI for recommendations.",
    },
    {
      type: "p",
      text: "Software budgets are the other pressure point. In July 2026 Gartner said up to $234 billion of enterprise application spending is exposed to what it calls agentic arbitrage between now and 2030, roughly 20% of enterprise application SaaS spend by that year, because agents completing tasks across several systems reduce how many interfaces people need to touch ([Gartner, July 2026](https://www.gartner.com/en/newsroom/press-releases/2026-07-01-gartner-says-us-dollars-234-billion-in-enterprise-application-software-spend-is-at-risk-from-agentic-artificial-intelligence)). Gartner framed this as SaaS changing shape rather than disappearing.",
    },
    { type: "h2", text: "What this means for smaller businesses and marketing teams" },
    {
      type: "p",
      text: "Most of these surveys cover large organisations, so read them as direction rather than a benchmark for a 20-person firm. The lessons still transfer. The teams getting value are the ones that agree on the problem first, measure outcomes, and keep people on the work where trust matters. If you are still deciding whether you need an agent at all, our guide to [AI agents versus chatbots](/blog/ai-agents-vs-chatbots) sets out the difference.",
    },
    {
      type: "steps",
      title: "A practical sequence for the next quarter",
      items: [
        { title: "Name one workflow", text: "Pick a repetitive, rules-heavy process with a clear owner, such as lead routing or support triage." },
        { title: "Set the baseline", text: "Record today's time, cost and error rate so you can judge the agent against it, not against a demo." },
        { title: "Decide the human checkpoint", text: "Write down which actions the agent may take alone and which need approval." },
        { title: "Check the vendor's claims", text: "Ask what is genuinely autonomous, what data it needs, and how failures are logged." },
        { title: "Review at 90 days", text: "Keep, expand or stop it on measured results, budgeting for training as well as licences." },
      ],
    },
    {
      type: "p",
      text: "Our [AI automation service](/services/ai-automation) follows this kind of scoped approach, and the [ROI and ROAS calculator](/tools/roi-roas-calculator) is a quick way to sanity-check whether a pilot's savings justify its running costs. For the security side, see our guide to [AI automation security](/blog/ai-automation-security).",
    },
    { type: "h2", text: "What is still uncertain" },
    {
      type: "ul",
      items: [
        "Most figures are self-reported by senior leaders, and several are from 2025 fieldwork; adoption may have moved since.",
        "The cancellation, decision-making and SaaS-exposure numbers are Gartner forecasts and could be revised.",
        "There is little published, independently measured evidence yet on returns for small and mid-sized firms specifically.",
      ],
    },
  ],
  faqs: [
    {
      question: "Are most businesses already using AI agents?",
      answer:
        "Most large organisations Gartner surveyed in 2025 were at least piloting some form of agent, but only a small minority were working with fully autonomous agents.",
    },
    {
      question: "Why does Gartner expect so many agent projects to be cancelled?",
      answer:
        "Its June 2025 release pointed to escalating costs, unclear business value and inadequate risk controls, and noted that many early projects were hype-driven experiments.",
    },
    {
      question: "Should a small business wait before trying agents?",
      answer:
        "Not necessarily. A narrow, measured pilot with a clear human checkpoint carries limited risk; what the data argues against is broad roll-outs without a defined problem or baseline.",
    },
  ],
  sources: [
    {
      title: "Gartner Predicts Over 40% of Agentic AI Projects Will Be Canceled by End of 2027",
      publisher: "Gartner",
      url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
      date: "2025-06-25",
      kind: "primary",
    },
    {
      title: "Gartner Survey Finds Just 15% of IT Application Leaders Are Considering, Piloting, or Deploying Fully Autonomous AI Agents",
      publisher: "Gartner",
      url: "https://www.gartner.com/en/newsroom/press-releases/2025-09-30-gartner-survey-finds-just-15-percent-of-it-application-leaders-are-considering-piloting-or-deploying-fully-autonomous-ai-agents",
      date: "2025-09-30",
      kind: "primary",
    },
    {
      title: "Gartner Survey Finds 45% of Martech Leaders Say Existing Vendor-Offered AI Agents Fail to Meet Their Expectations",
      publisher: "Gartner",
      url: "https://www.gartner.com/en/newsroom/press-releases/2025-10-29-gartner-survey-finds-45-percent-of-martech-leaders-say-existing-vendor-offered-ai-agents-fail-to-meet-their-expectations-of-promised-business-performance",
      date: "2025-10-29",
      kind: "primary",
    },
    {
      title: "Gartner Survey Finds 85% of Service and Support Leaders Are Expanding Human Agent Responsibilities",
      publisher: "Gartner",
      url: "https://www.gartner.com/en/newsroom/press-releases/2026-04-28-gartner-survey-finds-eighty-five-percent-of-service-and-support-leaders-are-expanding-human-agent-responsibilities-despite-expectations-of-mass-ai-layoffs",
      date: "2026-04-28",
      kind: "primary",
    },
    {
      title: "Gartner Says Autonomous Business and AI Layoffs May Create Budget Room, but Do Not Deliver Returns",
      publisher: "Gartner",
      url: "https://www.gartner.com/en/newsroom/press-releases/2026-05-05-gartner-says-autonomous-business-and-artificial-intelligence-layoffs-may-create-budget-room-but-do-not-deliver-returns",
      date: "2026-05-05",
      kind: "primary",
    },
    {
      title: "Gartner Says $234 Billion in Enterprise Application Software Spend Is at Risk from Agentic AI",
      publisher: "Gartner",
      url: "https://www.gartner.com/en/newsroom/press-releases/2026-07-01-gartner-says-us-dollars-234-billion-in-enterprise-application-software-spend-is-at-risk-from-agentic-artificial-intelligence",
      date: "2026-07-01",
      kind: "primary",
    },
  ],
  relatedPulse: ["agentic-ai-foundation-interoperability-standards", "agent-control-planes-vendor-platforms"],
  relatedBlog: ["ai-agents-vs-chatbots", "ai-automation-for-business", "human-teams-and-ai"],
  services: ["ai-automation"],
  tools: ["roi-roas-calculator"],
};
