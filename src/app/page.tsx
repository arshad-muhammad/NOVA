"use client";

import JourneyTimeline from "../components/JourneyTimeline";
import Hero from "../components/Hero";
import About from "../components/About";
import GoogleGeminiEffectDemo from "../components/google-gemini-effect-demo";
import Footer from "../components/Footer";

export default function App() {
  return (
    <div className="relative w-full bg-[#010101] text-white overflow-x-clip">
      
      {/* SECTION 1: NOVA HERO */}
      <Hero />

      {/* SECTION 2: ABOUT */}
      <About />

      {/* SECTION 3: GEMINI EFFECT */}
      <GoogleGeminiEffectDemo />

      {/* SECTION: JOURNEY TIMELINE */}
      <div id="journey" className="relative z-30 bg-[#010101] shadow-[0_-30px_60px_rgba(0,0,0,0.95)]">
        <JourneyTimeline />
      </div>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}
