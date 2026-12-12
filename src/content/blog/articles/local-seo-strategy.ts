import type { Article } from "../types";

export const article: Article = {
  slug: "local-seo-strategy",
  title: "Local SEO Strategy for Businesses",
  metaTitle: "Local SEO Strategy: Rank in Google Maps and Local Search",
  metaDescription:
    "A local SEO strategy built on Google's own guidance: Business Profile rules, consistent details, reviews, location pages, local links and measurement.",
  excerpt:
    "How Google chooses local results, and a practical plan for Business Profile, reviews, location pages and local links that stays within Google's rules.",
  category: "SEO",
  primaryKeyword: "local seo strategy",
  relatedKeywords: [
    "how to rank in the google map pack",
    "google business profile optimisation tips",
    "local seo for service area businesses",
    "how to get more google reviews legitimately",
    "do location pages help local seo",
    "why is my business not showing on google maps",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Google says local results are based mainly on relevance, distance and prominence; you can influence relevance and prominence, but not where the searcher is standing.",
    "A Business Profile that follows Google's guidelines — real name, real address or hidden address for service-area businesses, local phone number — is the foundation.",
    "Reviews feed prominence, but paid, incentivised or selectively requested reviews breach Google's Maps content policy.",
    "Location pages work when each one carries genuinely local substance; near-identical city pages are what Google's spam policies call doorway abuse.",
  ],
  intro: [
    "For a plumber, dentist, solicitor or restaurant, the most valuable search result is often not a blue link at all. It is the map with three businesses beneath it, a phone button and a set of star ratings. Winning a place there depends on a different mix of signals from ordinary organic results, and on rules that many businesses break without realising.",
    "This guide sets out how Google itself says local ranking works, then builds a strategy around the parts you can control: your Business Profile, the consistency of your details, reviews, location pages, local links and measurement.",
  ],
  body: [
    { type: "h2", text: "How Google decides which local businesses to show" },
    {
      type: "p",
      text: "Google's Business Profile help centre names three factors. **Relevance** is how well a profile matches what someone searched for. **Distance** is how far the business is from the customer searching; if they do not share their location, Google uses what it knows about it. **Prominence** is how well known the business is, which Google says draws on information such as how many websites link to the business and how many reviews it has. (The same page also calls this third factor “popularity”.)",
    },
    {
      type: "answer",
      question: "How do I get my business into the Google map pack?",
      text: "Create and verify a Google Business Profile, choose accurate categories, fill in every relevant field with correct information, and keep hours current. Then build prominence by earning genuine reviews and replying to them, and by being linked from relevant local websites. Google states there is no way to request or pay for a better local ranking.",
    },
    {
      type: "flow",
      title: "What you can and cannot influence",
      items: ["Relevance: categories, services, website content", "Prominence: reviews, links, mentions", "Distance: fixed by the searcher's location"],
    },
    {
      type: "p",
      text: "Because distance is outside your control, a business will not appear for every search across a whole city. The goal is to be the strongest candidate within the radius where you are realistically competitive, and to be clearly relevant for every service you offer there.",
    },

    { type: "h2", text: "Build a Business Profile that follows the rules" },
    {
      type: "p",
      text: "Google says businesses with complete and accurate information are more likely to show in local results, and that verification signals you are authorised to represent the business. Completeness is only useful if it stays inside Google's guidelines for representing your business, which are stricter than many owners expect.",
    },
    {
      type: "ul",
      items: [
        "**Name** — use your real-world name as it appears on signage and stationery. Taglines, service descriptions, locations and phone numbers in the name field are not permitted.",
        "**Address** — use the precise address of a location you actually operate from. P.O. boxes and remote mailboxes are not acceptable, and a rented virtual office is not eligible.",
        "**One profile per location** — Google's guidelines say not to create more than one page for each location.",
        "**Phone** — Google asks for a local number under the business's direct control rather than a central call-centre line where possible.",
        "**Categories, services and hours** — choose the most specific primary category, list services in customers' language and add special hours for holidays.",
      ],
    },
    { type: "h3", text: "Service-area businesses" },
    {
      type: "p",
      text: "If you visit customers rather than receive them — electricians, cleaners, mobile mechanics — Google's guidelines say you should hide your business address and set a service area instead. That area should not generally extend beyond about two hours' driving time from where the business is based. A staffed office can be listed; an unstaffed virtual office cannot.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Keyword-stuffed names are a common trap",
      text: "Renaming “Smith & Co” to “Smith & Co Emergency Plumber Manchester” may look like a shortcut, but the guidelines prohibit unnecessary information in the name, and it puts the profile at risk. Put services in the services and categories fields instead.",
    },

    { type: "h2", text: "Keep your business details consistent everywhere" },
    {
      type: "p",
      text: "Your name, address and phone number — often shortened to NAP — appear on your website, your profile, directories, social accounts and supplier listings. When they disagree, customers call dead numbers or visit an old address, and anyone trying to confirm which business is which has conflicting evidence to weigh.",
    },
    {
      type: "steps",
      title: "A one-afternoon consistency check",
      items: [
        { title: "Set the canonical version", text: "Decide the exact format of the name, address and phone number, and record it in a shared document." },
        { title: "Fix your own channels first", text: "Update the website footer, contact page, Business Profile and social profiles to match it exactly." },
        { title: "Search for old details", text: "Search your previous phone number and old address in quotes to find listings that still show them." },
        { title: "Correct or claim the important ones", text: "Prioritise industry directories, chambers of commerce and platforms your customers actually use." },
      ],
    },
    {
      type: "p",
      text: "On the website, mark up each location with `LocalBusiness` structured data. Google's documentation describes it as a way to tell Google about opening hours, departments and other details, with `name` and `address` required. Our [schema generator](/tools/schema-generator) produces valid JSON-LD, and the [structured data guide](/blog/structured-data-guide) explains how markup is used.",
    },

    { type: "h2", text: "Reviews: earn them, answer them, never manufacture them" },
    {
      type: "p",
      text: "Google says more reviews and positive ratings can help a business's local ranking, and that replying to reviews shows customers you value their feedback. Reviews also do a second job: they are often the deciding factor when a searcher compares three businesses side by side.",
    },
    {
      type: "p",
      text: "The rules on how you obtain them are explicit. Google's Maps content policy prohibits reviews that have been paid for directly or in kind, content posted because of a business's incentive, reviews based on a conflict of interest, and businesses that discourage negative reviews or selectively solicit positive ones. Asking only your happiest customers — often called review gating — is therefore off-limits.",
    },
    {
      type: "compare",
      title: "Review requests: compliant vs non-compliant",
      left: {
        label: "Compliant",
        items: [
          "Asking every customer after the job is complete",
          "A short link in the invoice or follow-up email",
          "Replying to every review, including critical ones",
          "Using feedback to fix recurring complaints",
        ],
      },
      right: {
        label: "Not permitted",
        items: [
          "Discounts or prize draws in exchange for reviews",
          "Sending the review link only to satisfied customers",
          "Staff or relatives reviewing the business",
          "Offering a refund if a negative review is removed",
        ],
      },
    },

    { type: "h2", text: "Location pages that are not doorways" },
    {
      type: "p",
      text: "Your website supplies much of the relevance signal for local searches, and location pages are the usual vehicle. They are also where businesses most often stray into spam. Google's spam policies list “multiple domain names or pages targeted at specific regions or cities that funnel users to one page” as doorway abuse, and blocks of text listing cities a page is trying to rank for as keyword stuffing.",
    },
    {
      type: "p",
      text: "Consider a plumbing company with three service areas: a city centre, a commuter town and a rural district. A defensible structure gives each a page only if there is something specific to say — the team or van based there, typical jobs in that housing stock, local water-hardness issues, response times, reviews from customers in that area and photographs of real work nearby. If the honest content for a fourth area would be identical to the first three, it does not need its own page; list it in a service-area section instead.",
    },
    {
      type: "p",
      text: "Link each location page from the main service pages and the contact page, and link back to the relevant service pages from each location. The page-level details — titles, headings, copy and trust signals — follow our [on-page SEO best practices](/blog/on-page-seo-best-practices).",
    },

    { type: "h2", text: "Local links and mentions" },
    {
      type: "p",
      text: "Since Google names links from other websites as one of the inputs to prominence, local link-building is worth deliberate effort. The most durable local links come from real relationships rather than outreach templates.",
    },
    {
      type: "ul",
      items: [
        "Membership pages of trade bodies, chambers of commerce and business improvement districts.",
        "Suppliers and manufacturers that list approved installers or stockists.",
        "Local sponsorships, events and charities you genuinely support.",
        "Local news coverage of something newsworthy: an expansion, a community project, useful local data.",
        "Partner businesses that serve the same customers, such as an estate agent and a conveyancing firm.",
      ],
    },
    {
      type: "p",
      text: "Avoid paying for links or swapping goods for them; Google's spam policies class both as link spam.",
    },

    { type: "h2", text: "Measure local performance properly" },
    {
      type: "p",
      text: "Business Profile performance data shows how people interacted with your listing, while Search Console shows organic clicks to your website. Neither tells you which enquiries became customers. Add UTM parameters to the website link in your profile — the [UTM builder](/tools/utm-builder) makes this quick — so visits from the listing appear as a distinct source in analytics instead of blending into organic search.",
    },
    {
      type: "p",
      text: "Remember that local results vary by the searcher's position. A ranking check from your office says little about what a customer five miles away sees. Judge progress by trends in calls, direction requests, form submissions and booked jobs. For building a fuller reporting setup, see [SEO performance measurement and reporting](/blog/seo-reporting-and-measurement).",
    },
  ],
  faqs: [
    {
      question: "Can I rank in Google Maps without a physical shop?",
      answer:
        "Yes, as a service-area business. Google's guidelines let businesses that travel to customers hide their address and define a service area. You still need a genuine base of operations; virtual offices and P.O. boxes are not eligible.",
    },
    {
      question: "Can I pay Google to rank higher in local results?",
      answer:
        "No. Google states that there is no way to request or pay for a better local ranking. Advertising can buy visibility in ad placements, but the unpaid local results are earned through relevance, distance and prominence.",
    },
    {
      question: "Should I create a page for every town I serve?",
      answer:
        "Only where you have genuinely distinct, useful content for that area. Google's spam policies treat near-identical city pages that funnel visitors to one destination as doorway abuse. Fewer, substantial location pages are safer and usually more persuasive to customers.",
    },
    {
      question: "Why is my business not showing on Google Maps?",
      answer:
        "Common causes are an unverified or suspended profile, a category that does not match the search, inaccurate details, or simply distance — the searcher may be too far away. Google notes that inaccurate information can stop a profile showing for relevant searches in your area.",
    },
  ],
  conclusion: [
    "Local SEO rewards businesses that are what they say they are. A compliant, complete Business Profile, consistent details, a steady flow of honest reviews, location pages with real substance and links earned through real relationships cover the factors Google itself describes. None of it is quick, but each piece keeps working once it is in place.",
    "If you want help putting this into practice across one location or many, our [local SEO service](/services/local-seo) handles profiles, reviews strategy and location pages, alongside our wider [SEO work](/services/seo).",
  ],
  sources: [
    { title: "Tips to improve your local ranking on Google", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/7091" },
    { title: "Guidelines for representing your business on Google", publisher: "Google Business Profile Help", url: "https://support.google.com/business/answer/3038177" },
    { title: "Prohibited & restricted content", publisher: "Maps User Generated Content Policy Help", url: "https://support.google.com/contributionpolicy/answer/7400114" },
    { title: "Spam policies for Google web search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
    { title: "Local business (LocalBusiness) structured data", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/local-business" },
    { title: "In-Depth Guide to How Google Search Works", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/how-search-works" },
  ],
  related: ["seo-strategy-for-businesses", "on-page-seo-best-practices", "structured-data-guide", "seo-reporting-and-measurement"],
  services: ["local-seo", "seo"],
  tools: ["schema-generator", "utm-builder"],
};
