import type { Metadata, Viewport } from "next";
import "./globals.css";
import SplashScreen from "../components/SplashScreen";
import Navbar from "../components/Navbar";
import SmoothScroll from "../components/SmoothScroll";
import DisableInspect from "../components/DisableInspect";

export const viewport: Viewport = {
  themeColor: "#010101",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nova.spherehive.in"),
  title: {
    default: "NOVA | International Innovation Program & Dubai Hackathon 2026",
    template: "%s | NOVA - Invent the Infinite",
  },
  description:
    "Invent the Infinite. NOVA is an international innovation journey organized by KVGCE Sphere Hive and Microsoft Tech Club, BITS Pilani Dubai Campus. Join multi-college roadshows across India, online challenges, and the Grand Finale in Dubai.",
  verification: {
    google: "u5Mvx2f-v6cmkAWFNm013RprmNs4NCWv5Rn2oqsCBCk",
  },
  keywords: [
    "NOVA 2026",
    "NOVA Hackathon 2026",
    "BITS Pilani Dubai Hackathon",
    "KVGCE Sphere Hive",
    "Microsoft Tech Club BPDC",
    "International Hackathon Dubai",
    "Global AI Sprint",
    "IIT Hackathon Series",
    "Synthetic Biology",
    "Invent the Infinite",
    "Dubai Hackathon 2026",
    "Global Innovation Challenge",
    "HACKNOVA IIT Tirupati",
    "HACK[AI]THON VTU Belagavi",
    "Unstop NOVA Hackathon",
    "Global Student Hackathon 2026",
    "AI Build Sprint",
    "DeepTech Hackathon",
    "November 12 13 Dubai Hackathon",
    "Sphere Hive KVGCE",
    "Dubai International Academic City",
  ],
  authors: [{ name: "KVGCE Sphere Hive & Microsoft Tech Club BITS Pilani Dubai" }],
  creator: "KVGCE Sphere Hive & Microsoft Tech Club BITS Pilani Dubai",
  publisher: "NOVA Program Committee",
  icons: {
    icon: "/logo.ico",
    shortcut: "/logo.ico",
    apple: "/logo.png",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "NOVA | International Innovation Program & Dubai Hackathon 2026",
    description:
      "Invent the Infinite. Join NOVA, an international innovation program leading to the Grand Finale at BITS Pilani Dubai Campus. Pushing boundaries in Code, AI, Design, and Deep Tech.",
    url: "https://nova.spherehive.in",
    siteName: "NOVA - Invent the Infinite",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://nova.spherehive.in/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "NOVA - Invent the Infinite International Hackathon 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVA | International Innovation Program & Dubai Hackathon 2026",
    description:
      "Invent the Infinite. Join NOVA, an international innovation program leading to the Grand Finale at BITS Pilani Dubai Campus.",
    images: ["https://nova.spherehive.in/og-image.jpg"],
  },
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
};

import AnalyticsTracker from "../components/AnalyticsTracker";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-black text-white selection:bg-white selection:text-black">
        <AnalyticsTracker />
        <DisableInspect />
        <SmoothScroll>
          <SplashScreen>
            <Navbar />
            {children}
          </SplashScreen>
        </SmoothScroll>
      </body>
    </html>
  );
}
