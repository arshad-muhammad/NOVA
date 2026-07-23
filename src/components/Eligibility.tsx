"use client";

import { motion, useScroll, useTransform, useMotionTemplate, useSpring } from "framer-motion";
import React, { useRef, useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useIsMobile } from "@/src/hooks/useIsMobile";

const WORDS = ["STUDENTS", "DEVELOPERS", "INNOVATORS", "CREATORS", "DESIGNERS", "EVERYONE"];

export default function Eligibility() {
  const containerRef = useRef<HTMLElement>(null);
  const isMobile = useIsMobile(768);

  const [wordIndex, setWordIndex] = useState(0);

  // Cycle through keywords every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % WORDS.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth scroll progression using spring
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001,
  });

  // Entrance portal wipe: circle clipPath grows from center
  const portalRadius = useTransform(
    smoothProgress,
    [0.0, 0.28, 0.72, 0.95],
    ["0%", "100%", "100%", "100%"]
  );
  const clipPath = useMotionTemplate`circle(${portalRadius} at 50% 50%)`;

  // Zoom effect: scales down as you enter, then zooms deep into the center as you exit
  const bgScale = useTransform(
    smoothProgress,
    [0.0, 0.28, 0.72, 0.95],
    [1.3, 1.0, 1.0, 3.8]
  );

  // Fade out slightly during the exit zoom to blend with Timeline bg
  const bgOpacity = useTransform(
    smoothProgress,
    [0.72, 0.92, 0.96],
    [1, 1, 0]
  );

  // Staggered animations for text and cards
  const headingOpacity = useTransform(smoothProgress, [0.22, 0.32, 0.72, 0.80], [0, 1, 1, 0]);
  const headingY = useTransform(smoothProgress, [0.22, 0.32, 0.72, 0.80], [30, 0, 0, -30]);

  // Card animations: left side cards slide in from left, right side cards slide in from right
  const card1Opacity = useTransform(smoothProgress, [0.30, 0.42, 0.72, 0.80], [0, 1, 1, 0]);
  const card1X = useTransform(smoothProgress, [0.30, 0.42, 0.72, 0.80], [-40, 0, 0, -40]);

  const card2Opacity = useTransform(smoothProgress, [0.36, 0.48, 0.72, 0.80], [0, 1, 1, 0]);
  const card2X = useTransform(smoothProgress, [0.36, 0.48, 0.72, 0.80], [-40, 0, 0, -40]);

  const card3Opacity = useTransform(smoothProgress, [0.42, 0.54, 0.72, 0.80], [0, 1, 1, 0]);
  const card3X = useTransform(smoothProgress, [0.42, 0.54, 0.72, 0.80], [40, 0, 0, 40]);

  const card4Opacity = useTransform(smoothProgress, [0.48, 0.60, 0.72, 0.80], [0, 1, 1, 0]);
  const card4X = useTransform(smoothProgress, [0.48, 0.60, 0.72, 0.80], [40, 0, 0, 40]);

  return (
    <section
      ref={containerRef}
      id="eligibility"
      className="relative w-full h-[300vh] bg-[#010101] z-20"
    >
      {/* Sticky portal container */}
      <motion.div
        style={{ clipPath }}
        className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-between bg-black"
      >
        {/* Background Image Container */}
        <motion.div
          style={{ scale: bgScale, opacity: bgOpacity }}
          className="absolute inset-0 z-0 select-none pointer-events-none"
        >
          <img
            src="/cave-bg.jpg"
            alt="Cave Portal Background"
            className="w-full h-full object-cover"
          />
          {/* Subtle dark overlays to blend the edges */}
          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
        </motion.div>

        {/* Foreground Content Layout */}
        <div className="relative z-10 w-full h-full flex flex-col justify-between py-12 px-6 md:px-[8%] select-none">
          
          {/* Top Row: Heading (pt pushes text down to completely clear the floating navbar header) */}
          <motion.div
            style={{ opacity: headingOpacity, y: headingY }}
            className="w-full text-center pt-28 sm:pt-32 md:pt-36 lg:pt-40"
          >
            <span className="text-white/40 text-xs md:text-sm font-mono tracking-[0.35em] uppercase mb-2 block">
              ELIGIBILITY DETAILS
            </span>
            <div className="flex flex-col items-center justify-center font-serif text-2xl sm:text-4xl md:text-5xl uppercase tracking-wider text-white">
              <div className="flex items-center justify-center gap-3 md:gap-4 w-full">
                <span>OPEN FOR</span>
                <div className="h-[1.2em] w-[180px] sm:w-[260px] md:w-[320px] overflow-hidden relative flex justify-start items-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={wordIndex}
                      initial={{ y: 15, opacity: 0, filter: "blur(4px)" }}
                      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                      exit={{ y: -15, opacity: 0, filter: "blur(4px)" }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="absolute font-black tracking-widest text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.45)]"
                    >
                      {WORDS[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bottom Layout: Side-placed Dashboard Cards (astronaut stays visible in the center) */}
          <div className="w-full flex flex-col md:flex-row justify-between items-stretch md:items-end gap-6 mb-8 md:mb-12">
            
            {/* Left Side Column: 2 Cards */}
            <div className="flex flex-col gap-4 w-full md:w-[33%] shrink-0">
              
              {/* Card 1 */}
              <motion.div
                style={{ opacity: card1Opacity, x: card1X }}
                className="liquid-glass rounded-2xl p-5 hover:shadow-2xl transition-all duration-300 select-text flex flex-col gap-2 group"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm md:text-base font-medium text-white/30 group-hover:text-white/60 transition-colors duration-300">
                    01
                  </span>
                  <h3 className="font-serif text-lg md:text-xl text-white font-normal tracking-wide">
                    Global Talent
                  </h3>
                </div>
                <p className="font-sans text-xs text-stone-300/80 leading-relaxed font-light mt-1">
                  Open to all university students, researchers, and early-career developers globally. No geographical limits.
                </p>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                style={{ opacity: card2Opacity, x: card2X }}
                className="liquid-glass rounded-2xl p-5 hover:shadow-2xl transition-all duration-300 select-text flex flex-col gap-2 group"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm md:text-base font-medium text-white/30 group-hover:text-white/60 transition-colors duration-300">
                    02
                  </span>
                  <h3 className="font-serif text-lg md:text-xl text-white font-normal tracking-wide">
                    Team Composition
                  </h3>
                </div>
                <p className="font-sans text-xs text-stone-300/80 leading-relaxed font-light mt-1">
                  Participate in teams of 2 to 4 members. Cross-institutional and cross-college team formations are fully allowed.
                </p>
              </motion.div>

            </div>

            {/* Empty Center spacer on Desktop so Astronaut is visible */}
            <div className="hidden md:block w-[28%] pointer-events-none" />

            {/* Right Side Column: 2 Cards */}
            <div className="flex flex-col gap-4 w-full md:w-[33%] shrink-0">
              
              {/* Card 3 */}
              <motion.div
                style={{ opacity: card3Opacity, x: card3X }}
                className="liquid-glass rounded-2xl p-5 hover:shadow-2xl transition-all duration-300 select-text flex flex-col gap-2 group"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm md:text-base font-medium text-white/30 group-hover:text-white/60 transition-colors duration-300">
                    03
                  </span>
                  <h3 className="font-serif text-lg md:text-xl text-white font-normal tracking-wide">
                    Zero Entry Barrier
                  </h3>
                </div>
                <p className="font-sans text-xs text-stone-300/80 leading-relaxed font-light mt-1">
                  100% free registration. Qualifier resources and mentorship are fully sponsored.
                </p>
              </motion.div>

              {/* Card 4 */}
              <motion.div
                style={{ opacity: card4Opacity, x: card4X }}
                className="liquid-glass rounded-2xl p-5 hover:shadow-2xl transition-all duration-300 select-text flex flex-col gap-2 group"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm md:text-base font-medium text-white/30 group-hover:text-white/60 transition-colors duration-300">
                    04
                  </span>
                  <h3 className="font-serif text-lg md:text-xl text-white font-normal tracking-wide">
                    Rewards & Perks
                  </h3>
                </div>
                <p className="font-sans text-xs text-stone-300/80 leading-relaxed font-light mt-1">
                  Win direct qualification to the Grand Finale, certificates, exclusive goodies, and compete for global recognition.
                </p>
              </motion.div>

            </div>

          </div>

        </div>

      </motion.div>
    </section>
  );
}
