"use client";

import { motion, useScroll, useTransform, useMotionValueEvent, useSpring, AnimatePresence } from "framer-motion";
import React, { useRef, useState, useEffect } from "react";
import { eligibilityFrames } from "@/src/constants/eligibilityFrames";
import StaggeredFade from "./StaggeredFade";

const NUM_FRAMES = 80;
const FIRST_FRAME_URL = eligibilityFrames[0];
const WORDS = ["STUDENTS", "DEVELOPERS", "INNOVATORS", "CREATORS", "DESIGNERS", "EVERYONE"];

export default function Eligibility() {
  const containerRef = useRef<HTMLElement>(null);
  
  // Canvas scrubbing states
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [preloaded, setPreloaded] = useState(false);
  const lastFrameIndexRef = useRef<number | null>(null);

  const [displayedText, setDisplayedText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect cycling through keywords
  useEffect(() => {
    const currentWord = WORDS[wordIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting && displayedText !== currentWord) {
      // Type next character
      timer = setTimeout(() => {
        setDisplayedText(currentWord.slice(0, displayedText.length + 1));
      }, 100);
    } else if (!isDeleting && displayedText === currentWord) {
      // Pause at full word
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 1800);
    } else if (isDeleting && displayedText !== "") {
      // Erase last character
      timer = setTimeout(() => {
        setDisplayedText(currentWord.slice(0, displayedText.length - 1));
      }, 50);
    } else if (isDeleting && displayedText === "") {
      // Move to next word
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % WORDS.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, wordIndex]);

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

  // Render a specific frame on the canvas based on scroll progress
  const renderFrame = (progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let normalizedProgress = Math.max(0, Math.min(1, progress));
    const frameIndex = Math.min(NUM_FRAMES - 1, Math.floor(normalizedProgress * NUM_FRAMES));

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

  // Preload frames
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages = eligibilityFrames.map((url) => {
      const img = new Image();
      img.src = url;

      const handleLoad = () => {
        loadedCount++;
        if (loadedCount === NUM_FRAMES) setPreloaded(true);
      };

      if (typeof img.decode === "function") {
        img.decode().then(handleLoad).catch(() => handleLoad());
      } else {
        img.onload = handleLoad;
        img.onerror = handleLoad;
      }
      return img;
    });

    imagesRef.current = loadedImages;
  }, []);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    renderFrame(latest);
  });

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = canvas.clientWidth * (typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1);
      canvas.height = canvas.clientHeight * (typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1);
      lastFrameIndexRef.current = null;
      renderFrame(smoothProgress.get());
    };
    if (typeof window !== "undefined") window.addEventListener("resize", handleResize);
    handleResize();
    return () => {
      if (typeof window !== "undefined") window.removeEventListener("resize", handleResize);
    };
  }, [preloaded]);

  // Smooth fade-in for the background
  const bgOpacity = useTransform(smoothProgress, [0.0, 0.05, 0.90, 0.96], [0, 1, 1, 0]);

  // Text Animations
  // "Am I eligible..." appears early, stays while cave reveals, fades out just before frame 42 (0.52)
  const amIEligibleOpacity = useTransform(smoothProgress, [0.0, 0.05, 0.45, 0.52], [0, 1, 1, 0]);

  // "OPEN FOR..." starts appearing precisely at frame 42 (0.53)
  const openForOpacity = useTransform(smoothProgress, [0.53, 0.58, 0.85, 0.92], [0, 1, 1, 0]);
  const openForY = useTransform(smoothProgress, [0.53, 0.58, 0.85, 0.92], [30, 0, 0, -30]);

  // Card animations sequentially slide in after OPEN FOR
  const card1Opacity = useTransform(smoothProgress, [0.56, 0.61, 0.85, 0.92], [0, 1, 1, 0]);
  const card1X = useTransform(smoothProgress, [0.56, 0.61, 0.85, 0.92], [-40, 0, 0, -40]);

  const card2Opacity = useTransform(smoothProgress, [0.59, 0.64, 0.85, 0.92], [0, 1, 1, 0]);
  const card2X = useTransform(smoothProgress, [0.59, 0.64, 0.85, 0.92], [-40, 0, 0, -40]);

  const card3Opacity = useTransform(smoothProgress, [0.62, 0.67, 0.85, 0.92], [0, 1, 1, 0]);
  const card3X = useTransform(smoothProgress, [0.62, 0.67, 0.85, 0.92], [40, 0, 0, 40]);

  const card4Opacity = useTransform(smoothProgress, [0.65, 0.70, 0.85, 0.92], [0, 1, 1, 0]);
  const card4X = useTransform(smoothProgress, [0.65, 0.70, 0.85, 0.92], [40, 0, 0, 40]);

  return (
    <section
      ref={containerRef}
      id="eligibility"
      className="relative w-full h-[350vh] bg-[#010101] z-20"
    >
      {/* Sticky container */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-between bg-black">
        
        {/* Scrubbing Video Background Container */}
        <motion.div
          style={{ opacity: bgOpacity }}
          className="absolute inset-0 z-0 select-none pointer-events-none"
        >
          {!preloaded && (
            <img
              src={FIRST_FRAME_URL}
              className="w-full h-full object-cover opacity-60"
              alt="Loading backdrop..."
            />
          )}
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover transition-opacity duration-300"
            style={{ opacity: preloaded ? 0.6 : 0 }}
          />
          {/* Subtle dark overlays to blend the edges */}
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
        </motion.div>

        {/* Centered Static "Am I eligible?" Heading */}
        <motion.div
          style={{ opacity: amIEligibleOpacity }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none px-4 text-center"
        >
          <h2 className="font-garamond text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-normal text-white leading-[1.1] tracking-tight flex flex-col items-center uppercase drop-shadow-2xl gap-1">
            <span className="whitespace-nowrap inline-block">
              <StaggeredFade text="AM I CLEARED" />
            </span>
            <span className="whitespace-nowrap inline-block">
              <StaggeredFade text="TO LAUNCH?" className="text-white/95" delay={0.2} />
            </span>
          </h2>
        </motion.div>

        {/* Foreground Content Layout */}
        <div className="relative z-10 w-full h-full flex flex-col justify-between py-6 md:py-8 px-5 md:px-[6%] select-none">
          
          {/* Top Row: Headings */}
          <div className="w-full text-center relative flex justify-center pt-28 md:pt-32 shrink-0">
            
            {/* OPEN FOR (Mid Scroll) */}
            <motion.div
              style={{ opacity: openForOpacity, y: openForY }}
              className="relative w-full flex flex-col items-center justify-center text-center"
            >
              <span className="text-white/40 text-xs md:text-sm font-mono tracking-[0.35em] uppercase mb-2 md:mb-3 block text-center">
                ELIGIBILITY DETAILS
              </span>
              <div className="flex items-center justify-center font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl uppercase tracking-wider text-white gap-2 sm:gap-3.5 md:gap-5 px-4 text-center">
                <span className="whitespace-nowrap font-normal shrink-0">OPEN FOR</span>
                <span className="inline-flex items-center font-black tracking-widest text-white whitespace-nowrap min-h-[1.3em]">
                  <span>{displayedText}</span>
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
                    className="inline-block text-white/90 font-mono font-light ml-1 text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
                  >
                    |
                  </motion.span>
                </span>
              </div>
            </motion.div>
          </div>

          {/* Bottom Layout: Side-placed Dashboard Cards */}
          <div className="w-full flex flex-col md:flex-row justify-between items-stretch md:items-end gap-3 md:gap-5 mt-auto pb-4 md:pb-6">
            
            {/* Left Side Column */}
            <div className="flex flex-col gap-2.5 md:gap-3.5 w-full md:w-[35%] shrink-0">
              <motion.div
                style={{ opacity: card1Opacity, x: card1X }}
                className="liquid-glass rounded-xl md:rounded-2xl p-3.5 md:p-4.5 hover:shadow-2xl transition-all duration-300 select-text flex flex-col gap-1 md:gap-1.5 group"
              >
                <div className="flex items-center gap-2 md:gap-3">
                  <span className="font-mono text-xs md:text-sm font-medium text-white/30 group-hover:text-white/60 transition-colors duration-300">01</span>
                  <h3 className="font-serif text-base md:text-lg text-white font-normal tracking-wide">Global Talent</h3>
                </div>
                <p className="font-sans text-[11px] md:text-xs text-stone-300/80 leading-snug md:leading-relaxed font-light">
                  Open to all university students, researchers, and early-career developers globally. No geographical limits.
                </p>
              </motion.div>

              <motion.div
                style={{ opacity: card2Opacity, x: card2X }}
                className="liquid-glass rounded-xl md:rounded-2xl p-3.5 md:p-4.5 hover:shadow-2xl transition-all duration-300 select-text flex flex-col gap-1 md:gap-1.5 group"
              >
                <div className="flex items-center gap-2 md:gap-3">
                  <span className="font-mono text-xs md:text-sm font-medium text-white/30 group-hover:text-white/60 transition-colors duration-300">02</span>
                  <h3 className="font-serif text-base md:text-lg text-white font-normal tracking-wide">Team Composition</h3>
                </div>
                <p className="font-sans text-[11px] md:text-xs text-stone-300/80 leading-snug md:leading-relaxed font-light">
                  Participate in teams of 2 to 4 members. Cross-institutional and cross-college team formations are fully allowed.
                </p>
              </motion.div>
            </div>

            <div className="hidden md:block w-[24%] pointer-events-none" />

            {/* Right Side Column */}
            <div className="flex flex-col gap-2.5 md:gap-3.5 w-full md:w-[35%] shrink-0">
              <motion.div
                style={{ opacity: card3Opacity, x: card3X }}
                className="liquid-glass rounded-xl md:rounded-2xl p-3.5 md:p-4.5 hover:shadow-2xl transition-all duration-300 select-text flex flex-col gap-1 md:gap-1.5 group"
              >
                <div className="flex items-center gap-2 md:gap-3">
                  <span className="font-mono text-xs md:text-sm font-medium text-white/30 group-hover:text-white/60 transition-colors duration-300">03</span>
                  <h3 className="font-serif text-base md:text-lg text-white font-normal tracking-wide">Zero Entry Barrier</h3>
                </div>
                <p className="font-sans text-[11px] md:text-xs text-stone-300/80 leading-snug md:leading-relaxed font-light">
                  100% free registration. Qualifier resources and mentorship are fully sponsored.
                </p>
              </motion.div>

              <motion.div
                style={{ opacity: card4Opacity, x: card4X }}
                className="liquid-glass rounded-xl md:rounded-2xl p-3.5 md:p-4.5 hover:shadow-2xl transition-all duration-300 select-text flex flex-col gap-1 md:gap-1.5 group"
              >
                <div className="flex items-center gap-2 md:gap-3">
                  <span className="font-mono text-xs md:text-sm font-medium text-white/30 group-hover:text-white/60 transition-colors duration-300">04</span>
                  <h3 className="font-serif text-base md:text-lg text-white font-normal tracking-wide">Rewards & Perks</h3>
                </div>
                <p className="font-sans text-[11px] md:text-xs text-stone-300/80 leading-snug md:leading-relaxed font-light">
                  Certificates, exclusive goodies, and compete for global recognition.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
