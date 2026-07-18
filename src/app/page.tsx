"use client";

import { motion } from "motion/react";
import StaggeredFade from "../components/StaggeredFade";
import JourneyTimeline from "../components/JourneyTimeline";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

export default function App() {
  return (
    <div className="relative w-full bg-[#010101] text-white overflow-x-clip">
      
      {/* SECTION 1: NOVA HERO */}
      <Hero />

      {/* SECTION 2: CINEMATIC HERO CTA */}
      <section id="experience" className="relative w-full min-h-screen py-20 md:py-0 md:h-screen overflow-hidden bg-[#010101] flex flex-col items-center justify-center">
        {/* Looping background video wrapper */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4"
          />
        </div>

        {/* Cinematic ambient gradient mask overlay (Eclipse Horizon) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#010101] via-transparent via-30% to-[#010101]/95 z-10 pointer-events-none" />

        {/* Hero Content */}
        <div className="relative z-20 flex flex-col items-center justify-center text-center px-5 sm:px-8 max-w-4xl select-none">
          <h2 className="font-garamond text-4xl sm:text-6xl md:text-8xl lg:text-[110px] font-normal text-white leading-[1.05] tracking-tight mb-6 sm:mb-8 flex flex-col items-center uppercase select-text">
            <StaggeredFade text="WITNESS THE" />
            <StaggeredFade text="HIDDEN REALM" className="text-white/95" />
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 0.7, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="text-white/70 font-light leading-relaxed max-w-xs sm:max-w-md mb-8 sm:mb-10 text-sm sm:text-base md:text-lg select-text font-geist text-center"
          >
            An odyssey through delicate living forms,<br className="hidden sm:inline" /> revealed by lens and curiosity.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 2.0 }}
            className="liquid-glass text-white/90 rounded-full px-7 sm:px-10 py-3.5 sm:py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] sm:tracking-[0.2em] shadow-2xl cursor-pointer animate-none"
          >
            Begin the Experience
          </motion.button>
        </div>
      </section>

      {/* SECTION: JOURNEY TIMELINE */}
      <div id="journey">
        <JourneyTimeline />
      </div>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}
