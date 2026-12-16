/**
 * Google AdSense + Google Consent Mode v2.
 *
 * - ADSENSE_CLIENT: the publisher id from the AdSense account. Also in
 *   public/ads.txt (as pub-…) and the google-adsense-account meta tag.
 * - consentBootstrap: inline script that runs before adsbygoogle.js. It sets
 *   ad consent to "denied" by default in the EEA, UK and Switzerland, and to
 *   "granted" elsewhere, then applies any choice already saved by the cookie
 *   banner, and only then adds adsbygoogle.js (never on the private /admin area). (A plain async <script> tag
 *   would be hoisted above this by React, so the order is not guaranteed.)
 *   AdSense reads these signals and serves non-personalised (limited) ads
 *   when consent is denied.
 */

export const ADSENSE_CLIENT = "ca-pub-2199800961256950";
export const ADSENSE_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;

/** Same key the cookie banner writes: "accepted" | "declined". */
export const CONSENT_STORAGE_KEY = "instastrategix.cookie-consent";

/** Event the footer's "Cookie settings" link fires to reopen the banner. */
export const OPEN_COOKIE_SETTINGS_EVENT = "ix:open-cookie-settings";

/** EEA member states + UK + Switzerland (ISO 3166-1 alpha-2). */
const CONSENT_REQUIRED_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IS", "IE", "IT",
  "LV", "LI", "LT", "LU", "MT", "NL", "NO", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "GB", "CH",
];

const DENIED = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" };
const GRANTED = { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" };

export const consentBootstrap = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',${JSON.stringify({ ...DENIED, region: CONSENT_REQUIRED_REGIONS, wait_for_update: 500 })});
gtag('consent','default',${JSON.stringify(GRANTED)});
try{var c=localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)});
if(c==='accepted')gtag('consent','update',${JSON.stringify(GRANTED)});
else if(c==='declined')gtag('consent','update',${JSON.stringify(DENIED)});}catch(e){}
(function(){var p=location.pathname;if(p==='/admin'||p.indexOf('/admin/')===0)return;var s=document.createElement('script');s.async=true;s.src=${JSON.stringify(ADSENSE_SRC)};s.crossOrigin='anonymous';document.head.appendChild(s);})();`;

type Gtag = (...args: unknown[]) => void;

/** Called by the cookie banner when the visitor chooses. */
export function updateAdConsent(choice: "accepted" | "declined") {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("consent", "update", choice === "accepted" ? GRANTED : DENIED);
}
