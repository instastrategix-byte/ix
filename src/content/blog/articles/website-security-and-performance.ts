import type { Article } from "../types";

export const article: Article = {
  slug: "website-security-and-performance",
  title: "Website Security and Performance",
  metaTitle: "Website Security Basics That Also Speed Up Your Site",
  metaDescription:
    "Security fundamentals for business websites — HTTPS, HSTS, CSP, patching, MFA, backups, WAF and CDN — and where security and performance reinforce each other.",
  excerpt:
    "Most business websites are compromised through the basics: unpatched plugins, weak logins and missing headers. Here is a practical baseline, and why much of it makes your site faster too.",
  category: "Web Development",
  primaryKeyword: "website security best practices",
  relatedKeywords: [
    "how to secure a business website",
    "security headers csp hsts explained",
    "owasp top 10 2025 for small business",
    "does a cdn improve website security",
    "website backup strategy",
    "http/3 performance benefits",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Treat HTTPS as automated infrastructure: certificate lifetimes are shrinking, so manual renewal is becoming a liability.",
    "Security headers such as HSTS and Content-Security-Policy are cheap to add and block whole classes of attack; roll CSP out in report-only mode first.",
    "Third-party code is now a headline risk — the OWASP Top 10:2025 ranks software supply chain failures third — so keep an inventory and patch on a risk basis, not a calendar.",
    "MFA, least-privilege access and tested, separate backups protect you when prevention fails.",
    "A CDN and modern HTTP versions improve both resilience and speed, which is why security and performance belong in the same plan.",
  ],
  intro: [
    "Security on most business websites fails quietly. There is rarely a dramatic breach of a bespoke system; more often an outdated plugin, a shared admin password or a forgotten staging copy gives someone a foothold, and the first sign is a spam redirect, a blacklisting warning or a customer reporting a strange payment page.",
    "The good news is that a strong baseline is achievable without a dedicated security team, and much of it improves performance at the same time. This guide sets out that baseline in layers — transport, browser, application, access and recovery — with the checks to run at each. It deliberately stays at the fundamentals; for speed metrics in depth, see our [Core Web Vitals guide](/blog/core-web-vitals-guide).",
  ],
  body: [
    { type: "h2", text: "A layered model for business website security" },
    {
      type: "p",
      text: "No single control makes a website secure. The practical approach is defence in depth: several independent layers, so that when one fails another limits the damage. For a typical marketing or ecommerce site, five layers cover most of the risk.",
    },
    {
      type: "flow",
      title: "Five layers of website protection",
      items: ["Transport (HTTPS)", "Browser (headers)", "Application (code & updates)", "Access (MFA & roles)", "Recovery (backups & logs)"],
    },
    {
      type: "answer",
      question: "What are the most important security measures for a small business website?",
      text: "Start with automated HTTPS and an HSTS header, keep the CMS, plugins and dependencies patched, enforce multi-factor authentication on every admin and hosting account, give each person only the access they need, and keep regular backups stored separately from the site that you have actually tested restoring. A CDN with a web application firewall adds a strong outer layer.",
    },

    { type: "h2", text: "Layer 1: HTTPS that renews itself" },
    {
      type: "p",
      text: "HTTPS is the floor, not a feature. What has changed is the operational side. Let's Encrypt, the free, automated certificate authority run by the nonprofit ISRG, has announced that its certificates will shorten from 90 days to 45 days by February 2028, following CA/Browser Forum requirements that apply to all publicly trusted certificate authorities. Its own advice is to stop renewing manually, enable ACME Renewal Information where your client supports it, and set up alerts for renewals that fail.",
    },
    {
      type: "p",
      text: "Once HTTPS is reliable, add HTTP Strict Transport Security. MDN describes HSTS as telling browsers to reach a host only over HTTPS and to refuse click-through on certificate errors. Two details matter in practice. The header is ignored over plain HTTP, so the first visit still relies on a permanent redirect from HTTP to HTTPS. And the `preload` directive requires a `max-age` of at least one year plus `includeSubDomains`, so confirm every subdomain supports HTTPS before you opt in.",
    },
    {
      type: "callout",
      tone: "tip",
      title: "A sensible starting header",
      text: "`Strict-Transport-Security: max-age=63072000; includeSubDomains` sets a two-year policy covering subdomains. Add `preload` only once you are sure you will never need plain HTTP on any subdomain again.",
    },

    { type: "h2", text: "Layer 2: Security headers that instruct the browser" },
    {
      type: "p",
      text: "Response headers let you tell the browser what your pages are allowed to do. Content-Security-Policy is the most powerful. MDN explains that a CSP restricts which resources a page may load and execute, so even if an attacker injects a script, the browser can refuse to run it. The `frame-ancestors` directive also prevents other sites embedding your pages in an iframe, which defends against clickjacking.",
    },
    {
      type: "table",
      caption: "Core security headers for a business website",
      head: ["Header", "What it does", "Rollout note"],
      rows: [
        ["Strict-Transport-Security", "Forces HTTPS for future visits", "Start with a shorter max-age, then extend"],
        ["Content-Security-Policy", "Limits where scripts, styles and frames can come from", "Deploy as Report-Only first and review violations"],
        ["CSP frame-ancestors", "Controls who may embed your pages", "Use 'none' or 'self' unless you need embedding"],
        ["X-Content-Type-Options: nosniff", "Makes browsers trust the declared content type instead of guessing", "Check files are served with correct types first"],
        ["Referrer-Policy", "Limits how much of your URL is shared with other sites", "strict-origin-when-cross-origin is the browser default; set it explicitly"],
      ],
    },
    {
      type: "p",
      text: "Marketing sites are full of tags — analytics, chat widgets, pixels, embedded video — so a strict CSP applied overnight will break things. Use the `Content-Security-Policy-Report-Only` header first: MDN notes that it reports violations without blocking anything. Collect reports for a couple of weeks, tidy up the tag list, then enforce. Where you control the templates, MDN recommends nonce- or hash-based policies over long domain allowlists, which are often bypassable and hard to maintain.",
    },

    { type: "h2", text: "Layer 3: Updates, dependencies and the OWASP Top 10" },
    {
      type: "p",
      text: "The [OWASP Top 10:2025](https://owasp.org/Top10/2025/) is the most widely referenced list of web application risks. Its top three are Broken Access Control, Security Misconfiguration and Software Supply Chain Failures. That third category matters for almost every business site, because most of the code you run — CMS core, themes, plugins, npm packages — was written by someone else.",
    },
    {
      type: "p",
      text: "OWASP's prevention advice for supply chain risk translates into a short routine for any site owner:",
    },
    {
      type: "ul",
      items: [
        "**Keep an inventory** of every plugin, theme, package and third-party script, with an owner and a reason it exists. OWASP recommends a software bill of materials for larger builds.",
        "**Remove what you do not use.** Deactivated plugins and abandoned packages are still attack surface.",
        "**Patch on risk, not on a calendar.** OWASP advises timely, risk-based upgrades rather than monthly or quarterly batches; security releases for internet-facing components should not wait for the next sprint.",
        "**Install from official sources only**, and replace components that are no longer maintained.",
        "**Test updates on staging** before production, so patching never becomes the reason a site breaks.",
      ],
    },
    {
      type: "p",
      text: "Security Misconfiguration, second on the list, covers the slips that need no exploit at all: default credentials, verbose error pages, directory listing, publicly reachable staging sites and admin panels exposed to the whole internet. A quarterly review of hosting settings catches most of them.",
    },

    { type: "h2", text: "Layer 4: Access control and MFA" },
    {
      type: "p",
      text: "Broken Access Control tops the OWASP list, and on business sites the human side of access is often weaker than the code. CISA states plainly that strong passwords alone are no longer enough and that multi-factor authentication can block many common attacks. It also recommends phishing-resistant methods, rating hardware security keys as the strongest option and SMS or email codes as the weakest.",
    },
    {
      type: "steps",
      title: "An access-control routine",
      items: [
        { title: "Map every login", text: "CMS admin, hosting panel, domain registrar, DNS, CDN, analytics, payment provider. The registrar and DNS accounts are the keys to everything else." },
        { title: "Enforce MFA everywhere", text: "Prefer security keys or authenticator apps over SMS, starting with the registrar, hosting and CMS administrator accounts." },
        { title: "Apply least privilege", text: "Editors do not need administrator rights; agencies and freelancers get named accounts, never a shared login." },
        { title: "Review quarterly", text: "Remove leavers and finished contractors, and rotate any credentials that were ever shared by email or chat." },
      ],
    },

    { type: "h2", text: "Layer 5: Backups, logging and recovery" },
    {
      type: "p",
      text: "Assume prevention will eventually fail and plan the recovery. The UK National Cyber Security Centre's guidance is to keep at least one backup separate from the device or system it protects, and to check occasionally that you can actually restore from it. It also warns that synchronisation is not a backup, because a deletion or corruption simply syncs everywhere.",
    },
    {
      type: "p",
      text: "For websites, that means database and file backups stored outside the hosting account, retained long enough to pre-date an infection you might not notice for weeks, and a restore rehearsed at least twice a year. Pair this with logging of administrator logins and file changes; OWASP's Top 10:2025 lists Security Logging and Alerting Failures because breaches that nobody sees cannot be contained.",
    },

    { type: "h2", text: "Where security and performance work together" },
    {
      type: "p",
      text: "Security work is often framed as a tax on speed. In reality, several of the strongest measures make a site faster, which is why we plan them together during any [website development](/services/website-development) project.",
    },
    {
      type: "compare",
      title: "Shared wins",
      left: {
        label: "Security benefit",
        items: [
          "A CDN with a web application firewall filters malicious traffic before it reaches your server",
          "Fewer third-party scripts means fewer supply chain risks",
          "Keeping software current closes known vulnerabilities",
          "A modern edge network terminates HTTPS with current TLS settings",
        ],
      },
      right: {
        label: "Performance benefit",
        items: [
          "The same CDN caches pages close to visitors and absorbs traffic spikes",
          "Fewer scripts also means less JavaScript to download and run",
          "Newer runtimes and CMS versions are frequently faster",
          "HTTP/2 and HTTP/3 reduce latency and connection overhead",
        ],
      },
    },
    {
      type: "p",
      text: "On protocols specifically: MDN describes HTTP/2 as reducing latency through full request and response multiplexing and header compression, and HTTP/3 as running over QUIC on UDP, which further reduces latency and removes HTTP-level head-of-line blocking. Check whether your host or CDN supports them and turn them on; it is usually a configuration change rather than a rebuild. A tidy, secure site is also easier for search engines to crawl reliably — part of the reason security belongs in any [technical SEO audit](/blog/technical-seo-audit-framework).",
    },
  ],
  faqs: [
    {
      question: "Is a security plugin enough to protect a WordPress site?",
      answer:
        "No single plugin covers every layer. Security plugins can help with login protection and file monitoring, but you still need prompt updates, MFA on hosting and registrar accounts, separate backups and sensible server configuration. Treat any plugin as one layer among several.",
    },
    {
      question: "Will adding a Content-Security-Policy break my analytics?",
      answer:
        "It can if the policy does not allow the domains your tags use. That is why you start with the Report-Only header, review the violation reports and adjust the policy before enforcing it. Tag managers that inject further scripts need particular care.",
    },
    {
      question: "How often should a business website be backed up?",
      answer:
        "Match frequency to how often the site changes. A brochure site edited monthly may need weekly backups; an ecommerce store taking orders all day needs at least daily database backups. Whatever the schedule, keep copies off the hosting account and test a restore regularly.",
    },
    {
      question: "Does a CDN make my website secure?",
      answer:
        "A CDN with a web application firewall blocks a lot of automated attack traffic and absorbs traffic floods, but it cannot fix vulnerable plugins, weak passwords or insecure code behind it. It is a valuable outer layer, not a replacement for the others.",
    },
  ],
  conclusion: [
    "Website security for most businesses is a set of habits rather than a product: automated HTTPS, sensible headers, an up-to-date and minimal codebase, strong access control and backups you trust. Build those into how the site is run and much of the performance work takes care of itself.",
    "If you would like a review of your current setup or a site built with these layers from day one, our [web development team](/services/website-development) can help — [contact us](/contact) to arrange a security and performance health check.",
  ],
  sources: [
    { title: "OWASP Top 10:2025", publisher: "OWASP Foundation", url: "https://top10.owasp.org/2025", date: "2025" },
    { title: "A03:2025 Software Supply Chain Failures", publisher: "OWASP Foundation", url: "https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures/", date: "2025" },
    { title: "Strict-Transport-Security header", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security", date: "2026-09-11" },
    { title: "Content Security Policy (CSP)", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP", date: "2026-03-22" },
    { title: "X-Content-Type-Options header", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Content-Type-Options", date: "2026-03-17" },
    { title: "Referrer-Policy header", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy", date: "2026-09-04" },
    { title: "Decreasing Certificate Lifetimes to 45 Days", publisher: "Let's Encrypt", url: "https://letsencrypt.org/2025/12/02/from-90-to-45/", date: "2025-12-02" },
    { title: "About Let's Encrypt", publisher: "Let's Encrypt", url: "https://letsencrypt.org/about/" },
    { title: "Require Multifactor Authentication", publisher: "CISA", url: "https://www.cisa.gov/secure-our-world/require-multifactor-authentication" },
    { title: "Always back up your most important data", publisher: "National Cyber Security Centre", url: "https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/always-back-up-your-most-important-data" },
    { title: "HTTP/2", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Glossary/HTTP_2" },
    { title: "HTTP/3", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Glossary/HTTP_3" },
  ],
  related: ["core-web-vitals-guide", "technical-seo-audit-framework", "nextjs-website-development", "ecommerce-website-development"],
  services: ["website-development"],
  tools: ["robots-txt-validator"],
};
