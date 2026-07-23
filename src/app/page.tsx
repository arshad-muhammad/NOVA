"use client";

import Timeline from "../components/Timeline";
import Hero from "../components/Hero";
import About from "../components/About";
import Tracks from "../components/Tracks";
import Qualification from "../components/Qualification";
import GoogleGeminiEffectDemo from "../components/google-gemini-effect-demo";
import Eligibility from "../components/Eligibility";
import Sponsorship from "../components/Sponsorship";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import PrizePool from "../components/PrizePool";
import JsonLd from "../components/JsonLd";

export default function App() {
  return (
    <div className="relative w-full bg-[#010101] text-white">
      {/* Schema.org Structured Microdata for Google #1 Ranking */}
      <JsonLd type="main" />

      {/* SECTION 1: NOVA HERO */}
      <Hero />

      {/* SECTION 2: ABOUT */}
      <About />

      {/* SECTION 3: TRACKS */}
      <Tracks />

      {/* SECTION 4: QUALIFICATION (includes Grand Finale) */}
      <Qualification />

      {/* SECTION 4.5: PRIZE POOL */}
      <PrizePool />

      {/* SECTION 5: GEMINI EFFECT */}
      <GoogleGeminiEffectDemo />

      {/* SECTION 6: ELIGIBILITY */}
      <Eligibility />

      {/* SECTION: TIMELINE */}
      <div id="timeline" className="relative z-30 bg-[#010101] shadow-[0_-30px_60px_rgba(0,0,0,0.95)]">
        <Timeline />
      </div>

      {/* SPONSORSHIP */}
      <Sponsorship />

      {/* FAQ */}
      <FAQ />

      {/* FOOTER */}
      <Footer />

    </div>
  );
}
