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
    "Invent the Infinite. NOVA is an international innovation journey organized by KVGCE Sphere Hive and Microsoft Club, BITS Pilani Dubai Campus. Join multi-college roadshows across India, online challenges, and the Grand Finale in Dubai.",
  verification: {
    google: "u5Mvx2f-v6cmkAWFNm013RprmNs4NCWv5Rn2oqsCBCk",
  },
  keywords: [
    "NOVA 2026",
    "NOVA Hackathon 2026",
    "BITS Pilani Dubai Hackathon",
    "KVGCE Sphere Hive",
    "Microsoft Club BPDC",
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
    "November 14 15 Dubai Hackathon",
    "Sphere Hive KVGCE",
    "Dubai International Academic City",
  ],
  authors: [{ name: "KVGCE Sphere Hive & Microsoft Club BITS Pilani Dubai" }],
  creator: "KVGCE Sphere Hive & Microsoft Club BITS Pilani Dubai",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="google-site-verification" content="u5Mvx2f-v6cmkAWFNm013RprmNs4NCWv5Rn2oqsCBCk" />
        <link rel="icon" href="/logo.ico" sizes="any" />
        <link
          href="https://db.onlinewebfonts.com/c/2bf40ab72ea4897a3fd9b6e48b233a19?family=Garamond"
          rel="stylesheet"
          type="text/css"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-black text-white selection:bg-white selection:text-black">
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
