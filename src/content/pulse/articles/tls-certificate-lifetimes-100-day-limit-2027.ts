import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "tls-certificate-lifetimes-100-day-limit-2027",
  headline: "TLS Certificates Drop to a 100-Day Maximum on 15 March 2027: What Website Owners Need to Change",
  subtitle:
    "The second step of the CA/Browser Forum's schedule halves certificate lifetimes again in three months. Let's Encrypt and DigiCert are moving early, and manual renewal is running out of road.",
  metaTitle: "TLS Certificates Fall to 100 Days in March 2027",
  metaDescription:
    "Publicly trusted TLS certificates are capped at 100 days from 15 March 2027, on the way to 47 days in 2029. What changes, who is affected and what to automate now.",
  category: "technology-software",
  tags: ["cybersecurity", "browsers", "web-platform"],
  format: "briefing",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "verified",
    checkedOn: "2026-12-10",
    note: "The CA/Browser Forum schedule is fixed in the Baseline Requirements. Individual certificate authorities can and do set their own limits earlier, so check your provider's current policy.",
  },
  takeaways: [
    "From 15 March 2027, no publicly trusted TLS certificate can be issued with a validity longer than 100 days, down from the 200-day cap in force since March 2026.",
    "Domain validation can be reused for only 100 days from the same date, so manual re-validation becomes a quarterly chore rather than an annual one.",
    "The schedule ends at 47-day certificates and 10-day domain validation reuse from 15 March 2029.",
    "Let's Encrypt's default certificates move from 90 to 64 days on 10 February 2027, and DigiCert plans a 99-day cap from 1 March 2027.",
    "Any certificate still renewed by hand, on a load balancer, CDN or appliance, is the most likely cause of an outage in 2027.",
  ],
  intro: [
    "In three months, the maximum lifetime of a publicly trusted TLS certificate halves again. Under the CA/Browser Forum's Baseline Requirements, certificates issued on or after 15 March 2027 may be valid for no more than 100 days. The limit has been 200 days since 15 March 2026, and it reaches 47 days on 15 March 2029.",
    "This is the middle step of a schedule set by Ballot SC-081, and it is the one most likely to expose renewal processes that still depend on a person remembering a date. If your website, checkout or customer portal runs over HTTPS, it applies to you.",
  ],
  body: [
    { type: "h2", text: "What the CA/Browser Forum decided, and when" },
    {
      type: "p",
      text: "The CA/Browser Forum is the industry body where certificate authorities and browser makers agree the rules for publicly trusted certificates. Its [ballot SC-081v3](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/) was voted on between 4 and 11 April 2025. Certificate issuers backed it by 25 votes to none, with five abstentions, and all four certificate consumers voting (Apple, Google, Microsoft and Mozilla) voted in favour.",
    },
    {
      type: "p",
      text: "The resulting dates now sit in the [Baseline Requirements](https://raw.githubusercontent.com/cabforum/servercert/main/docs/BR.md), whose current version, 2.3.2, is dated 3 December 2026. The limits apply by issuance date: a certificate issued before a deadline keeps its original expiry.",
    },
    {
      type: "table",
      caption: "Baseline Requirements schedule for TLS subscriber certificates",
      head: ["Issued on or after", "Maximum certificate validity", "Domain/IP validation reuse"],
      rows: [
        ["Before 15 March 2026", "398 days", "398 days"],
        ["15 March 2026", "200 days", "200 days"],
        ["15 March 2027", "100 days", "100 days"],
        ["15 March 2029", "47 days", "10 days"],
      ],
    },
    {
      type: "p",
      text: "The second column is the one most people notice. The third matters as much: it is how long a certificate authority may rely on an earlier check that you control the domain. From March 2027, that proof has to be refreshed at least every 100 days, and from March 2029 every 10 days, which in practice only automation can deliver. Separately, reuse of organisation identity checks was cut from 825 to 398 days in March 2026.",
    },

    { type: "h2", text: "How certificate authorities are implementing it" },
    {
      type: "p",
      text: "Certificate authorities are not waiting for the deadline, and several are setting caps a day or more below the Forum maximum. Check your own provider rather than assuming the Forum dates apply unchanged.",
    },
    {
      type: "h3",
      text: "DigiCert",
    },
    {
      type: "p",
      text: "DigiCert's [validity FAQ](https://www.digicert.com/faq/tls-ssl-certificate-validity) says it cut its maximum to 199 days on 24 February 2026 and will move to 99 days from 1 March 2027, two weeks before the Forum deadline. It lists a 46-day maximum and a nine-day validation reuse period for early 2029, with the exact date still to be announced.",
    },
    {
      type: "h3",
      text: "Let's Encrypt",
    },
    {
      type: "p",
      text: "Let's Encrypt already issues 90-day certificates, so March 2027 does not affect it directly, but it has its own schedule. In a [December 2025 announcement](https://letsencrypt.org/2025/12/02/from-90-to-45) it said its opt-in `tlsserver` profile would issue 45-day certificates from 13 May 2026. Its default `classic` profile moves to 64 days, with a 10-day authorisation reuse period, on 10 February 2027, and to 45 days with a seven-hour reuse period on 16 February 2028.",
    },
    {
      type: "p",
      text: "Its [profiles documentation](https://letsencrypt.org/docs/profiles/), last updated on 4 October 2026, still lists `classic` at 90 days and `tlsserver` at 45 days. Let's Encrypt also said in December 2025 that it expected a new validation method, DNS-PERSIST-01, to arrive in 2026, letting a single DNS record prove control across renewals. We could not confirm from Let's Encrypt's own pages whether it is generally available as of December 2026.",
    },

    { type: "h2", text: "Who is affected most" },
    {
      type: "p",
      text: "Sites that already renew automatically through an ACME client, a managed host or a CDN should see little change. The risk sits with everything else.",
    },
    {
      type: "ul",
      items: [
        "**Paid OV and EV certificates installed by hand**, often bought annually and uploaded through a control panel. At 100 days, that becomes at least four installs a year per certificate; at 47 days, around eight.",
        "**Certificates on load balancers, firewalls, mail servers and appliances**, which are frequently outside the web team's automation and forgotten until they expire.",
        "**Agency-managed client sites**, where renewal ownership is unclear between the agency, the host and the client.",
        "**Fixed renewal timers.** Let's Encrypt warns that a fixed 60-day renewal interval will not work with 45-day certificates.",
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Why expiry hurts more than it used to",
      text: "When a certificate lapses, browsers show a full-page warning instead of your site. Shop checkouts, booking forms and login pages simply stop converting until someone notices and fixes it, and shorter lifetimes mean more chances for that to happen.",
    },

    { type: "h2", text: "What to do before March 2027" },
    {
      type: "steps",
      title: "A three-month certificate readiness plan",
      items: [
        { title: "Inventory every certificate", text: "List each domain, where its certificate is installed (host, CDN, load balancer, appliance), who issued it and how it is renewed." },
        { title: "Automate renewal", text: "Use ACME through your host, CDN or a client such as Certbot. Where your client supports ACME Renewal Information (ARI), enable it so the certificate authority can steer renewal timing." },
        { title: "Automate validation", text: "For paid certificates, ask your provider how domain validation will be refreshed every 100 days without manual email approvals." },
        { title: "Monitor expiry independently", text: "Alert on certificates that come within a set number of days of expiry, so a failed renewal is caught before customers see it." },
        { title: "Assign an owner", text: "Write down who is responsible for each certificate, particularly where an agency, host and client share the stack." },
      ],
    },
    {
      type: "p",
      text: "This sits naturally inside a broader security baseline. Our guide to [website security and performance](/blog/website-security-and-performance) covers HTTPS, HSTS and security headers in more depth, and our [website development team](/services/website-development) can audit renewal automation as part of a hosting review.",
    },

    { type: "h2", text: "What is still uncertain" },
    {
      type: "p",
      text: "The Forum dates are settled, but provider dates are not identical and may shift. DigiCert has not fixed its 2029 date, and the availability of DNS-based persistent validation will decide how painful 10-day validation reuse is for organisations that cannot easily update DNS. For other platform and security changes we are tracking, see the [Technology & Software desk](/digital-pulse/category/technology-software).",
    },
  ],
  faqs: [
    {
      question: "Will my current certificate stop working on 15 March 2027?",
      answer: "No. The limits apply by issuance date, so a certificate issued before 15 March 2027 keeps its expiry date. Its replacement will be capped at 100 days.",
    },
    {
      question: "Does this affect free Let's Encrypt certificates?",
      answer: "Not the March 2027 cap, because Let's Encrypt certificates are already 90 days. Its own default lifetime falls to 64 days on 10 February 2027 and to 45 days on 16 February 2028, so automated renewal schedules should be checked.",
    },
    {
      question: "Are there exceptions for internal or private certificates?",
      answer: "The Baseline Requirements govern publicly trusted TLS certificates. Certificates from a private certificate authority that only your own devices trust are outside this schedule, though many organisations choose to follow it anyway.",
    },
  ],
  sources: [
    {
      title: "Ballot SC081v3: Introduce Schedule of Reducing Validity and Data Reuse Periods",
      publisher: "CA/Browser Forum",
      url: "https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/",
      date: "2025-04-11",
      kind: "primary",
    },
    {
      title: "Baseline Requirements for the Issuance and Management of Publicly-Trusted TLS Server Certificates, v2.3.2",
      publisher: "CA/Browser Forum",
      url: "https://raw.githubusercontent.com/cabforum/servercert/main/docs/BR.md",
      date: "2026-12-03",
      kind: "primary",
    },
    {
      title: "Decreasing Certificate Lifetimes to 45 Days",
      publisher: "Let's Encrypt",
      url: "https://letsencrypt.org/2025/12/02/from-90-to-45",
      date: "2025-12-02",
      kind: "primary",
    },
    {
      title: "Profiles",
      publisher: "Let's Encrypt",
      url: "https://letsencrypt.org/docs/profiles/",
      date: "2026-10-04",
      kind: "primary",
    },
    {
      title: "TLS/SSL certificate validity FAQ",
      publisher: "DigiCert",
      url: "https://www.digicert.com/faq/tls-ssl-certificate-validity",
      kind: "primary",
    },
  ],
  relatedPulse: ["prompt-injection-agentic-browsers-explained"],
  relatedBlog: ["website-security-and-performance", "technical-seo-audit-framework"],
  services: ["website-development"],
  tools: [],
};
