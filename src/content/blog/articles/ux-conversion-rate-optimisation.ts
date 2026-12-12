import type { Article } from "../types";

export const article: Article = {
  slug: "ux-conversion-rate-optimisation",
  title: "Website UX and Conversion Rate Optimisation",
  metaTitle: "Conversion Rate Optimisation: A UX-Led CRO Process",
  metaDescription:
    "Run CRO as a repeatable process: research with analytics and usability tests, write strong hypotheses, prioritise with PIE or ICE, and size A/B tests properly.",
  excerpt:
    "Conversion rate optimisation is a research discipline, not a list of button-colour tweaks. Here is the full loop — from evidence to hypothesis to a statistically honest A/B test.",
  category: "Web Development",
  primaryKeyword: "conversion rate optimisation process",
  relatedKeywords: [
    "how to run an a/b test properly",
    "a/b test sample size calculation",
    "cro hypothesis framework",
    "pie vs ice prioritisation",
    "what is peeking in a/b testing",
    "ux research for conversion optimisation",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "CRO works as a loop — research, hypothesis, prioritisation, test, learn — and most failed programmes skip the research step.",
    "Quantitative data tells you where visitors drop off; qualitative methods such as usability tests and surveys tell you why.",
    "A good hypothesis names the evidence, the change, the expected effect and the metric, so even a losing test teaches you something.",
    "Fix your sample size before launching an A/B test and do not stop early because the dashboard shows significance; repeated peeking inflates false positives.",
  ],
  intro: [
    "Ask most teams how they do conversion rate optimisation and you will hear about tests: a new hero image, a shorter form, a green button instead of a blue one. Some of those tests win, most do not, and after a year nobody can say what the programme has actually learned about its customers.",
    "Conversion rate optimisation (CRO) is more useful when you treat it as applied UX research with a statistical checkpoint at the end. You find out where and why people struggle, turn that evidence into testable ideas, rank those ideas honestly, and only then run experiments sized to give a trustworthy answer. This guide walks through that process stage by stage.",
    "It assumes your site's fundamentals are already in place. If you are still deciding what a converting website needs in the first place, start with our guide to [what makes a high-converting business website](/blog/high-converting-business-website), then come back here to improve it systematically.",
  ],
  body: [
    { type: "h2", text: "What CRO actually is (and is not)" },
    {
      type: "answer",
      question: "What is conversion rate optimisation?",
      text: "Conversion rate optimisation is the structured practice of increasing the share of website visitors who complete a valuable action — a purchase, an enquiry, a sign-up. It combines user research to find friction, hypotheses that explain it, and controlled experiments such as A/B tests to confirm which changes genuinely improve results rather than appearing to by chance.",
    },
    {
      type: "p",
      text: "The word that matters there is *structured*. Copying a competitor's checkout or following a list of \"best practices\" is not CRO, because it skips the question of whether your visitors have the problem the change is meant to solve. A programme earns its keep through the quality of its evidence, not the volume of its tests.",
    },
    {
      type: "flow",
      title: "The CRO loop",
      items: ["Research", "Hypothesis", "Prioritise", "Test", "Analyse & learn"],
    },
    {
      type: "p",
      text: "Each pass around the loop should leave you with either a better page or a sharper understanding of your audience — ideally both. Before you start, confirm your baseline: calculate current conversion rates for each key journey with the [conversion rate calculator](/tools/conversion-rate-calculator) so you know what \"better\" will mean.",
    },

    { type: "h2", text: "Stage 1: Research — find where and why people struggle" },
    {
      type: "p",
      text: "Nielsen Norman Group draws a useful line between the two kinds of research. Quantitative methods answer \"how many\" and \"how much\" and give an indirect measure of usability; qualitative methods answer \"why\" by observing people and asking follow-up questions. CRO needs both: numbers to locate the leak, observation to diagnose it.",
    },
    {
      type: "table",
      caption: "CRO research methods and the question each answers",
      head: ["Method", "Best for", "Watch out for"],
      rows: [
        ["Analytics funnels and segments", "Locating the steps and devices where drop-off is unusually high", "Tracking gaps; averages hiding segment differences"],
        ["Heatmaps and scroll maps", "Seeing whether key content and calls to action are reached and noticed", "Over-reading colour; small samples on low-traffic pages"],
        ["Session recordings", "Spotting rage clicks, form errors and confused navigation", "Privacy — mask form fields and respect consent choices"],
        ["On-site and post-purchase surveys", "Hearing objections and missing information in customers' own words", "Leading questions; only hearing from the motivated"],
        ["Moderated usability tests", "Understanding why a task fails, with follow-up questions", "Recruiting people who do not match your real audience"],
      ],
    },
    {
      type: "p",
      text: "Usability testing does not have to be expensive. Jakob Nielsen's long-standing model suggests that around five users per round uncovers most usability problems, and that several small rounds beat one large study because each round checks whether the previous fixes worked. If your audience splits into clearly different groups, such as trade buyers and consumers, test a few people from each.",
    },
    {
      type: "callout",
      tone: "tip",
      title: "Look below the fold, but not too far",
      text: "Nielsen Norman Group's 2018 eyetracking research found that about 57% of viewing time was spent above the fold and about 74% within the first two screenfuls. If your scroll map shows the key proof point sitting on screen four, the fix may be ordering rather than wording.",
    },

    { type: "h2", text: "Stage 2: Turn evidence into testable hypotheses" },
    {
      type: "p",
      text: "A hypothesis is the bridge between an observation and an experiment. Vague ideas such as \"improve the pricing page\" cannot be tested; a specific causal claim can. We recommend a simple four-part template that forces you to show your working.",
    },
    {
      type: "steps",
      title: "A four-part hypothesis template",
      items: [
        { title: "Because we observed…", text: "Cite the evidence: a funnel drop, a survey theme, three of five usability participants missing the delivery information." },
        { title: "We believe that changing…", text: "Describe one change, or one coherent set of changes, to a specific page or step." },
        { title: "Will cause…", text: "State the behaviour you expect to shift and for which visitors — for example, fewer mobile visitors abandoning at the shipping step." },
        { title: "We will measure it by…", text: "Name the primary metric and the guardrail metrics, such as revenue per visitor or refund rate, that must not get worse." },
      ],
    },
    {
      type: "p",
      text: "Here is a hypothetical example of the template in use: *Because* post-purchase surveys repeatedly mention surprise at delivery charges, *we believe that* showing the delivery cost on product pages *will cause* fewer people to abandon at checkout, *measured by* checkout completion rate, with average order value as a guardrail. Even if that test loses, you learn something specific about how your customers weigh cost against convenience.",
    },

    { type: "h2", text: "Stage 3: Prioritise with PIE or ICE" },
    {
      type: "p",
      text: "Research usually produces more ideas than you can test, so you need a consistent way to rank them. Two lightweight scoring models are widely used. PIE, devised by Chris Goward at WiderFunnel, scores each idea from 1 to 10 for Potential, Importance and Ease and averages the three. ICE swaps Potential for Confidence and scores Impact, Confidence and Ease.",
    },
    {
      type: "compare",
      title: "PIE and ICE side by side",
      left: {
        label: "PIE",
        items: [
          "**Potential** — how much room for improvement the page or step has",
          "**Importance** — how much traffic and revenue flows through it",
          "**Ease** — technical and organisational effort to change it",
          "Good for ranking *pages* to work on",
        ],
      },
      right: {
        label: "ICE",
        items: [
          "**Impact** — the size of the effect if the idea works",
          "**Confidence** — how strong the supporting evidence is",
          "**Ease** — effort to build and launch",
          "Good for ranking individual *ideas* within a page",
        ],
      },
    },
    {
      type: "p",
      text: "Both models are subjective, which is fine as long as you are consistent. Two habits make them more reliable. Score Confidence (or Potential) from the strength of your research, not from enthusiasm, so an idea backed by usability sessions outranks a hunch. And factor in traffic: an idea on a page that cannot reach a usable sample size in a reasonable time should either be tested somewhere busier or shipped as a reasoned change without a test.",
    },

    { type: "h2", text: "Stage 4: A/B testing statistics without the jargon" },
    {
      type: "p",
      text: "An A/B test splits traffic randomly between the current version and a variant, then asks whether the difference in outcomes is larger than chance would explain. The answer is only trustworthy if the test is big enough, and \"big enough\" depends on three inputs that Optimizely's sample size calculator makes explicit: your baseline conversion rate, the minimum detectable effect (MDE) you care about, and the statistical significance level, which defaults to 95%.",
    },
    {
      type: "p",
      text: "The MDE is where most teams go wrong. Optimizely's own explanation is blunt: the smaller the MDE, the more sensitive the test must be and the larger the sample it needs. A page converting at 2% will need far more visitors to detect a 5% relative lift than a 30% one. Run the numbers before you build the variant; if the required sample would take three months to collect, choose a bolder change or a busier page.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Peeking ruins significance",
      text: "Evan Miller's widely cited analysis shows why stopping a test the moment it looks significant is dangerous. In his worst-case example — checking after every visitor at a nominal 5% significance level — the real false-positive rate climbs to 26.1%. Decide the sample size in advance and wait for it, or use a testing method designed for continuous monitoring.",
    },
    { type: "h3", text: "A pre-launch checklist for every test" },
    {
      type: "ol",
      items: [
        "Write the hypothesis and primary metric down before building anything.",
        "Calculate the required sample per variant and the expected run time at current traffic.",
        "Run for whole weeks so weekday and weekend behaviour are both represented.",
        "Check the traffic split is close to the intended ratio; a large imbalance usually signals a tracking or assignment bug.",
        "Make sure campaign links carry consistent tagging (our [UTM builder](/tools/utm-builder) helps) so paid traffic surges can be identified in analysis.",
      ],
    },

    { type: "h2", text: "Stage 5: Analyse, document and decide" },
    {
      type: "p",
      text: "When the test reaches its planned sample, read the result against the hypothesis rather than hunting for a segment that happened to win. If you want to look at segments, decide which ones in advance — device type is a common and reasonable choice — and treat anything else as a lead for the next round of research rather than a conclusion.",
    },
    {
      type: "ul",
      items: [
        "**Clear win** — ship it, then check the guardrail metrics over the following weeks to confirm the effect holds.",
        "**Clear loss** — record what it tells you about your audience; a losing variant often disproves an assumption the whole team held.",
        "**Inconclusive** — the change probably has a smaller effect than you could detect. Do not rerun it endlessly; move to the next idea.",
      ],
    },
    {
      type: "p",
      text: "Keep a simple experiment log: hypothesis, evidence, screenshots, dates, sample, result and decision. After a dozen tests, that log becomes the most valuable research asset you own, and it stops the same failed idea being proposed again by a new stakeholder. Tie the results back to revenue with the [ROI and ROAS calculator](/tools/roi-roas-calculator) when you report upwards.",
    },

    { type: "h2", text: "When not to A/B test" },
    {
      type: "p",
      text: "Testing is a tool, not a ritual. Broken forms, missing prices, confusing error messages and pages that fail on mobile should simply be fixed — there is nothing to learn from withholding the fix from half your visitors. Low-traffic sites face a different constraint: they may never reach a meaningful sample. For them, the research stages carry more of the weight, and changes are best shipped as considered improvements and monitored over time.",
    },
    {
      type: "p",
      text: "Single campaign pages are a special case. If your traffic arrives from ads to a dedicated page, many of the biggest gains come from message match and offer clarity, which we cover in our guide to [landing page design for lead generation](/blog/landing-page-design-lead-generation). Speed matters too; slow, unstable pages undermine every other improvement, as explained in our [Core Web Vitals guide](/blog/core-web-vitals-guide).",
    },
  ],
  faqs: [
    {
      question: "How much traffic do I need for A/B testing?",
      answer:
        "There is no single threshold; it depends on your baseline conversion rate and the smallest effect you want to detect. Use a sample size calculator before you start. If reaching the required sample would take more than a few weeks, test a bolder change, test on a busier page, or rely on research-led changes instead.",
    },
    {
      question: "Are heatmaps and session recordings GDPR-compliant?",
      answer:
        "They can be, but it depends on configuration and your legal basis. Mask form inputs and personal data, honour your consent banner's choices, set sensible retention periods and record the tool in your privacy notice. Take advice specific to your situation; this is general guidance, not legal advice.",
    },
    {
      question: "What is a good conversion rate?",
      answer:
        "Industry averages vary so widely by sector, traffic source and definition of a conversion that they make poor targets. Your own baseline, segmented by device and channel, is the benchmark that matters. Aim to improve it steadily and understand why it moves.",
    },
    {
      question: "How long should an A/B test run?",
      answer:
        "Until it reaches the sample size you calculated in advance, and for at least one full week so that day-of-week patterns are covered. Ending early because the result looks significant inflates the risk of acting on a false positive.",
    },
  ],
  conclusion: [
    "Effective conversion rate optimisation is less about clever variants and more about discipline: research before ideas, hypotheses before builds, and sample sizes before launches. Teams that keep that order accumulate genuine knowledge about their customers, and the wins follow from it.",
    "If you want help building a research-led testing programme or implementing the changes it uncovers, our [website development team](/services/website-development) designs and builds conversion-focused sites, and you can [get in touch](/contact) to talk through where your journey is leaking.",
  ],
  sources: [
    { title: "Quantitative vs. Qualitative Usability Testing", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/quant-vs-qual/", date: "2017-10-01" },
    { title: "Why You Only Need to Test with 5 Users", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/", date: "2000-03-18" },
    { title: "Scrolling and Attention", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/scrolling-and-attention/", date: "2018-04-15" },
    { title: "A/B Test Sample Size Calculator", publisher: "Optimizely", url: "https://www.optimizely.com/sample-size-calculator/" },
    { title: "How Not To Run an A/B Test", publisher: "Evan Miller", url: "https://www.evanmiller.org/how-not-to-run-an-ab-test.html" },
    { title: "PIE Framework", publisher: "Growth Method", url: "https://www.growthmethod.com/pie-framework/", date: "2026-08-31" },
  ],
  related: ["high-converting-business-website", "landing-page-design-lead-generation", "core-web-vitals-guide", "digital-marketing-metrics"],
  services: ["website-development"],
  tools: ["conversion-rate-calculator", "utm-builder", "roi-roas-calculator"],
};
