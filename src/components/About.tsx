"use client";

import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { useRef } from "react";
import StaggeredFade from "./StaggeredFade";

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Video Scrubbing tied to scroll progress
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (videoRef.current && videoRef.current.duration) {
      videoRef.current.currentTime = latest * videoRef.current.duration;
    }
  });

  // SECTION 1: Original Content fades out from 0 to 0.25
  const section1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const section1Y = useTransform(scrollYProgress, [0, 0.25], [0, -50]);
  const section1PointerEvents = useTransform(scrollYProgress, (v) => v < 0.25 ? "auto" : "none");
  const section1Display = useTransform(scrollYProgress, (v) => v < 0.25 ? "flex" : "none");

  // SECTION 2: New Content fades in chunk by chunk
  const section2PointerEvents = useTransform(scrollYProgress, (v) => v > 0.25 ? "auto" : "none");

  // Chunk animations for sequential fade in
  const chunk1Opacity = useTransform(scrollYProgress, [0.25, 0.35], [0, 1]);
  const chunk1Y = useTransform(scrollYProgress, [0.25, 0.35], [20, 0]);

  const chunk2Opacity = useTransform(scrollYProgress, [0.35, 0.50], [0, 1]);
  const chunk2Y = useTransform(scrollYProgress, [0.35, 0.50], [20, 0]);

  const chunk3Opacity = useTransform(scrollYProgress, [0.50, 0.65], [0, 1]);
  const chunk3Y = useTransform(scrollYProgress, [0.50, 0.65], [20, 0]);

  return (
    <section ref={containerRef} id="experience" className="relative w-full h-[400vh] bg-[#010101]">
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center">
        
        {/* Scrubbing background video */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-center opacity-60"
            src="/videos/about-scrub.mp4"
          />
        </div>

        {/* Cinematic ambient gradient mask overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#010101] via-transparent via-40% to-[#010101]/95 z-10 pointer-events-none" />

        {/* --- SCROLL SECTION 1: Original Content --- */}
        <motion.div 
          style={{ opacity: section1Opacity, y: section1Y, pointerEvents: section1PointerEvents as any, display: section1Display }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-5 sm:px-8 max-w-4xl mx-auto select-none transform-gpu will-change-opacity"
        >
          <h2 className="font-garamond text-4xl sm:text-6xl md:text-8xl lg:text-[110px] font-normal text-white leading-[1.05] tracking-tight mb-6 sm:mb-8 flex flex-col items-center uppercase select-text">
            <StaggeredFade text="WITNESS THE" />
            <StaggeredFade text="HIDDEN REALM" className="text-white/95" delay={0.2} />
          </h2>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={{
              visible: { transition: { staggerChildren: 0.3, delayChildren: 0.6 } }
            }}
            className="text-white/70 font-geist font-light leading-relaxed max-w-2xl mb-8 sm:mb-10 text-base sm:text-lg md:text-xl tracking-wide select-text text-center flex flex-col items-center"
          >
            <motion.span variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }}>
              An odyssey through delicate living forms,
            </motion.span>
            <motion.span variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }}>
              revealed by lens and curiosity.
            </motion.span>
          </motion.div>

        </motion.div>

        {/* --- SCROLL SECTION 2: New Content Reveal --- */}
        <motion.div 
          style={{ pointerEvents: section2PointerEvents as any }}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-6 sm:px-8 max-w-5xl mx-auto"
        >
          <div className="flex flex-col gap-6 sm:gap-8 font-light leading-snug sm:leading-tight">
            
            {/* NOVA Heading */}
            <motion.h3 
              style={{ opacity: chunk1Opacity, y: chunk1Y }} 
              className="font-garamond text-5xl sm:text-7xl md:text-8xl text-white font-normal uppercase tracking-widest mb-2"
            >
              NOVA
            </motion.h3>
            
            {/* First Paragraph */}
            <motion.p 
              style={{ opacity: chunk2Opacity, y: chunk2Y }} 
              className="text-white/80 font-geist font-light text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed"
            >
              NOVA is a four-month international innovation program, running August to November 2026, jointly organized by KVGCE Sphere Hive and the Microsoft Club, BITS Pilani Dubai Campus.
            </motion.p>
            
            {/* Second Paragraph */}
            <motion.div 
              style={{ opacity: chunk3Opacity, y: chunk3Y }} 
              className="flex flex-col items-center gap-2 pt-6 sm:pt-8"
            >
              <span className="text-white/95 italic font-garamond text-3xl sm:text-4xl md:text-5xl">"It is not a single hackathon, it is a funnel"</span>
              <span className="text-white/70 font-geist font-light text-base sm:text-lg md:text-xl tracking-wide max-w-2xl mx-auto">
                A wide online and multi-city qualifying journey that narrows down to one international finale in Dubai.
              </span>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
