export type LegalSection = { heading: string; body: string[] };
export type LegalDoc = {
  slug: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

/*
 * Paragraphs may contain links written as [label](https://…) or [label](/path);
 * LegalPage renders them as anchors. Keep every statement true to what the site
 * actually does; update the policies when a new tool or form is added.
 */

const UPDATED = "December 16, 2026";
const CONTACT =
  "Instastrategix, Plot No. 263, Zone-II, behind Rajhansh Hotel, near Sargam Cinema, Maharana Pratap Nagar, Bhopal, Madhya Pradesh 462016, India. Email: [instastrategix@gmail.com](mailto:instastrategix@gmail.com).";

export const legalDocs: Record<string, LegalDoc> = {
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    updated: UPDATED,
    intro:
      "This Privacy Policy explains what information Instastrategix collects when you use this website, how it is used, who it is shared with, and the choices you have, including how advertising on this site works.",
    sections: [
      {
        heading: "Who we are",
        body: [
          `This website is operated by ${CONTACT}`,
          "In this policy, \"we\", \"us\" and \"our\" mean Instastrategix.",
        ],
      },
      {
        heading: "Information you give us",
        body: [
          "Contact form and Talk to Sales booking: your name, email, phone number if you add it, company, the service or time you choose and your message.",
          "Partner application: the details you enter about you and your business.",
          "Digital Pulse newsletter: your email address.",
          "Chat assistant: the messages you type, the page you were on and any contact details you choose to leave so our team can reply.",
          "We only use these details to reply to you, provide the service you asked about and send the updates you signed up for.",
        ],
      },
      {
        heading: "Information collected automatically",
        body: [
          "Like most websites, our hosting provider records basic technical information when pages are requested, such as IP address, browser type, the page requested and the time of the request. This is used to keep the site secure and working.",
          "Your browser stores your cookie choice (local storage) and, while the tab is open, your chat conversation (session storage). These stay on your device.",
          "We use Google Tag Manager to load measurement and marketing tags, such as analytics, that help us understand how the site is used. Tags that use cookies follow the choice you make in our cookie banner.",
          "When ads are shown, Google and its partners may collect information through cookies and similar technologies, as described in the next section.",
        ],
      },
      {
        heading: "Advertising and Google AdSense",
        body: [
          "We use Google AdSense to show ads on this website. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.",
          "Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet.",
          "You may opt out of personalised advertising by visiting [Google Ads Settings](https://adssettings.google.com). You can also opt out of some third-party vendors' use of cookies for personalised advertising at [www.aboutads.info/choices](https://www.aboutads.info/choices) or, in Europe, [www.youronlinechoices.eu](https://www.youronlinechoices.eu).",
          "Learn more about [how Google uses information from sites that use its services](https://policies.google.com/technologies/partner-sites) and [Google's advertising policies](https://policies.google.com/technologies/ads).",
          "If you decline cookies in our banner, or until you accept them where consent is required (the EEA, UK and Switzerland), Google is asked to show only non-personalised ads. You can change your choice at any time with the Cookie settings link in the footer.",
        ],
      },
      {
        heading: "How we use information",
        body: [
          "To answer enquiries, arrange calls and provide the services you ask for.",
          "To send the newsletter or updates you signed up for. You can unsubscribe at any time by emailing us.",
          "To keep the website secure, fix problems and improve its content.",
          "To show ads that help support the free content and tools on this site.",
          "We do not sell your personal information.",
        ],
      },
      {
        heading: "Who we share information with",
        body: [
          "Service providers that run the website for us: our hosting provider (Vercel), our database provider (Neon), which stores contact form enquiries, and the tools we use to receive and store booking and chat submissions. They may only use the information to provide their service to us.",
          "Google, for advertising as described above.",
          "Authorities, where the law requires us to.",
          "Some of these providers may process information outside your country, including in the United States.",
        ],
      },
      {
        heading: "How long we keep information",
        body: [
          "We keep enquiry, booking, partner and chat details for as long as we need them to respond and to manage any work that follows, and then delete them. Newsletter addresses are kept until you unsubscribe. You can ask us to delete your details sooner.",
        ],
      },
      {
        heading: "Your choices and rights",
        body: [
          "You can ask to access, correct or delete the personal information we hold about you, or object to how we use it, by emailing [instastrategix@gmail.com](mailto:instastrategix@gmail.com). We will reply within a reasonable time.",
          "You can control cookies through our cookie banner, the Cookie settings link in the footer and your browser settings. See our [Cookie Policy](/cookies).",
        ],
      },
      {
        heading: "Children",
        body: [
          "This website is meant for businesses and is not directed at children under 13. We do not knowingly collect information from children. If you believe a child has sent us personal information, contact us and we will delete it.",
        ],
      },
      {
        heading: "Links to other websites",
        body: [
          "Our pages and ads link to other websites, including client sites in our case studies. We are not responsible for how those sites handle your information; please read their privacy policies.",
        ],
      },
      {
        heading: "Changes to this policy",
        body: [
          "We may update this policy when our website or services change. The date at the top shows when it was last updated.",
        ],
      },
      {
        heading: "Contact us",
        body: [CONTACT],
      },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of Service",
    updated: UPDATED,
    intro:
      "These Terms govern your use of the Instastrategix website, including its articles and free tools. By using the site, you agree to them. Paid work is covered by the separate agreement or proposal you sign with us.",
    sections: [
      {
        heading: "Using this website",
        body: [
          "You may use this website for lawful purposes only. Do not misuse it, interfere with how it works, try to gain unauthorised access to it, or use automated means to overload it.",
        ],
      },
      {
        heading: "Content and free tools",
        body: [
          "Our articles, guides, Digital Pulse updates and free tools are general information, not professional, legal or financial advice. We work to keep them accurate and up to date, but we cannot guarantee that they are complete, current or suitable for your situation.",
          "Results from the free tools depend on what you enter and are estimates. Check important decisions with a qualified adviser.",
        ],
      },
      {
        heading: "Intellectual property",
        body: [
          "Unless stated otherwise, the content, design and code of this website belong to Instastrategix. You may share links to our pages and quote short extracts with credit, but you may not copy or republish our content without permission.",
          "Client names, logos and websites shown in our case studies belong to their owners and appear with reference to work we did for them.",
        ],
      },
      {
        heading: "Advertising and third-party links",
        body: [
          "This website shows ads served by Google AdSense and links to other websites. Ads and linked sites are run by third parties; we do not endorse and are not responsible for their content, products or services. See our [Privacy Policy](/privacy) for how advertising cookies work.",
        ],
      },
      {
        heading: "Our services",
        body: [
          "Information about our services and pricing on this website is a general guide. The scope, price and terms of any work are set out in the proposal or agreement we agree with you. Marketing results depend on many factors outside our control, so we do not guarantee specific rankings, traffic, leads or revenue.",
        ],
      },
      {
        heading: "Limitation of liability",
        body: [
          "The website is provided \"as is\". To the fullest extent permitted by law, Instastrategix is not liable for any indirect or consequential loss arising from your use of the website, its content or its tools. Nothing in these Terms limits liability that cannot be limited by law.",
        ],
      },
      {
        heading: "Changes",
        body: [
          "We may update these Terms from time to time. The date at the top shows when they were last updated, and continued use of the website means you accept the current version.",
        ],
      },
      {
        heading: "Contact us",
        body: [CONTACT],
      },
    ],
  },
  cookies: {
    slug: "cookies",
    title: "Cookie Policy",
    updated: UPDATED,
    intro:
      "This Cookie Policy explains how this website uses cookies and similar technologies such as local storage, including the advertising cookies used by Google AdSense, and how you can control them.",
    sections: [
      {
        heading: "What cookies are",
        body: [
          "Cookies are small text files that a website saves on your device. Local storage and session storage are similar browser features that keep small pieces of information on your device.",
        ],
      },
      {
        heading: "Essential storage we use",
        body: [
          "Cookie choice (local storage, \"instastrategix.cookie-consent\"): remembers whether you accepted or declined cookies, so the banner does not appear on every page. Kept until you clear your browser data or change your choice.",
          "Chat assistant (session storage, \"ix-chat-session\" and \"ix-chat-log\"): keeps your chat conversation while the tab is open. Removed when you close the tab.",
          "These are needed for the site to work and do not track you across other websites.",
        ],
      },
      {
        heading: "Measurement tags (Google Tag Manager)",
        body: [
          "We use Google Tag Manager to load measurement and marketing tags, such as analytics. Tag Manager itself does not set cookies; tags it loads may, and they follow your cookie banner choice. If you decline, or until you accept where consent is required (the EEA, UK and Switzerland), those tags are told not to use analytics or advertising cookies.",
        ],
      },
      {
        heading: "Advertising cookies (Google AdSense)",
        body: [
          "We use Google AdSense to show ads. Google and its partners may set and read cookies, or use similar technologies, to show ads, limit how often you see an ad, measure ad performance and prevent fraud. With your consent, they may also personalise ads based on your visits to this and other websites.",
          "These cookies are set by Google, not by us. Learn more in [how Google uses cookies in advertising](https://policies.google.com/technologies/ads) and [how Google uses information from sites that use its services](https://policies.google.com/technologies/partner-sites).",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "Cookie banner: choose Accept to allow personalised ads, or Decline for non-personalised ads only. In the EEA, UK and Switzerland, ads are non-personalised until you accept.",
          "Change your mind at any time with the Cookie settings link in the footer of every page.",
          "Opt out of personalised Google ads at [Google Ads Settings](https://adssettings.google.com), and of other vendors at [www.aboutads.info/choices](https://www.aboutads.info/choices) or [www.youronlinechoices.eu](https://www.youronlinechoices.eu).",
          "Most browsers also let you block or delete cookies in their settings. Blocking all cookies may affect how some websites work.",
        ],
      },
      {
        heading: "Contact us",
        body: [`Questions about cookies? ${CONTACT}`],
      },
    ],
  },
  refund: {
    slug: "refund",
    title: "Refund Policy",
    updated: UPDATED,
    intro:
      "This Refund Policy explains how cancellations and refunds work for Instastrategix services. The proposal or agreement for your project sets out the exact terms, and it takes priority over this page.",
    sections: [
      {
        heading: "Service engagements",
        body: [
          "Monthly engagements can be cancelled with the notice set out in your agreement.",
          "Work already delivered, or in progress at the time of cancellation, is non-refundable.",
        ],
      },
      {
        heading: "How to request a refund",
        body: [
          "Email [instastrategix@gmail.com](mailto:instastrategix@gmail.com) with your name, company, the service concerned and the reason for your request. We review each request individually against your agreement and reply by email.",
        ],
      },
      {
        heading: "Free content and tools",
        body: [
          "Our articles, newsletter and free tools are provided at no charge, so no payment or refund applies to them.",
        ],
      },
      {
        heading: "Contact us",
        body: [CONTACT],
      },
    ],
  },
};
