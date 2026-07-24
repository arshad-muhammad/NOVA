"use client";

import { motion, useScroll, useTransform, useMotionValueEvent, useSpring } from "motion/react";
import { useRef, useEffect, useState } from "react";
import StaggeredFade from "./StaggeredFade";
import { aboutFrames } from "@/src/constants/aboutFrames";

const NUM_FRAMES = 80;
const FIRST_FRAME_URL = aboutFrames[0];

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [preloaded, setPreloaded] = useState(false);
  const lastFrameIndexRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Add a spring for extra smooth scroll interpolation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.15,
    restDelta: 0.001
  });

  const renderFrame = (progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const frameIndex = Math.min(
      NUM_FRAMES - 1,
      Math.floor(progress * NUM_FRAMES)
    );

    // Skip drawing if we already drew this exact frame
    if (frameIndex === lastFrameIndexRef.current) return;

    const img = imagesRef.current[frameIndex];
    if (img && img.complete && img.naturalWidth > 0) {
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imgWidth = img.naturalWidth;
      const imgHeight = img.naturalHeight;

      const imgRatio = imgWidth / imgHeight;
      const canvasRatio = canvasWidth / canvasHeight;

      let drawWidth = canvasWidth;
      let drawHeight = canvasHeight;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > canvasRatio) {
        drawWidth = canvasHeight * imgRatio;
        offsetX = (canvasWidth - drawWidth) / 2;
      } else {
        drawHeight = canvasWidth / imgRatio;
        offsetY = (canvasHeight - drawHeight) / 2;
      }

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      
      lastFrameIndexRef.current = frameIndex;
    }
  };

  // Preload and pre-decode all 80 frames on mount
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages = aboutFrames.map((url) => {
      const img = new Image();
      img.src = url;

      const handleLoad = () => {
        loadedCount++;
        if (loadedCount === NUM_FRAMES) {
          setPreloaded(true);
        }
      };

      if (typeof img.decode === "function") {
        img.decode()
          .then(handleLoad)
          .catch((err) => {
            console.error("Failed to decode about frame:", url, err);
            handleLoad();
          });
      } else {
        img.onload = handleLoad;
        img.onerror = handleLoad;
      }
      return img;
    });

    imagesRef.current = loadedImages;
  }, []);

  // Listen to smoothProgress changes and render corresponding canvas frames
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    renderFrame(latest);
  });

  // Handle canvas sizing and initial rendering
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = canvas.clientWidth * (typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1);
      canvas.height = canvas.clientHeight * (typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1);
      
      // Force redraw on resize
      lastFrameIndexRef.current = null;
      renderFrame(smoothProgress.get());
    };

    if (typeof window !== "undefined") {
      window.addEventListener("resize", handleResize);
    }
    handleResize();

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("resize", handleResize);
      }
    };
  }, [preloaded]);

  // SECTION 1: Original Content fades out from 0 to 0.28
  const section1Opacity = useTransform(scrollYProgress, [0, 0.18, 0.28], [1, 1, 0]);
  const section1Y = useTransform(scrollYProgress, [0, 0.28], [0, -40]);
  const section1PointerEvents = useTransform(scrollYProgress, (v) => v < 0.28 ? "auto" : "none");
  const section1Display = useTransform(scrollYProgress, (v) => v < 0.28 ? "flex" : "none");

  // SECTION 2: Content fades in chunk by chunk and stays visible
  const section2PointerEvents = useTransform(scrollYProgress, (v) => v > 0.28 ? "auto" : "none");
  const section2OverallOpacity = useTransform(scrollYProgress, [0.25, 0.28], [0, 1]); // Parent becomes fully opaque before children fade in

  const [section2Visible, setSection2Visible] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > 0.28 && !section2Visible) {
      setSection2Visible(true);
    } else if (latest <= 0.28 && section2Visible) {
      setSection2Visible(false);
    }
  });

  // Completely removed chunk-by-chunk fading and movement. 
  // Text will now be fully solid and static as soon as Section 2 appears, ensuring perfect readability.
  const chunkOpacity = 1;
  const chunkY = 0;

  // The card stays fully visible until the section scrolls out of view naturally
  const cardScale = 1;
  const cardY = 0;
  const cardOpacity = 1;

  return (
    <section ref={containerRef} id="experience" className="relative w-full h-[220vh] bg-[#010101] z-10">
      <motion.div 
        style={{
          scale: cardScale,
          y: cardY,
          opacity: cardOpacity,
        }}
        className="sticky top-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center transform-gpu will-change-transform origin-center"
      >
        
        {/* Scrubbing background canvas */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none bg-black">
          {!preloaded && (
            <img
              src={FIRST_FRAME_URL}
              className="w-full h-full object-cover object-center opacity-50"
              alt="Loading backdrop..."
            />
          )}
          <canvas
            ref={canvasRef}
            className={`w-full h-full object-cover object-center opacity-50 transition-opacity duration-300 ${
              preloaded ? "opacity-100" : "opacity-0"
            }`}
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
              initial={{ opacity: 0, y: 20 }}
              animate={section2Visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-garamond text-5xl sm:text-7xl md:text-8xl text-white font-normal uppercase tracking-widest mb-2"
            >
              NOVA
            </motion.h3>
            
            {/* First Paragraph */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={section2Visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-white/80 font-geist font-light text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed"
            >
              NOVA is a four-month international innovation program, running August to November 2026, jointly organized by KVGCE Sphere Hive and the Microsoft Tech Club, BITS Pilani Dubai Campus.
            </motion.p>
            
            {/* Second Paragraph */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={section2Visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-2 pt-6 sm:pt-8"
            >
              <span className="text-white/95 italic font-garamond text-3xl sm:text-4xl md:text-5xl">
                "It is not a single hackathon, it is a funnel"
              </span>
              <span className="text-white/70 font-geist font-light text-base sm:text-lg md:text-xl tracking-wide max-w-2xl mx-auto mt-2">
                A wide online and multi-city qualifying journey that narrows down to one international finale in Dubai.
              </span>
            </motion.div>

          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}
