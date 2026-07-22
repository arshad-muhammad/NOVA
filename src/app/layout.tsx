import type { Metadata } from "next";
import "./globals.css";
import SplashScreen from "../components/SplashScreen";
import Navbar from "../components/Navbar";

import SmoothScroll from "../components/SmoothScroll";

export const metadata: Metadata = {
  title: "NOVA | Global 24-Hour Hackathon & Design Crucible",
  description: "Invent the Infinite. Join NOVA, a 24-hour hybrid hackathon pushing the boundaries of code, futuristic design, and synthetic biology. Secure your pass today.",
  keywords: ["NOVA Hackathon", "Design Crucible", "Synthetic Biology", "Global Developer Event", "Hybrid Hackathon 2026", "Invent the Infinite"],
  authors: [{ name: "NOVA & Organic Visions Team" }],
  openGraph: {
    title: "NOVA | Global 24-Hour Hackathon & Design Crucible",
    description: "Invent the Infinite. Join NOVA, a 24-hour hybrid hackathon pushing the boundaries of code, futuristic design, and synthetic biology.",
    url: "https://nova.hackathon",
    siteName: "NOVA",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVA | Global 24-Hour Hackathon & Design Crucible",
    description: "Invent the Infinite. Join NOVA, a 24-hour hybrid hackathon pushing the boundaries of code, futuristic design, and synthetic biology.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://db.onlinewebfonts.com/c/2bf40ab72ea4897a3fd9b6e48b233a19?family=Garamond" rel="stylesheet" type="text/css"/>
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-black">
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
