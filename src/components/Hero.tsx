"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";

export default function Hero() {
  const headlineLetters = Array.from("NOVA");

  // Animation variants for the staggered headline letters (NOVA intro)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 2,
      },
    },
  };

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 80,
      rotateX: 45
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section id="discover" className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-stone-950 select-none">
      {/* Looping background video wrapper */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover object-center transform-gpu"
          src="https://res.cloudinary.com/dlxuxd0zc/video/upload/f_auto,q_auto,w_1280,c_limit/nova/hero-bg.mp4"
        />
      </div>

      {/* Ambient overlay layer */}
      <div className="absolute inset-0 bg-black/15 z-0 pointer-events-none" />

      {/* Eclipse Horizon transition bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-40 sm:h-52 bg-gradient-to-t from-[#010101] via-[#010101]/80 to-transparent backdrop-blur-[1.5px] z-0 pointer-events-none" />

      {/* Main Hero Elements */}
      <div className="relative flex-1 flex flex-col justify-end w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pb-24 md:pb-20 lg:pb-24 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end w-full">
          
          {/* Left Column: Headline */}
          <div className="lg:col-span-8 flex flex-col items-start w-full">
            <motion.h1
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap overflow-hidden leading-none w-full"
            >
              {headlineLetters.map((char, index) => (
                <motion.span
                  key={index}
                  variants={letterVariants}
                  className="inline-block font-serif text-[13.5vw] sm:text-[11vw] md:text-[10vw] lg:text-[140px] leading-[0.85] tracking-tighter text-white uppercase origin-bottom font-normal drop-shadow-2xl"
                  style={{ display: char === " " ? "inline-block" : "block", width: char === " " ? "1.5rem" : "auto" }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-white/90 font-mono text-sm tracking-widest uppercase drop-shadow-md">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-white/50" />
                NOVEMBER 12 & 13, 2026
              </span>
              <span className="hidden sm:inline text-white/30">•</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-white/50" />
                BITS PILANI DUBAI & HYBRID
              </span>
              <span className="hidden sm:inline text-white/30">•</span>
              <span>INTERNATIONAL INNOVATION CRUCIBLE</span>
            </div>
          </div>

          {/* Right Column: Pre-registration Form */}
          <div id="register-form" className="lg:col-span-4 flex flex-col items-start w-full">
            <div className="w-full max-w-md liquid-glass p-6 rounded-2xl transition-all duration-500 shadow-2xl shadow-black/20">
              <h3 className="font-serif text-2xl text-white mb-2 font-normal tracking-wide text-left">
                The Future is Unwritten
              </h3>
              <p className="text-white/60 font-sans text-sm mb-6 leading-relaxed text-left">
                Join exceptional designers, engineers, and dreamers from around the globe to redefine boundaries. Discover the different tracks where you can push the limits of what's possible.
              </p>

              <div className="relative flex flex-col items-center justify-start w-full gap-2 mt-4">
                <a
                  href="https://unstop.com/p/nova-hackathon-birla-institute-of-technology-science-bits-dubai-campus-1724238"
                  className="w-full bg-white hover:bg-stone-200 text-stone-950 font-mono text-sm uppercase font-bold tracking-widest px-5 py-3 rounded-full flex items-center justify-center gap-1 transition-all duration-300 shadow-lg cursor-pointer shrink-0"
                >
                  REGISTER NOW
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}