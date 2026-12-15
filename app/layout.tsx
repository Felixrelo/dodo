import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/analytics";
import { MobileCTA } from "@/components/mobile-cta";
import { WhatsAppButton } from "@/components/whatsapp-button";
import brandConfig from "@/brand.json";

const inter = Inter({
  subsets: ["latin"],
  display: "swap", // Performance: prevent layout shift
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  title: "Dodo Transporte & Umzüge - Professionelle Umzüge",
  description: "Professionelle Umzüge in Neuenkirchen und Umgebung. Privatumzug, Firmenumzug, Entrümpelung und mehr.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "Dodo Transporte & Umzüge",
  },
  verification: {
    // Add Google Search Console verification if needed
    // google: 'verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <head>
        {/* Preconnect to external resources for faster loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Preload critical resources */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
      </head>
      <body className={inter.className}>
        {children}
        <MobileCTA />
        <WhatsAppButton />
        <Analytics
          googleAnalyticsId={brandConfig.tracking?.googleAnalyticsId}
          metaPixelId={brandConfig.tracking?.metaPixelId}
          googleTagManagerId={brandConfig.tracking?.googleTagManagerId}
          googleAdsConversionId={brandConfig.tracking?.googleAdsConversionId}
        />
        {/* Relofair funnel launcher: tells the funnel where this visit came from
            (landing page, referrer, campaign), so leads show their real source in
            Relo OS, and opens funnel links as popup or full page as set there. */}
        <Script
          src="https://funnel.relofair.com/embed.js"
          data-utm-source="dodoumzug"
          data-lang="de"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
