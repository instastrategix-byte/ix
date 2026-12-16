import type { Article } from "../types";

export const article: Article = {
  slug: "website-not-generating-leads",
  title: "Why Your Website Is Not Generating Leads",
  metaTitle: "Why Your Website Is Not Generating Leads (and Fixes)",
  metaDescription:
    "Diagnose a website with few enquiries: is it traffic, conversion or tracking and follow-up? A symptom, cause and fix table plus a prioritised plan of action.",
  excerpt:
    "Few enquiries can mean too few visitors, the wrong visitors, a site that fails to persuade, or leads that are never recorded or answered. Here is how to tell which, and what to fix first.",
  category: "Web Development",
  primaryKeyword: "website not generating leads",
  relatedKeywords: [
    "why is my website not getting enquiries",
    "website gets traffic but no leads",
    "how to diagnose low website conversions",
    "contact form not getting submissions",
    "website lead generation problems",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  takeaways: [
    "Before changing anything, work out whether you have a traffic problem, a conversion problem or a tracking and follow-up problem, because each needs a different fix.",
    "Search Console shows whether the right people find you; GA4 shows what they do once they arrive, provided enquiries are recorded as key events.",
    "Most lead shortfalls trace back to a short list of causes: wrong visitors, an unclear offer, a hidden next step, slow or awkward mobile pages, poor forms, missing proof or slow replies.",
    "Fix measurement and follow-up first, then the enquiry path, then the pages, and only then spend more on traffic.",
  ],
  intro: [
    "A website that produces almost no enquiries is frustrating because the cause is rarely obvious. The owner sees a quiet inbox; the designer blames the copy; the marketer asks for more ad budget. Each may be partly right, but guessing usually leads to expensive work aimed at the wrong problem.",
    "This guide is a diagnosis, not a design manual. It shows you how to separate the three broad failure types using the free data you probably already have, then walks through the common symptoms, their likely causes and a sensible first fix for each. If you want the underlying principles of a site that converts, read [what makes a high-converting business website](/blog/high-converting-business-website); for single campaign pages, see [landing page design for lead generation](/blog/landing-page-design-lead-generation).",
  ],
  body: [
    { type: "h2", text: "Three different problems that look the same" },
    {
      type: "p",
      text: "From the outside, every lead shortfall looks identical: not enough people get in touch. Underneath, there are three distinct situations, and the remedy for one can be useless for another.",
    },
    {
      type: "compare",
      title: "Where the leak usually is",
      left: {
        label: "Before the visit",
        items: [
          "**Traffic problem:** too few people reach the site at all",
          "**Audience problem:** visitors arrive, but they are not potential buyers",
        ],
      },
      right: {
        label: "During or after the visit",
        items: [
          "**Conversion problem:** suitable visitors arrive but do not act",
          "**Tracking or follow-up problem:** people do enquire, but the enquiry is not recorded, reaches nobody or gets a slow reply",
        ],
      },
    },
    {
      type: "p",
      text: "The order matters. Buying more traffic for a site whose form silently fails simply wastes money faster, and rewriting pages will not help if nobody qualified ever lands on them.",
    },

    { type: "h2", text: "How to diagnose the problem with your own data" },
    {
      type: "p",
      text: "You need two free tools: Google Search Console for what happens in search before the click, and Google Analytics 4 for what happens on the site. Work through them in this sequence.",
    },
    {
      type: "flow",
      title: "Diagnosis sequence",
      items: ["Test the enquiry path yourself", "Confirm enquiries are tracked", "Check traffic volume and sources", "Check search queries and pages", "Compare conversion by page and device", "Check reply times"],
    },
    {
      type: "steps",
      title: "Running the checks",
      items: [
        {
          title: "Submit your own enquiry",
          text: "Fill in every form and click every phone and email link on a phone and a laptop. Confirm the message arrives, who receives it and how long it takes. A surprising number of quiet sites turn out to have a broken form or a notification going to an old mailbox.",
        },
        {
          title: "Confirm GA4 is counting leads",
          text: "Google's Analytics Help describes a key event as an event that measures an action particularly important to your business, and any event you collect can be marked as one. If form submissions, calls and booking clicks are not set up as key events, your reports cannot tell you which pages or channels produce enquiries.",
        },
        {
          title: "Look at volume and sources",
          text: "The GA4 Traffic acquisition report groups sessions by default channel, such as Organic Search, Direct, Paid Social and Email, and by source and medium. Low sessions across every channel point to a traffic problem; plenty of sessions with no key events point elsewhere.",
        },
        {
          title: "Check who search is sending",
          text: "The Search Console Performance report shows clicks, impressions, click-through rate and average position, broken down by query, page, country and device. Read the query list: are people searching for what you sell, in places you serve, or for unrelated topics and job vacancies?",
        },
        {
          title: "Compare pages and devices",
          text: "In GA4, compare key event rates for your main landing pages and for mobile versus desktop. A page with healthy traffic and almost no enquiries, or a mobile rate far below desktop, tells you exactly where to look first.",
        },
        {
          title: "Measure follow-up",
          text: "Pull the last few weeks of enquiries from your inbox or CRM and note how long each waited for a first reply, and how many never got one. This is the step most businesses skip.",
        },
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Do the arithmetic per page",
      text: "Divide key events by sessions for each landing page to see where the drop-off is concentrated. Our [conversion rate calculator](/tools/conversion-rate-calculator) handles the sums, and tagging campaign links with the [UTM builder](/tools/utm-builder) stops paid and email visits from being lumped together in reports.",
    },

    { type: "h2", text: "Symptoms, likely causes and first fixes" },
    {
      type: "p",
      text: "Once you know roughly where the leak is, match what you see to the table below. The first fix is deliberately small: the aim is to confirm the cause cheaply before committing to bigger work.",
    },
    {
      type: "table",
      caption: "Lead problems: symptom, likely cause and first fix",
      head: ["Symptom", "Likely cause", "First fix"],
      rows: [
        ["Sessions are low on every channel", "Not enough visibility or promotion", "Pick one channel that suits your buyers and invest there before touching the site"],
        ["Decent traffic, but queries and pages are off-topic", "Wrong visitors: content ranks for informational or unrelated searches", "Create or improve pages that target service and location searches buyers actually use"],
        ["Visitors land on service pages and leave quickly", "Unclear offer: the page does not say what you do, for whom and why you", "Rewrite the opening headline and first paragraph in the customer's words"],
        ["People browse several pages but never enquire", "No clear call to action, or contact details buried in the footer", "Add one obvious next step to every key page and the header"],
        ["Mobile enquiry rate far below desktop", "Slow pages, tiny tap targets or layout shifts on phones", "Test key templates on a phone and check Core Web Vitals field data"],
        ["Form page gets visits but few submissions", "Too many fields, confusing errors or a broken submit button", "Cut fields to the minimum and test submission on real devices"],
        ["Visitors read case studies and pricing, then leave", "Not enough proof or reassurance to commit", "Add specific, verifiable proof and answer the main objections on the page"],
        ["Interest but no urgency", "No reason to act now", "Offer a concrete, low-commitment next step such as a short call or an audit"],
        ["Enquiries arrive but few turn into conversations", "Slow or missing replies", "Set an owner and a reply-time target for every enquiry channel"],
        ["Clients say they enquired, but reports show nothing", "Broken or missing tracking", "Re-test key events after every site or form change"],
      ],
    },

    { type: "h2", text: "When the problem is the visitors" },
    {
      type: "p",
      text: "Wrong visitors are the most commonly missed cause, because the traffic graph looks healthy. A blog post that ranks for a broad how-to question can bring thousands of sessions from students, competitors and people in other countries, none of whom will ever buy. Meanwhile the service page that should catch buying searches sits on page three.",
    },
    {
      type: "ul",
      items: [
        "Filter the Search Console query list by your main service pages and check whether the terms include what you sell and where.",
        "Use the country and device breakdowns to spot traffic from regions you cannot serve.",
        "In GA4, check which channels bring sessions that reach service or contact pages, not just which bring the most sessions.",
        "If paid campaigns are involved, review search terms and audience settings before raising budgets.",
      ],
    },
    {
      type: "p",
      text: "The fix is usually to strengthen pages aimed at commercial searches and to connect informational articles to them with clear internal links, rather than chasing more top-of-funnel traffic.",
    },

    { type: "h2", text: "When the problem is the page" },
    {
      type: "p",
      text: "If suitable people arrive and still do not act, the page is not doing its job. Four causes account for most of these cases.",
    },
    { type: "h3", text: "An offer nobody can repeat back" },
    {
      type: "p",
      text: "Ask someone outside the business to look at a service page for a few seconds and then tell you what you sell and who it is for. If they hesitate, the page is leaning on slogans. Specific nouns, a named audience and one checkable differentiator do more than any redesign.",
    },
    { type: "h3", text: "A next step that is hard to find" },
    {
      type: "p",
      text: "Many sites hide the contact route in the footer or behind a menu icon on mobile. Every important page should end with a clear action, and the phone number should be tappable. Keep the visual weight on one primary action so visitors are not picking between five equal buttons.",
    },
    { type: "h3", text: "Slow or awkward pages on phones" },
    {
      type: "p",
      text: "web.dev's guidance sets good Core Web Vitals thresholds at a Largest Contentful Paint within 2.5 seconds, an Interaction to Next Paint of 200 milliseconds or less, and a Cumulative Layout Shift of 0.1 or less, measured at the 75th percentile of page loads for mobile and desktop separately. A page that misses these is harder to use, and the gap tends to show up as a lower mobile enquiry rate. Our [Core Web Vitals guide](/blog/core-web-vitals-guide) explains how to find the cause.",
    },
    { type: "h3", text: "Forms that ask too much or fail quietly" },
    {
      type: "quote",
      text: "Every time you cut a field or question from a form, you increase its conversion rate.",
      cite: "Kathryn Whitenton, Nielsen Norman Group, “Website Forms Usability: Top 10 Recommendations”",
    },
    {
      type: "p",
      text: "The same article recommends a single-column layout, labels placed close to their fields, clearly marked optional fields and highly visible, specific error messages that keep what the user has already typed. It also cites research in which forms following usability guidelines were submitted correctly at the first attempt 78% of the time, against 42% for forms that broke them. Ask for name, contact details and a short message; the rest can wait for the first call.",
    },
    {
      type: "answer",
      question: "Why does my website get visitors but no enquiries?",
      text: "First rule out tracking and broken forms by submitting a test enquiry. If that works, check whether the visitors are potential buyers using Search Console queries. If they are, the page is usually the cause: an unclear offer, a hidden next step, poor mobile performance, a demanding form or too little proof.",
    },

    { type: "h2", text: "When the problem happens after the click" },
    {
      type: "p",
      text: "Some sites generate enquiries perfectly well and still feel like they do not, because leads disappear after submission. Notifications go to a shared inbox nobody checks, land in spam, or reach one person who is on holiday. Phone calls from the website ring out after hours with no voicemail.",
    },
    {
      type: "p",
      text: "Speed of reply matters too. Research by Oldroyd, McElheran and Elkington, published in Harvard Business Review, found that most companies were not responding nearly fast enough to online queries from potential customers. A prospect who contacted three suppliers often talks to whichever replies first.",
    },
    {
      type: "ul",
      items: [
        "Send every form to a monitored channel and a named owner, with a backup.",
        "Send an automatic acknowledgement that says when the person will hear back, and keep to it.",
        "Log every enquiry in one place, even a simple spreadsheet, so none are lost between inboxes.",
        "Consider automated triage for volume; our guide to [AI lead qualification](/blog/ai-lead-qualification) covers how to route and prioritise enquiries.",
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Tracking breaks silently",
      text: "Form plugins, theme updates and consent banners can stop key events firing without any visible error. Re-test your tracked actions after every site change, and compare GA4 counts with the enquiries that actually reached your inbox each month.",
    },

    { type: "h2", text: "A prioritised fix plan" },
    {
      type: "p",
      text: "Work from the cheapest, most certain fixes towards the most expensive and uncertain. Each stage makes the next one measurable.",
    },
    {
      type: "ol",
      items: [
        "**This week: repair the pipe.** Test every form and contact link, fix notifications and set up key events for enquiries, calls and bookings.",
        "**Next: protect the leads you already get.** Assign owners, set a reply-time target and log every enquiry.",
        "**Then: fix the enquiry path.** Shorten forms, make the main action visible on every key page and check the journey on a phone.",
        "**Then: improve the pages with traffic and few enquiries.** Clarify the offer, add proof and answer objections, starting with the highest-traffic service pages.",
        "**Then: fix the audience.** Strengthen pages for buying searches and link informational content to them.",
        "**Last: add traffic.** Once the site converts and leads are followed up, more visitors become worth paying for.",
      ],
    },
    {
      type: "p",
      text: "When changes are in place and you have a stable baseline, structured testing becomes useful; our guide to [UX and conversion rate optimisation](/blog/ux-conversion-rate-optimisation) covers how to run experiments properly.",
    },
  ],
  faqs: [
    {
      question: "How long should I wait before judging whether a fix worked?",
      answer:
        "Long enough to collect a meaningful number of visits and enquiries for the page in question, which on a low-traffic site can mean several weeks. Compare like with like, such as the same weekdays and traffic sources, and change one major thing at a time where you can.",
    },
    {
      question: "Is it better to rebuild the website or fix the existing one?",
      answer:
        "Diagnose first. Broken tracking, slow replies, long forms and unclear headlines can all be fixed on an existing site. A rebuild is justified when the platform itself prevents those fixes, for example when pages cannot be made fast on mobile or forms cannot be edited.",
    },
    {
      question: "Can I diagnose this without Google Analytics?",
      answer:
        "Partly. Search Console still shows what searches bring people to you, and a manual test of your forms plus a review of reply times needs no analytics at all. Without some form of event tracking, though, you cannot see which pages or channels produce enquiries.",
    },
    {
      question: "Should I count phone calls and chat messages as leads?",
      answer:
        "Yes, if they come from the website. Track clicks on phone and email links and chat starts as key events, and ask new enquirers how they found you, so leads that never touch a form are not missed.",
    },
  ],
  conclusion: [
    "A website that is not generating leads is suffering from one of a few identifiable problems: too few or the wrong visitors, pages that fail to persuade, or enquiries that are never recorded or answered. Test the enquiry path yourself, make sure leads are tracked, read your Search Console and GA4 data, and fix the pipe before you pay for more traffic.",
    "If you would rather have specialists run this diagnosis and build the fixes, our [lead generation service](/services/lead-generation) covers tracking, follow-up and the pages in between, and you can [get in touch](/contact) to talk it through.",
  ],
  sources: [
    { title: "About key events", publisher: "Google Analytics Help", url: "https://support.google.com/analytics/answer/9267568" },
    { title: "Traffic acquisition report", publisher: "Google Analytics Help", url: "https://support.google.com/analytics/answer/12923437" },
    { title: "Performance report (Search results)", publisher: "Google Search Console Help", url: "https://support.google.com/webmasters/answer/7576553" },
    { title: "Web Vitals", publisher: "web.dev", url: "https://web.dev/articles/vitals", date: "2024-10-31" },
    { title: "Website Forms Usability: Top 10 Recommendations", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/web-form-design/", date: "2016-05-01" },
    { title: "The Short Life of Online Sales Leads", publisher: "Harvard Business Review", url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads", date: "2011-03" },
  ],
  related: ["high-converting-business-website", "landing-page-design-lead-generation", "ux-conversion-rate-optimisation", "core-web-vitals-guide", "ai-lead-qualification"],
  services: ["lead-generation", "website-development"],
  tools: ["conversion-rate-calculator", "utm-builder"],
};
