import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "tiktok-us-joint-venture-advertisers-what-changed",
  headline: "TikTok's US joint venture, eleven months on: what changed for advertisers and what is still unresolved",
  subtitle:
    "The ban threat ended when TikTok USDS Joint Venture was set up in January 2026. Advertising stayed with TikTok's global business, but the promised retraining of the US algorithm still has no public timetable.",
  metaTitle: "TikTok US Joint Venture: What It Means for Advertisers",
  metaDescription:
    "TikTok's US joint venture removed the ban risk, but ads stay with TikTok's global business and algorithm retraining has no public timeline. What brands should watch.",
  category: "marketing-advertising",
  tags: ["social-platforms", "paid-social", "privacy"],
  format: "analysis",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "TikTok's US newsroom could not be reached during our checks, so details of the January announcement come from the White House order and independent reporting. No retraining timetable had been published as of December 2026.",
  },
  takeaways: [
    "TikTok USDS Joint Venture LLC was established on 22 January 2026 under a framework set by a September 2025 US executive order, ending the immediate ban risk.",
    "Oracle, Silver Lake and MGX each hold 15%, with ByteDance keeping 19.9%; the venture runs US data protection, algorithm security and content moderation.",
    "According to TikTok's internal memo, advertising, e-commerce and marketing remain with TikTok's global US entities, so ad buying works as before.",
    "The executive order requires recommendation models using US data to be retrained, but no completion date had been made public as of December 2026.",
    "Advertisers should keep TikTok on the plan, but set performance baselines and avoid relying on any single social platform for growth.",
  ],
  intro: [
    "For most of 2024 and 2025, every TikTok media plan in the US came with a caveat: the app might be banned. That risk ended in January 2026, when a US-controlled joint venture took over TikTok's American data and security operations. Nearly a year later, the question for marketers is less whether TikTok survives and more what the new structure changes in practice.",
    "The short answer is that the commercial side, including ads, stayed where it was. The open questions sit on the content side, where the algorithm that decides reach is supposed to be retrained.",
  ],
  body: [
    { type: "h2", text: "How the deal came together" },
    {
      type: "p",
      text: "The legal route was set by [Executive Order 14352](https://www.whitehouse.gov/presidential-actions/2025/09/saving-tiktok-while-protecting-national-security/), signed on 25 September 2025. It said a proposed framework would see TikTok's US app operated by a newly established US-based joint venture, with foreign adversary ownership below 20%, and that the divestiture would count as \"qualified\" under the 2024 law once implementation agreements were executed. It also told the Attorney General not to enforce the law for 120 days, giving the parties until late January to finish.",
    },
    {
      type: "p",
      text: "On 18 December 2025 [CNBC reported an internal memo](https://www.cnbc.com/2025/12/18/tik-tok-us-sale-china.html) from TikTok chief executive Shou Zi Chew saying binding agreements had been signed with three managing investors, Oracle, Silver Lake and MGX, with closing set for 22 January. That day the venture was announced as established, as [TechCrunch reported](https://techcrunch.com/2026/01/23/heres-whats-you-should-know-about-the-us-tiktok-deal/).",
    },
    {
      type: "table",
      caption: "Who owns TikTok USDS Joint Venture, as reported",
      head: ["Holder", "Stake"],
      rows: [
        ["Oracle", "15%"],
        ["Silver Lake", "15%"],
        ["MGX", "15%"],
        ["Other investors, including affiliates of existing ByteDance investors", "About 35%"],
        ["ByteDance", "19.9%"],
      ],
    },
    { type: "h2", text: "Who now runs what" },
    {
      type: "p",
      text: "The memo split responsibilities in a way that matters for anyone buying media. The joint venture, governed by a seven-member majority-American board, handles US data protection, algorithm security, content moderation and software assurance, with Oracle acting as the trusted security partner that audits compliance and hosts sensitive US data in its US cloud.",
    },
    {
      type: "compare",
      title: "The split described in TikTok's December 2025 memo",
      left: {
        label: "TikTok USDS Joint Venture",
        items: ["US user data protection", "Recommendation algorithm security and retraining", "Content moderation", "Software assurance, audited by Oracle"],
      },
      right: {
        label: "TikTok global US entities",
        items: ["Advertising", "E-commerce", "Marketing", "Global product interoperability"],
      },
    },
    {
      type: "answer",
      question: "Do advertisers need to change how they buy TikTok ads?",
      text: "Based on the reported structure, no. Advertising stayed with TikTok's global US entities, so accounts, billing and ad tools were not moved into the joint venture.",
    },
    { type: "h2", text: "What happened after the switch" },
    {
      type: "p",
      text: "The handover was not smooth. A [February 2026 CNBC analysis](https://www.cnbc.com/2026/02/16/tiktok-us-joint-venture-user-data-no-mass-exodus-oracle-mgx-silver-lake-larry-ellison-trump.html) described late-January outages, which TikTok attributed to power problems, and user claims of content suppression that CNBC could not broadly verify. Sensor Tower data cited in that piece pointed to only a slight impact on overall usage rather than a structural shift.",
    },
    {
      type: "p",
      text: "The same report noted that updated US terms of service drew attention from lawyers. One adviser highlighted collection of precise location data from devices that allow it, data on interactions with AI tools in the app, and more explicit integration with ad networks. Marketers should expect those changes to shape how targeting and measurement work on the platform, though TikTok has not published performance effects.",
    },
    { type: "h2", text: "The unresolved question: algorithm retraining" },
    {
      type: "p",
      text: "The executive order requires all recommendation models that use US user data to be retrained and monitored by trusted security partners. In January the venture said it would retrain, test and update the recommendation algorithm on US data. On 29 May 2026, Senator Ed Markey wrote to TikTok USDS and Oracle asking how they were guarding against algorithmic manipulation, [Reuters reported](https://www.thestar.com.my/tech/tech-news/2026/05/30/democratic-senator-wants-tiktok-us-jv-oracle-to-answer-questions-on-platform-safeguards).",
    },
    {
      type: "p",
      text: "Why this matters for marketers: the recommendation system decides the organic reach of brand and creator videos, which underpins any brand's organic TikTok strategy and the creator partnerships built on it. Until the venture publishes more detail, nobody outside it can say whether a retrained model will distribute content differently, how large any change would be, or when it would arrive.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "No public retraining timetable",
      text: "We found no announcement, as of December 2026, from the joint venture or Oracle stating when retraining will be complete. Any retraining could change how content is distributed, which would affect organic reach and possibly ad delivery. That is a reasonable risk to plan for, not a reported outcome.",
    },
    { type: "h2", text: "What advertisers should do now" },
    {
      type: "steps",
      title: "Practical steps for 2027 planning",
      items: [
        { title: "Treat the ban risk as closed", text: "The legal threat that justified holding back TikTok budgets has gone; plan on merit and audience fit." },
        { title: "Record baselines", text: "Keep monthly records of reach, cost per result and return, so any shift after an algorithm change is visible. Our [ROI and ROAS calculator](/tools/roi-roas-calculator) helps keep comparisons consistent." },
        { title: "Tag traffic properly", text: "Use consistent UTM parameters so TikTok-driven sales show up in your own analytics, not only in TikTok's reporting." },
        { title: "Spread the risk", text: "Balance social spend with search and owned channels; [email marketing](/services/email-marketing) is one audience you control outright." },
        { title: "Review the new terms", text: "Check whether the updated data terms affect your consent notices or the sensitive categories you advertise in." },
      ],
    },
    {
      type: "p",
      text: "For a wider view of how TikTok fits alongside other networks, see our guide to [social media marketing for business](/blog/social-media-marketing-for-business). Related changes across ad platforms are tracked on the [marketing desk](/digital-pulse/category/marketing-advertising), including our briefing on [Google and Meta's automation push](/digital-pulse/google-ai-max-auto-upgrades-meta-advantage-plus-consolidation).",
    },
  ],
  faqs: [
    {
      question: "Is ByteDance still involved in TikTok US?",
      answer: "Yes, as a minority shareholder with 19.9%, just under the 20% ceiling set in the executive order. It also retains TikTok's global business, which reportedly includes US advertising and e-commerce.",
    },
    {
      question: "Does the deal affect TikTok advertising outside the US?",
      answer: "The joint venture's remit is US operations. Advertisers in the UK and elsewhere continue to deal with TikTok's global business, and none of the reporting we checked describes changes to non-US ad accounts.",
    },
  ],
  sources: [
    {
      title: "Saving TikTok While Protecting National Security (Executive Order 14352)",
      publisher: "The White House",
      url: "https://www.whitehouse.gov/presidential-actions/2025/09/saving-tiktok-while-protecting-national-security/",
      date: "2025-09-25",
      kind: "primary",
    },
    {
      title: "TikTok signs agreement to create new U.S. joint venture, memo says",
      publisher: "CNBC",
      url: "https://www.cnbc.com/2025/12/18/tik-tok-us-sale-china.html",
      date: "2025-12-18",
      kind: "secondary",
    },
    {
      title: "Here's what you should know about the US TikTok deal",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/2026/01/23/heres-whats-you-should-know-about-the-us-tiktok-deal/",
      date: "2026-01-23",
      kind: "secondary",
    },
    {
      title: "After a shaky start, TikTok's U.S. joint venture lands on its feet",
      publisher: "CNBC",
      url: "https://www.cnbc.com/2026/02/16/tiktok-us-joint-venture-user-data-no-mass-exodus-oracle-mgx-silver-lake-larry-ellison-trump.html",
      date: "2026-02-16",
      kind: "secondary",
    },
    {
      title: "Democratic senator wants TikTok US JV, Oracle to answer questions on platform safeguards",
      publisher: "Reuters via The Star",
      url: "https://www.thestar.com.my/tech/tech-news/2026/05/30/democratic-senator-wants-tiktok-us-jv-oracle-to-answer-questions-on-platform-safeguards",
      date: "2026-05-30",
      kind: "secondary",
    },
  ],
  relatedPulse: ["google-ai-max-auto-upgrades-meta-advantage-plus-consolidation", "chrome-cookies-stay-privacy-sandbox-retired"],
  relatedBlog: ["social-media-marketing-for-business", "digital-marketing-strategy"],
  services: ["email-marketing", "google-ads"],
  tools: ["roi-roas-calculator", "utm-builder"],
};
