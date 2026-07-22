"use client";

import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { useRef, useEffect } from "react";
import StaggeredFade from "./StaggeredFade";

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetTimeRef = useRef(0);
  const isSeekingRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth video scrubbing tied to scroll progress without blocking main thread
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (videoRef.current && videoRef.current.duration) {
      targetTimeRef.current = latest * videoRef.current.duration;
    }
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();

    let animId: number;

    const onSeeking = () => { isSeekingRef.current = true; };
    const onSeeked = () => { isSeekingRef.current = false; };

    video.addEventListener("seeking", onSeeking);
    video.addEventListener("seeked", onSeeked);

    const tick = () => {
      if (video && video.duration && video.readyState >= 2) {
        const target = targetTimeRef.current;
        const diff = target - video.currentTime;
        // Only trigger currentTime update if frame difference is noticeable and decoder is ready
        if (Math.abs(diff) > 0.03 && !isSeekingRef.current) {
          video.currentTime = target;
        }
      }
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      video.removeEventListener("seeking", onSeeking);
      video.removeEventListener("seeked", onSeeked);
    };
  }, []);

  // SECTION 1: Original Content fades out from 0 to 0.28
  const section1Opacity = useTransform(scrollYProgress, [0, 0.18, 0.28], [1, 1, 0]);
  const section1Y = useTransform(scrollYProgress, [0, 0.28], [0, -40]);
  const section1PointerEvents = useTransform(scrollYProgress, (v) => v < 0.28 ? "auto" : "none");
  const section1Display = useTransform(scrollYProgress, (v) => v < 0.28 ? "flex" : "none");

  // SECTION 2: Content fades in chunk by chunk and stays visible
  const section2PointerEvents = useTransform(scrollYProgress, (v) => v > 0.28 ? "auto" : "none");
  const section2OverallOpacity = useTransform(scrollYProgress, [0.28, 0.38], [0, 1]);

  // Chunk animations for sequential fade in
  const chunk1Opacity = useTransform(scrollYProgress, [0.28, 0.40], [0, 1]);
  const chunk1Y = useTransform(scrollYProgress, [0.28, 0.40], [30, 0]);

  const chunk2Opacity = useTransform(scrollYProgress, [0.40, 0.52], [0, 1]);
  const chunk2Y = useTransform(scrollYProgress, [0.40, 0.52], [30, 0]);

  const chunk3Opacity = useTransform(scrollYProgress, [0.52, 0.65], [0, 1]);
  const chunk3Y = useTransform(scrollYProgress, [0.52, 0.65], [30, 0]);

  // Card scale down transform near the end of About section (0.65 -> 1.0 of scrollYProgress)
  const cardScale = useTransform(scrollYProgress, [0.65, 1.0], [1, 0.96]);
  const cardY = useTransform(scrollYProgress, [0.65, 1.0], [0, -40]);
  const cardBlur = useTransform(scrollYProgress, [0.65, 1.0], ["blur(0px)", "blur(3px)"]);
  const cardOpacity = useTransform(scrollYProgress, [0.65, 1.0], [1, 0.88]);

  return (
    <section ref={containerRef} id="experience" className="relative w-full h-[220vh] bg-[#010101] z-10">
      <motion.div 
        style={{
          scale: cardScale,
          y: cardY,
          filter: cardBlur,
          opacity: cardOpacity,
        }}
        className="sticky top-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center transform-gpu will-change-transform origin-center"
      >
        
        {/* Scrubbing background video */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-center opacity-50 transition-opacity duration-500"
            src="https://res.cloudinary.com/dlxuxd0zc/video/upload/f_auto,q_auto/nova/about-scrub.mp4"
          />
        </div>

        {/* Cinematic ambient gradient mask overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#010101]/90 via-[#010101]/40 via-40% to-[#010101]/95 z-10 pointer-events-none" />

        {/* --- SCROLL SECTION 1: Original Content --- */}
        <motion.div 
          style={{ opacity: section1Opacity, y: section1Y, pointerEvents: section1PointerEvents as any, display: section1Display }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-5 sm:px-8 max-w-4xl mx-auto select-none transform-gpu will-change-opacity pt-20"
        >
          <h2 className="font-garamond text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-normal text-white leading-[1.1] tracking-tight mb-6 sm:mb-8 flex flex-col items-center uppercase select-text gap-1">
            <span className="whitespace-nowrap inline-block">
              <StaggeredFade text="INVENT THE" />
            </span>
            <span className="whitespace-nowrap inline-block">
              <StaggeredFade text="INFINITE REALM" className="text-white/95" delay={0.2} />
            </span>
          </h2>

          <div 
            className="text-white/70 font-geist font-light leading-relaxed max-w-2xl mb-8 sm:mb-10 text-base sm:text-lg md:text-xl tracking-wide select-text text-center flex flex-col items-center gap-1"
          >
            <StaggeredFade text="An international odyssey through technology and innovation," delay={0.6} />
            <StaggeredFade text="driven by vision and ambition." delay={0.9} />
          </div>

        </motion.div>

        {/* --- SCROLL SECTION 2: New Content Reveal --- */}
        <motion.div 
          style={{ 
            opacity: section2OverallOpacity,
            pointerEvents: section2PointerEvents as any 
          }}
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

      </motion.div>
    </section>
  );
}
