import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#06090e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://netmeterpro.gksky.in"),
  title: "NetMeterPro — Real-Time Network Speedometer & Data Analytics for Android",
  description:
    "Official product page for NetMeterPro (in.gksky.netmeterpro) — live Android status bar download/upload speedometer, per-app data usage tracker, 30-day charts, connection history logs, and PDF reports with 100% on-device privacy.",
  applicationName: "NetMeterPro",
  authors: [{ name: "Gagan Kumar (GK Sky)", url: "https://gksky.in" }],
  generator: "Next.js",
  keywords: [
    "NetMeterPro",
    "netmeterpro.gksky.in",
    "Android internet speed meter",
    "status bar speed indicator",
    "per app data usage tracker",
    "mobile data usage monitor",
    "Wi-Fi data analytics Android",
    "network speedometer app",
    "in.gksky.netmeterpro",
  ],
  alternates: {
    canonical: "https://netmeterpro.gksky.in",
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "NetMeterPro — Real-Time Network Speedometer & Data Analytics",
    description:
      "Track live download & upload speeds in your status bar, inspect per-app mobile & Wi-Fi usage, analyze 30-day traffic trends, and export PDF reports—100% offline and ad-free.",
    url: "https://netmeterpro.gksky.in",
    siteName: "NetMeterPro",
    images: [
      {
        url: "/screenshots/01_dashboard.png",
        width: 1080,
        height: 2400,
        alt: "NetMeterPro Live Speedometer Dashboard on Android",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NetMeterPro — Network Speedometer & Data Analytics for Android",
    description:
      "Real-time status bar speed ticker, per-app data usage, 24h & 30-day analytics, and native PDF reports.",
    images: ["/screenshots/01_dashboard.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "utilities",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://netmeterpro.gksky.in/#website",
        url: "https://netmeterpro.gksky.in",
        name: "NetMeterPro",
        description:
          "Official product website and privacy center for NetMeterPro Android network speedometer and data analytics app.",
      },
      {
        "@type": "MobileApplication",
        "@id": "https://netmeterpro.gksky.in/#app",
        name: "NetMeterPro",
        operatingSystem: "Android 7.0 and up",
        applicationCategory: "UtilitiesApplication",
        softwareVersion: "1.0.0",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Does NetMeterPro upload or collect my network usage data?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. All traffic measurements, per-app usage statistics, and connection session logs are read from Android OS local counters and stored strictly on your device in a private SQLite/Room database.",
            },
          },
          {
            "@type": "Question",
            name: "Why does NetMeterPro ask for Usage Access permission?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Android requires Usage Access (PACKAGE_USAGE_STATS) solely so NetMeterPro can query Android's NetworkStatsManager for per-application mobile and Wi-Fi byte totals. Live speed monitoring works even without granting Usage Access.",
            },
          },
          {
            "@type": "Question",
            name: "Does NetMeterPro drain battery or use mobile data in the background?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. NetMeterPro reads hardware kernel byte counters locally with zero background internet requests, consuming minimal battery (< 1% daily) and 0 bytes of background mobile data.",
            },
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className="h-full antialiased dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#06090e] text-slate-100 selection:bg-cyan-400 selection:text-black">
        {children}
      </body>
    </html>
  );
}
