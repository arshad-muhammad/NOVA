"use client";

import JourneyTimeline from "../components/JourneyTimeline";
import Hero from "../components/Hero";
import About from "../components/About";
import Footer from "../components/Footer";

export default function App() {
  return (
    <div className="relative w-full bg-[#010101] text-white overflow-x-clip">
      
      {/* SECTION 1: NOVA HERO */}
      <Hero />

      {/* SECTION 2: ABOUT */}
      <About />

      {/* SECTION: JOURNEY TIMELINE */}
      <div id="journey">
        <JourneyTimeline />
      </div>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}
