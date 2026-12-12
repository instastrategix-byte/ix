import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "frontier-ai-models-gated-cyber-access",
  headline: "Frontier AI releases now ship in tiers as OpenAI and Anthropic gate their most capable cyber features",
  subtitle:
    "The autumn's flagships from OpenAI, Anthropic and Google arrived with cyber capabilities their makers rate as frontier-level. OpenAI and Anthropic put the full capability behind verification, with safeguarded versions for everyone else.",
  metaTitle: "Frontier AI Models Now Ship With Gated Access Tiers",
  metaDescription:
    "GPT-6 Astra, Claude Fable and Mythos 5.2 and Gemini 4 Carbon show a new release pattern: restricted cyber capabilities, verification programmes and more safeguards.",
  category: "artificial-intelligence",
  tags: ["frontier-models", "ai-safety", "cybersecurity"],
  format: "trend-watch",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "Access programmes, safeguards and pricing are changing quickly. Details are as published by OpenAI, Anthropic and Google between September and November 2026.",
  },
  takeaways: [
    "OpenAI said in September 2026 that GPT-6 Astra was its first model rated Critical for cybersecurity under its Preparedness Framework, with advanced cyber work restricted at first.",
    "Anthropic's 9 November release split one model into Claude Fable 5.2, with stronger safeguards for all users, and Claude Mythos 5.2 for vetted organisations.",
    "Google described Gemini 4 Carbon, released on 10 November, as its strongest model with frontier performance in cybersecurity and long-horizon tasks.",
    "For businesses, safeguards can pause or block legitimate work, so agent workflows and security use cases need testing against each vendor's access tier.",
  ],
  intro: [
    "The biggest model launches of autumn 2026 shared something beyond higher benchmark scores. OpenAI, Anthropic and Google each released a flagship model whose cybersecurity abilities they presented as frontier-level, and at least two of them restricted the most capable version to approved organisations while offering a safeguarded version to everyone else.",
    "That is a change in how frontier AI reaches businesses. The model you call through an API or use in a chat app may not be the most capable configuration its maker has, and the safeguards wrapped around it can affect ordinary work, especially long-running agent tasks.",
  ],
  body: [
    { type: "h2", text: "Three launches, one pattern" },
    {
      type: "table",
      caption: "Flagship releases with gated capabilities, September to November 2026",
      head: ["Model", "Announced", "What the maker said", "How access is tiered"],
      rows: [
        ["GPT-6 Astra (OpenAI)", "1–3 Sep 2026", "First model at the Critical cyber level under OpenAI's Preparedness Framework", "Advanced cyber work for a small group of alpha testers first, then wider access through Daybreak Blue"],
        ["Claude Fable 5.2 and Mythos 5.2 (Anthropic)", "9 Nov 2026", "Same underlying model; Fable has stronger cyber and biology safeguards", "Fable for all users; Mythos for vetted organisations via verification programmes"],
        ["Gemini 4 Carbon (Google)", "10 Nov 2026", "Strongest Google model, with frontier performance in cybersecurity and long-horizon tasks", "Paid API tier, AI Studio and Android Studio; Google AI Ultra subscribers in Antigravity"],
      ],
    },
    {
      type: "flow",
      title: "How a gated frontier release now typically works",
      items: ["Capability evaluation", "Risk rating", "Safeguarded public model", "Verified-access tier", "Gradual expansion"],
    },

    { type: "h2", text: "OpenAI: Critical rating and staged access" },
    {
      type: "p",
      text: "In its [path to Astra post](https://openai.com/index/path-to-astra/) on 1 September 2026, OpenAI said GPT-6 Astra was the first model it had designated at the Critical cybersecurity capability level, and that it judged its safeguards sufficient to release it. Access to the most advanced cyber capabilities would start with a small group of alpha testers and later expand through its Daybreak Blue programme for defensive use. OpenAI noted that the Astra results it reported reflected Daybreak Blue access rather than the default production configuration.",
    },
    {
      type: "p",
      text: "The post is also candid about friction. Extra checks may slow, pause or stop legitimate work, including long-running agent tasks that do not look directly related to security. In ChatGPT or Codex users may be asked to review a paused action; through the API the task stops. Higher-risk accounts get a more conservative boundary. OpenAI's [safety overview](https://openai.com/index/safety-overview-gpt-6-astra) on 3 September called Astra the most capable model it had ever broadly deployed and said misalignment monitoring applies to all tool-using inference in external deployment.",
    },

    { type: "h2", text: "Anthropic: one model, two names" },
    {
      type: "p",
      text: "Anthropic's [9 November announcement](https://www.anthropic.com/news/claude-fable-and-mythos-5-2) made the split explicit. Claude Fable 5.2 and Claude Mythos 5.2 are the same underlying model. Fable carries stronger cybersecurity and biology safeguards and is available to all users, including through Amazon Web Services, Google Cloud and Microsoft Azure. Mythos is available to vetted organisations working in dual-use areas, through a Cyber Verification Program and a Life Sciences Verification Program.",
    },
    {
      type: "ul",
      items: [
        "Fable 5.2 blocks high-risk cyber activity such as penetration testing, exploit generation and binary-based vulnerability work, and most research biology tasks.",
        "Blocked cyber queries are answered by an older model, Opus 4.8, and blocked biology queries by Opus 5, rather than refused outright.",
        "Anthropic says Fable 5.2 blocks about 55% fewer requests overall than Fable 5.1.",
        "Standard pricing is $8 per million input tokens and $40 per million output tokens, with an optional faster mode at double that.",
        "Claude Enterprise customers can use Claude Security, which runs on Mythos 5.2, without joining the verification programme.",
      ],
    },

    { type: "h2", text: "Google: cyber capability as a selling point" },
    {
      type: "p",
      text: "Google's [Gemini 4 Carbon announcement](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-4-carbon-developers/) on 10 November positioned the model for sustained agentic workflows in software engineering, full-stack web development and scientific research, and highlighted its cybersecurity performance. Developers could build with it on the paid tier of the Gemini API from launch. The post did not describe a separate verified-access tier or give pricing, so treat Google's approach to gating as unconfirmed from its own announcement.",
    },

    { type: "h2", text: "Why this matters for businesses building on AI" },
    {
      type: "compare",
      title: "What the tiered model means in practice",
      left: {
        label: "Benefits",
        items: [
          "Strong general models remain broadly available at published prices",
          "Security teams have a defined route to more capable tools",
          "Safeguards reduce the chance your account is used for abuse",
        ],
      },
      right: {
        label: "Costs and risks",
        items: [
          "Published benchmarks may reflect a tier you cannot use",
          "Legitimate tasks can be paused, rerouted or blocked",
          "Behaviour may differ between chat apps, APIs and cloud platforms",
        ],
      },
    },
    {
      type: "steps",
      title: "What to do before switching to a new flagship",
      items: [
        { title: "Match benchmarks to your tier", text: "Check whether headline results came from the default model or from a restricted configuration." },
        { title: "Test real workflows", text: "Run your own agent and automation tasks end to end and record pauses, refusals and reroutes." },
        { title: "Plan for interruptions", text: "Design workflows so that a stopped API task fails safely and alerts a person, rather than leaving half-finished work." },
        { title: "Apply if you need it", text: "If you run security operations, look at the relevant verification programme rather than trying to work around safeguards." },
        { title: "Re-check costs", text: "Effort levels, faster modes and rerouting all change cost per task; model the economics with a tool such as our [ROI calculator](/tools/roi-roas-calculator)." },
      ],
    },
    {
      type: "p",
      text: "This sits alongside regulation. Providers of general-purpose AI models in the EU have faced Commission enforcement powers since August 2026, as our [AI Act Omnibus briefing](/digital-pulse/eu-ai-act-omnibus-december-deadlines) explains. For a broader view of where models fit in your operations, see [AI automation for small and medium businesses](/blog/ai-automation-for-business), or talk to our [AI automation team](/services/ai-automation) about testing a new model against your workflows.",
    },

    { type: "h2", text: "What remains unclear" },
    {
      type: "p",
      text: "Each lab defines its risk thresholds differently, so a Critical rating at one company is not directly comparable with a safeguard level at another. Verification programmes are new, and none of the three announcements sets out how long approval takes or which business types qualify beyond broad descriptions. Both OpenAI and Anthropic say they will keep adjusting safeguards, which means the amount of friction you see today may change within weeks.",
    },
  ],
  faqs: [
    {
      question: "Is Claude Mythos 5.2 a different model from Claude Fable 5.2?",
      answer: "Anthropic says they are the same underlying model. Fable has stronger cybersecurity and biology safeguards and is available to all users; Mythos is limited to vetted organisations.",
    },
    {
      question: "Will safeguards affect ordinary business tasks?",
      answer: "They can. OpenAI says extra checks may pause or stop legitimate work, including long-running agent tasks. Test your own workflows before relying on a new model in production.",
    },
  ],
  sources: [
    { title: "The path to Astra", publisher: "OpenAI", url: "https://openai.com/index/path-to-astra/", date: "2026-09-01", kind: "primary" },
    { title: "Safety overview: GPT-6 Astra", publisher: "OpenAI", url: "https://openai.com/index/safety-overview-gpt-6-astra", date: "2026-09-03", kind: "primary" },
    { title: "Introducing Claude Fable 5.2 and Claude Mythos 5.2", publisher: "Anthropic", url: "https://www.anthropic.com/news/claude-fable-and-mythos-5-2", date: "2026-11-09", kind: "primary" },
    { title: "Gemini 4 Carbon for developers", publisher: "Google", url: "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-4-carbon-developers/", date: "2026-11-10", kind: "primary" },
    { title: "Guidelines for providers of general-purpose AI models", publisher: "European Commission", url: "https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers", date: "2026-11-25", kind: "primary" },
  ],
  relatedPulse: ["eu-ai-act-omnibus-december-deadlines", "ai-copyright-rulings-training-data-licensing"],
  relatedBlog: ["ai-automation-for-business", "ai-automation-security"],
  services: ["ai-automation"],
  tools: ["roi-roas-calculator"],
};
