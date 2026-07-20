import type { Metadata } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Inter, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { faqs } from "@/lib/content";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = "https://www.getbasecrew.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Basecrew | Rental Management Software for Ski, Bike & Outdoor Shops",
    template: "%s | Basecrew",
  },
  description:
    "Basecrew is rental management software built for ski rental shops, bike rental shops, and outdoor adventure rental businesses: faster checkout, real-time inventory, and a system built for busy weekends.",
  keywords: [
    "rental management software",
    "equipment rental software",
    "rental shop software",
    "ski rental software",
    "bike rental software",
    "outdoor rental software",
    "rental POS system",
    "rental inventory management software",
    "ski shop software",
    "snowboard rental software",
  ],
  authors: [{ name: "Basecrew" }],
  creator: "Basecrew",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: siteUrl,
    siteName: "Basecrew",
    title: "Basecrew | Rental Management Software for Ski, Bike & Outdoor Shops",
    description:
      "The fastest way to run your rental shop. Fast checkout, real-time inventory, built for busy weekends. Canadian-built rental software for independent shops.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Basecrew | Rental Management Software for Ski, Bike & Outdoor Shops",
    description:
      "The fastest way to run your rental shop. Fast checkout, real-time inventory, built for busy weekends.",
    images: ["/opengraph-image"],
  },
  alternates: { canonical: siteUrl },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Basecrew",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Rental management software for ski, bike, and outdoor equipment rental operators: fast checkout, real-time inventory, and reporting.",
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "CAD",
    lowPrice: "79",
    highPrice: "299",
    offerCount: "3",
  },
  provider: {
    "@type": "Organization",
    name: "Basecrew",
    url: siteUrl,
    areaServed: "CA",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Basecrew",
  url: siteUrl,
  logo: `${siteUrl}/opengraph-image`,
  areaServed: "CA",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    areaServed: "CA",
    availableLanguage: ["English", "French"],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        {/* Google Analytics 4 — inactive until NEXT_PUBLIC_GA_MEASUREMENT_ID is set.
            Free (GA4 has no paid tier for this level of usage). See README. */}
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-flare focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-night"
        >
          Skip to main content
        </a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
