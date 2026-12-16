/**
 * Google Tag Manager. Installed once, in the root layout only.
 *
 * Load order on every page:
 *   1. consentBootstrap (lib/ads.ts) creates window.dataLayer and sets the
 *      Google consent defaults, so GTM tags respect the cookie banner.
 *   2. GTM loads after hydration (next/script, afterInteractive).
 *
 * Client-side navigations push { event: "virtual_pageview" } via
 * <GtmPageView />; GTM's built-in History Change trigger also works.
 * Do not add a separate gtag.js tag: configure Google tags inside GTM.
 */

export const GTM_ID = "GTM-WL8ZCH3D";

/** Standard GTM loader, guarded so it never installs twice and never runs on the private /admin area. */
export const gtmSnippet = `(function(w,d,s,l,i){if(w.google_tag_manager&&w.google_tag_manager[i])return;
var p=w.location.pathname;if(p==='/admin'||p.indexOf('/admin/')===0)return;
w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer',${JSON.stringify(GTM_ID)});`;

export const GTM_NOSCRIPT_SRC = `https://www.googletagmanager.com/ns.html?id=${GTM_ID}`;
