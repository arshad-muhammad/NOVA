"use client";

import { motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import StaggeredFade from "../components/StaggeredFade";
import JourneyTimeline from "../components/JourneyTimeline";
import Hero from "../components/Hero";

export default function App() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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

      {/* SECTION 3: CINEMATIC FOOTER WITH CUSTOM LOOPING SYSTEM VIDEO */}
      <footer id="initiatives" className="relative w-full overflow-hidden bg-[#010101] border-t border-white/5 py-16 sm:py-24 px-6 md:px-12 lg:px-16 flex flex-col justify-between min-h-[500px]">
        {/* Looping background video wrapper */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none opacity-50 mix-blend-screen">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center"
            src="https://res.cloudinary.com/dimxynois/video/upload/v1783418729/hf_20260604_125109_19424216-4e2a-4560-b9f2-f1b5f6eb2c2e_camgup.mp4"
          />
        </div>

        {/* Beautiful high-contrast dark vignette gradient masking */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#010101] via-transparent to-[#010101]/70 z-10 pointer-events-none" />

        {/* Premium Grid Content */}
        <div className="relative z-20 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start pb-12 sm:pb-16 border-b border-white/5">
          
          {/* Left Column: Bespoke Branding */}
          <div className="md:col-span-6 flex flex-col items-start">
            <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/50 mb-4 block">
              GLOBAL HACKATHON × DESIGN CRUCIBLE
            </span>
            <h3 className="font-garamond text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-none tracking-tight">
              NOVA
            </h3>
            <h4 className="font-serif italic text-2xl sm:text-3xl text-white/60 font-light mt-2">
              Invent the Infinite
            </h4>
            <p className="text-white/40 font-geist font-light text-sm max-w-sm mt-5 leading-relaxed">
              A 24-hour global crucible where digital paradigms melt into natural structures. Join us to push the boundaries of design, code, and synthetic biology.
            </p>
          </div>

          {/* Right Column: Dynamic Directories */}
          <div className="md:col-span-6 grid grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            <div className="flex flex-col gap-4">
              <span className="font-mono text-[9px] tracking-widest text-white/40 uppercase">01 / EVENT INFO</span>
              <ul className="flex flex-col gap-2.5 font-geist font-light text-xs sm:text-sm text-white/70">
                <li><a href="#discover" onClick={(e) => { e.preventDefault(); document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-white transition-colors duration-300">Overview</a></li>
                <li><a href="#journey" onClick={(e) => { e.preventDefault(); document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-white transition-colors duration-300">Journey Map</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Tracks</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">FAQ</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <span className="font-mono text-[9px] tracking-widest text-white/40 uppercase">02 / ENGAGE</span>
              <ul className="flex flex-col gap-2.5 font-geist font-light text-xs sm:text-sm text-white/70">
                <li><a href="#register-form" onClick={(e) => { e.preventDefault(); document.getElementById("register-form")?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-white transition-colors duration-300">Register</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Prizes</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Sponsors</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Discord</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-4 col-span-2 lg:col-span-1">
              <span className="font-mono text-[9px] tracking-widest text-white/40 uppercase">03 / GUIDELINES</span>
              <ul className="flex flex-col gap-2.5 font-geist font-light text-xs sm:text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors duration-300">Rules</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Conduct</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Privacy</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Metadata & Actions */}
        <div className="relative z-20 w-full max-w-7xl mx-auto pt-8 flex justify-end items-center">
          {/* Scroll back to top */}
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-white/80 hover:text-white shadow-xl cursor-pointer"
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </footer>

    </div>
  );
}
