"use client";

import Timeline from "../components/Timeline";
import Hero from "../components/Hero";
import About from "../components/About";
import Tracks from "../components/Tracks";
import Qualification from "../components/Qualification";
import GoogleGeminiEffectDemo from "../components/google-gemini-effect-demo";
import Footer from "../components/Footer";

export default function App() {
  return (
    <div className="relative w-full bg-[#010101] text-white">
      
      {/* SECTION 1: NOVA HERO */}
      <Hero />

      {/* SECTION 2: ABOUT */}
      <About />

      {/* SECTION 3: TRACKS */}
      <Tracks />

      {/* SECTION 4: QUALIFICATION */}
      <Qualification />

      {/* SECTION 5: GEMINI EFFECT */}
      <GoogleGeminiEffectDemo />

      {/* SECTION: TIMELINE */}
      <div id="timeline">
        <Timeline />
      </div>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}
