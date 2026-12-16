import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/constants/site";
import { buildMetadata, organizationSchema } from "@/lib/seo";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { CookieBanner } from "@/components/layout/cookie-banner";
import { ADSENSE_CLIENT, consentBootstrap } from "@/lib/ads";
import { GTM_NOSCRIPT_SRC, gtmSnippet } from "@/lib/gtm";
import { GtmPageView } from "@/components/analytics/gtm-page-view";
import { PublicOnly } from "@/components/layout/public-only";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...buildMetadata(),
  robots: { index: true, follow: true },
  // Google AdSense site ownership: renders <meta name="google-adsense-account"> on every page.
  other: { "google-adsense-account": ADSENSE_CLIENT },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0C" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${sora.variable}`}>
      <head>
        {/* Sets Google consent defaults, then loads the AdSense script (see lib/ads.ts). */}
        <script dangerouslySetInnerHTML={{ __html: consentBootstrap }} />
      </head>
      <body>
        {/* Google Tag Manager (noscript): must stay first in <body>. */}
        <noscript>
          <iframe src={GTM_NOSCRIPT_SRC} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
        </noscript>
        {/* Google Tag Manager: one install, root layout only (see lib/gtm.ts). */}
        <Script id="gtm" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: gtmSnippet }} />
        <GtmPageView />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* Light mode only: dark mode was removed. The `dark` class is still used locally by always-dark panels. */}
        <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light" enableSystem={false}>
          <LenisProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
            >
              Skip to content
            </a>
            <PublicOnly>
              <Navbar />
            </PublicOnly>
            <main id="main" className="relative min-h-screen">
              {children}
            </main>
            {/* Hidden on /admin: the private area gets no site chrome, chat or cookie banner. */}
            <PublicOnly>
              <Footer />
              <FloatingActions />
              <CookieBanner />
            </PublicOnly>
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
