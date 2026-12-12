import type { Article } from "../types";

export const article: Article = {
  slug: "mobile-first-website-design",
  title: "Mobile-First Website Design",
  metaTitle: "Mobile-First Website Design: A Practical Process",
  metaDescription:
    "How to design a website mobile-first: prioritising content, touch targets, readable type, navigation, mobile forms, responsive images and real-device testing.",
  excerpt:
    "Mobile-first design is a prioritisation discipline, not a screen size. Here is a practical process for designing from the smallest screen up — without making the desktop experience worse.",
  category: "Web Development",
  primaryKeyword: "mobile-first website design",
  relatedKeywords: [
    "what is mobile-first design",
    "mobile-first vs responsive design",
    "minimum touch target size",
    "mobile navigation best practices",
    "how to design forms for mobile",
    "mobile-first indexing requirements",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Mobile-first means deciding what matters most on the smallest screen, then adding layout and detail as space allows.",
    "Google indexes the mobile version of your pages, so content, headings, metadata and structured data must be equivalent to desktop.",
    "Touch targets should be at least 24 by 24 CSS pixels to meet WCAG 2.2 AA, and 44 by 44 is a sensible goal for primary actions.",
    "Visible navigation beats hidden menus wherever space allows; mobile-first must not mean mobile-only on desktop.",
    "Emulators catch layout bugs; only real, mid-range phones on real networks reveal how the site actually feels.",
  ],
  intro: [
    "Most websites are still designed the wrong way round. A designer lays out a generous desktop page — three columns, a wide hero, a mega-menu — and someone later works out how to squash it onto a phone. Content gets hidden behind accordions, buttons shrink, and the mobile page becomes an afterthought for the visitors who often matter most.",
    "Mobile-first design reverses the order. You start with the narrowest screen and the tightest constraints, decide what the page must achieve there, and then progressively enhance it for larger screens. This guide sets out that process step by step, from content priorities to testing on real devices.",
  ],
  body: [
    { type: "h2", text: "Why design for the small screen first" },
    {
      type: "p",
      text: "The first reason is practical. Constraints force decisions. On a 360-pixel-wide screen there is room for one message, one primary action and very little decoration, so the team has to agree what the page is for. Those decisions then make the desktop version clearer too.",
    },
    {
      type: "p",
      text: "The second is search. Google announced in October 2023 that its move to mobile-first indexing was complete, meaning the mobile version of a page is the one Google crawls and indexes. Its best-practice guidance is specific: the mobile site should contain the same content as desktop, use the same clear headings, carry equivalent titles, meta descriptions and structured data, and not lazy-load primary content only on user interaction. Content you trim from mobile is, in effect, trimmed from Google's view of your page.",
    },
    {
      type: "answer",
      question: "What is the difference between mobile-first and responsive design?",
      text: "Responsive design describes the outcome: one site whose layout adapts to any screen width. Mobile-first describes the process: you design and code the small-screen layout as the baseline, then add styles for larger screens with min-width media queries. Most good responsive sites today are built mobile-first, but a responsive site can still be designed desktop-first and squeezed down.",
    },

    { type: "h2", text: "Step 1: Prioritise content before drawing layouts" },
    {
      type: "p",
      text: "Begin with a content list, not a wireframe. For each key page, write down every element the desktop version might include, then rank them by importance to the visitor's task. The ranked list becomes the order of your mobile page, top to bottom.",
    },
    {
      type: "steps",
      title: "A content-priority exercise for any page",
      items: [
        { title: "State the page's job", text: "One sentence: “This page helps a homeowner book a boiler service.”" },
        { title: "List every candidate element", text: "Headline, proof points, pricing, reviews, FAQs, form, map, team photos — everything." },
        { title: "Rank by visitor need", text: "What must someone see to decide? What answers their first objection? What can wait?" },
        { title: "Stack in that order", text: "This is the mobile layout. Larger breakpoints can place lower-ranked items side by side." },
        { title: "Cut, don't hide", text: "If an element is not worth showing on mobile, question whether it belongs on desktop at all." },
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Don't strip content to make mobile tidy",
      text: "Collapsing secondary detail into accordions is fine. Removing it from the mobile page entirely is risky, because mobile-first indexing means Google may never see it. Keep the content; change its presentation.",
    },

    { type: "h2", text: "Step 2: Design for thumbs and legible text" },
    { type: "h3", text: "Touch targets" },
    {
      type: "p",
      text: "Fingers are less precise than cursors. WCAG 2.2 success criterion 2.5.8 (Level AA) requires pointer targets to be at least 24 by 24 CSS pixels, or spaced so that a 24-pixel circle centred on each does not overlap its neighbours, with exceptions for links inside sentences. The W3C's own guidance points to the stricter 44 by 44 pixel criterion for important controls. A practical rule: primary buttons and navigation items at 44 pixels or more, nothing interactive under 24, and enough space between adjacent links that a thumb cannot hit two at once.",
    },
    { type: "h3", text: "Typography and the viewport" },
    {
      type: "ul",
      items: [
        "Include `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`; without it, phones render a desktop-width page and shrink it.",
        "Never disable zoom with `user-scalable=no` or `maximum-scale` — MDN notes this stops people with low vision reading the page.",
        "Set body text at a comfortable size and scale it up at wider breakpoints, rather than shrinking desktop text down.",
        "Constrain line length on larger screens; web.dev cites roughly 70 to 80 characters per line as a readable measure.",
        "Choose breakpoints where your content starts to look wrong, not at the widths of particular phone models.",
      ],
    },

    { type: "h2", text: "Step 3: Choose navigation patterns deliberately" },
    {
      type: "p",
      text: "The hamburger menu is the default mobile pattern, but it has a cost. In a Nielsen Norman Group study across six websites, hidden navigation was used less, made content less discoverable and made tasks feel harder than visible or partially visible navigation. Their recommendation for mobile: if you have four or fewer top-level links, show them; if you have more, show the most important and put the rest in a menu, supported by in-page links.",
    },
    {
      type: "compare",
      title: "Mobile navigation options",
      left: {
        label: "Works well",
        items: [
          "A visible row of three or four key links or tabs",
          "A “combo” pattern: top tasks visible, the rest in a menu",
          "A prominent call-to-action button in the header",
          "In-page links that lead to deeper content",
        ],
      },
      right: {
        label: "Use with care",
        items: [
          "Hamburger menus hiding every route, including the main action",
          "Mega-menus ported from desktop with tiny nested links",
          "Sticky headers that consume a large share of a short screen",
          "Icon-only controls with no text labels",
        ],
      },
    },
    {
      type: "p",
      text: "The same research carries a warning for the other direction: mobile-first is not mobile-only. Hiding desktop navigation behind a hamburger because that is how the phone layout works made desktop tasks noticeably slower. As screen space grows, bring navigation back into view. Your wider [site architecture and internal linking](/blog/website-architecture-internal-linking) should be the same on every device; only the presentation changes.",
    },

    { type: "h2", text: "Step 4: Make forms effortless on a phone" },
    {
      type: "p",
      text: "Forms are where mobile visitors most often give up, because typing on glass is slow. Every field you remove helps, but so do details that let the phone do the work.",
    },
    {
      type: "ol",
      items: [
        "Use the right input `type` — `email`, `tel`, `number` — so the phone shows a suitable keyboard and basic validation.",
        "Add `autocomplete` values such as `name`, `email` and `tel` so browsers and password managers can fill fields in one tap.",
        "Use a single column, with labels above fields rather than placeholder text that disappears as people type.",
        "Don't ask for email or phone twice; web.dev recommends confirming details by sending a code instead.",
        "Make the submit button full-width, specific (“Get my quote”) and reachable without scrolling past the keyboard.",
      ],
    },
    {
      type: "p",
      text: "Pop-ups deserve similar scrutiny. Google's guidance on intrusive interstitials advises against overlays that obscure the whole page and suggests small banners that take up only a fraction of the screen instead — a rule that serves visitors as much as search.",
    },

    { type: "h2", text: "Step 5: Serve images sized for the device" },
    {
      type: "p",
      text: "A 2,400-pixel hero image is wasted on a phone and slows the page's largest paint. Responsive image markup lets the browser choose the right file before it downloads anything.",
    },
    {
      type: "table",
      caption: "Which responsive image technique to use",
      head: ["Situation", "Technique"],
      rows: [
        ["Same image, different display widths", "`srcset` with width (`w`) descriptors plus a `sizes` attribute"],
        ["Same image at a fixed size on high-density screens", "`srcset` with density (`x`) descriptors"],
        ["Different crop for small screens (art direction)", "`<picture>` with `<source media>` elements and an `<img>` fallback"],
        ["Any image", "`width` and `height` attributes, and `max-width: 100%` in CSS"],
      ],
    },
    {
      type: "p",
      text: "Frameworks can automate much of this; the Next.js image component, for example, generates sized variants for you, as we discuss in [Next.js vs traditional website development](/blog/nextjs-website-development). For the full picture on loading speed, see our [Core Web Vitals guide](/blog/core-web-vitals-guide).",
    },

    { type: "h2", text: "Step 6: Test on real devices, not just emulators" },
    {
      type: "p",
      text: "Browser device emulation is excellent for checking layout at different widths, but it runs on a powerful computer with a fast connection and a precise mouse. It will not tell you that a button is awkward to reach one-handed, that a sticky banner covers the form on a small Android phone, or that a script-heavy page stutters on a mid-range handset.",
    },
    {
      type: "ul",
      items: [
        "Keep at least one mid-range Android phone and one iPhone for testing, including an older model.",
        "Test the main journeys — find a service, read a page, submit a form — one-handed, on mobile data.",
        "Check pages in landscape, with the browser's text size increased and with zoom at 200%.",
        "Review Search Console's Core Web Vitals report for mobile separately from desktop.",
      ],
    },
  ],
  faqs: [
    {
      question: "Is mobile-first design only about screen size?",
      answer:
        "No. It is also about context: touch input instead of a mouse, slower and less reliable connections, less powerful processors and short, interrupted sessions. Good mobile-first design accounts for all of these, not just the narrower layout.",
    },
    {
      question: "Do I need a separate mobile site?",
      answer:
        "Almost never. A single responsive site at one set of URLs is simpler to maintain and avoids the configuration Google requires for separate mobile URLs, such as matching each desktop page to an equivalent mobile page and setting canonical and alternate links correctly.",
    },
    {
      question: "What minimum font size should I use on mobile?",
      answer:
        "No accessibility standard mandates a single minimum size, so judge it on real phones: body text should be comfortable to read at arm's length without zooming. More important still is that users can enlarge text. Never disable zoom — MDN notes WCAG requires at least 2× scaling — and test with the device's text-size setting increased.",
    },
  ],
  conclusion: [
    "Mobile-first design is a discipline of priorities: decide what a page must do on the smallest screen, make it easy to do with a thumb on a slow connection, then use extra space on larger screens to add context rather than clutter. Keep content equivalent across devices for mobile-first indexing, and test on the phones your customers actually use.",
    "If your current site was designed desktop-first and it shows, our [website development team](/services/website-development) can rebuild key templates mobile-first, and our [local SEO specialists](/services/local-seo) can make sure on-the-go searchers find you in the first place.",
  ],
  sources: [
    { title: "Mobile site and mobile-first indexing best practices", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing" },
    { title: "Mobile-first indexing has landed - thanks for all your support", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2023/10/mobile-first-is-here", date: "2023-10-31" },
    { title: "Understanding Success Criterion 2.5.8: Target Size (Minimum)", publisher: "W3C Web Accessibility Initiative", url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html" },
    { title: "Viewport meta tag", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Viewport_meta_element", date: "2026-09-23" },
    { title: "Responsive web design basics", publisher: "web.dev", url: "https://web.dev/articles/responsive-web-design-basics" },
    { title: "Responsive images", publisher: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images", date: "2025-11-06" },
    { title: "Hamburger Menus and Hidden Navigation Hurt UX Metrics", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/hamburger-menus/", date: "2016-06-26" },
    { title: "Mobile First Is NOT Mobile Only", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/mobile-first-not-mobile-only/", date: "2016-07-24" },
    { title: "Website Forms Usability: Top 10 Recommendations", publisher: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/web-form-design/", date: "2016-05-01" },
    { title: "Sign-up form best practices", publisher: "web.dev", url: "https://web.dev/articles/sign-up-form-best-practices" },
    { title: "Avoid intrusive interstitials and dialogs", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials" },
  ],
  related: ["core-web-vitals-guide", "web-accessibility-guide", "high-converting-business-website", "local-seo-strategy"],
  services: ["website-development", "local-seo"],
  tools: ["conversion-rate-calculator", "seo-meta-preview"],
};
