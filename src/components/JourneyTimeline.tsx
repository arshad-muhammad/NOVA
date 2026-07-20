"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { Calendar, Compass } from "lucide-react";

// Types for the timeline steps
interface TimelineStep {
  number: string;
  tag: string;
  title: string;
  time: string;
  description: string;
}

// 6 Timeline nodes details reflecting the actual NOVA Roadmap
const timelineSteps: TimelineStep[] = [
  {
    number: "01",
    tag: "✦ SPARK",
    title: "Innovation Challenge",
    time: "Aug 1 - Aug 25, 2026",
    description: "Submit your problem statement, solution idea, and a short pitch video online.",
  },
  {
    number: "02",
    tag: "✦ ROADSHOW I",
    title: "HACK[AI]THON 2.0",
    time: "August 15, 2026",
    description: "First physical qualifier sprints at VTU Belagavi & HACKNOVA at IIT Tirupati.",
  },
  {
    number: "03",
    tag: "✦ ROADSHOW II",
    title: "KVGCE Qualifier",
    time: "September 12, 2026",
    description: "Partner college innovation qualifier rounds hosted at KVGCE campus.",
  },
  {
    number: "04",
    tag: "✦ ROADSHOW III",
    title: "AI Build Sprint",
    time: "October 8, 2026",
    description: "Fast-paced design, UI/UX sprints, and cloud engineering qualifiers.",
  },
  {
    number: "05",
    tag: "✦ SELECTION",
    title: "Finalist Screening",
    time: "Late October 2026",
    description: "Evaluations close. Winning roadshow teams secure direct Dubai tickets.",
  },
  {
    number: "06",
    tag: "✦ FINALE",
    title: "Grand Finale Dubai",
    time: "November 21, 2026",
    description: "The ultimate 24-hour innovation hackathon at BITS Pilani Dubai Campus.",
  },
];

// Custom Lock/Unlock SVG Icon for the Grand Finale card
const LockIcon = ({ isActive }: { isActive: boolean }) => {
  return (
    <div className={`flex items-center justify-center p-1 rounded-full transition-colors duration-500 ${
      isActive ? "bg-pink-500/20 text-pink-400" : "bg-white/5 text-white/30"
    }`}>
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-3.5 h-3.5"
      >
        {/* Shackle */}
        <motion.path
          d="M7 11V7a5 5 0 0 1 10 0v4"
          animate={isActive ? { y: -3, rotate: 16, originX: "16px", originY: "11px" } : { y: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 14 }}
        />
        {/* Body */}
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" fill="currentColor" fillOpacity={isActive ? 0.2 : 0} />
        <circle cx="12" cy="16" r="1.5" fill="currentColor" />
      </svg>
    </div>
  );
};

export default function JourneyTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);
  const totalFrames = 60;

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const clientWidthRef = useRef(0);

  // Balanced Node percentages
  const percentages = [12, 27.2, 42.4, 57.6, 72.8, 88];

  // Track the vertical scroll of the parent container
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Preload all 60 astronaut image frames into memory for instant zero-lag rendering
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      const numStr = String(i).padStart(3, "0");
      img.src = `https://res.cloudinary.com/dlxuxd0zc/image/upload/f_auto,q_auto/nova/astronaut/frame_${numStr}.jpg`;
      img.onload = () => {
        if (i === 0 || i === currentFrameRef.current) {
          renderCanvasFrame(currentFrameRef.current);
        }
      };
      loadedImages.push(img);
    }
    imagesRef.current = loadedImages;
  }, []);

  // Canvas frame drawing helper with cover aspect ratio
  const renderCanvasFrame = (frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[frameIdx];
    if (!img || !img.complete) return;

    const width = canvas.width;
    const height = canvas.height;

    const hRatio = width / img.width;
    const vRatio = height / img.height;
    const ratio = Math.max(hRatio, vRatio);

    const centerShiftX = (width - img.width * ratio) / 2;
    const centerShiftY = (height - img.height * ratio) / 2;

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShiftX,
      centerShiftY,
      img.width * ratio,
      img.height * ratio
    );
  };

  // Canvas viewport sizing listener
  useEffect(() => {
    const resizeCanvas = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        renderCanvasFrame(currentFrameRef.current);
      }
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  // Instantaneous 120fps Frame Scrubber on Scroll
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const frameIdx = Math.min(totalFrames - 1, Math.max(0, Math.floor(latest * totalFrames)));
    if (frameIdx !== currentFrameRef.current) {
      currentFrameRef.current = frameIdx;
      renderCanvasFrame(frameIdx);
    }
  });

  // Fade out scroll hint
  const hintOpacity = useTransform(scrollYProgress, [0, 0.15], [0.6, 0]);

  // Native GPU-accelerated keyframe interpolation for orb X & Y along the wavy curve
  const nodeYPositions = [170, 205, 135, 205, 135, 170];
  const nodeXPixels = [168, 380, 593, 806, 1019, 1232];

  const orbX = useTransform(
    scrollYProgress,
    [0.05, 0.21, 0.37, 0.53, 0.69, 0.85],
    nodeXPixels
  );
  const orbY = useTransform(
    scrollYProgress,
    [0.05, 0.21, 0.37, 0.53, 0.69, 0.85],
    nodeYPositions
  );

  // Measure container width once on mount & resize (prevents layout thrashing)
  useEffect(() => {
    const updateContainerWidth = () => {
      if (scrollContainerRef.current) {
        clientWidthRef.current = scrollContainerRef.current.clientWidth;
      }
    };

    updateContainerWidth();
    window.addEventListener("resize", updateContainerWidth);
    return () => window.removeEventListener("resize", updateContainerWidth);
  }, []);

  // Lightweight index tracker without DOM layout thrashing on scroll
  useMotionValueEvent(scrollYProgress, "change", (latestProgress) => {
    // Map scroll progress to 0..5 index
    const closestIdx = Math.min(5, Math.max(0, Math.floor(latestProgress * 6)));

    if (closestIdx !== activeIndexRef.current) {
      activeIndexRef.current = closestIdx;
      setActiveIndex(closestIdx);

      // Smooth scroll container horizontally on mobile/tablet ONLY when step changes
      const container = scrollContainerRef.current;
      if (container && clientWidthRef.current && clientWidthRef.current < 1400) {
        const mascotX = nodeXPixels[closestIdx];
        const targetScrollLeft = mascotX - clientWidthRef.current / 2;
        container.scrollTo({ left: targetScrollLeft, behavior: "smooth" });
      }
    }
  });

  return (
    <section 
      ref={sectionRef} 
      className="relative h-[200vh] bg-[#010101] text-white"
    >
      {/* Self-contained style tag to hide scrollbars */}
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Sticky viewport container */}
      <div className="sticky top-0 w-full h-screen overflow-hidden pt-24 sm:pt-28 md:pt-32 pb-8 flex flex-col justify-between">
        
        {/* Background Astronaut Image Sequence Canvas */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover opacity-80 transition-opacity duration-300"
          />
          {/* Light ambient gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#010101]/90 via-[#010101]/25 to-[#010101]/95 z-10" />
        </div>
        
        {/* Header */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 text-center flex flex-col items-center justify-center select-none pt-4 sm:pt-6">
          <h2 className="font-garamond text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-white leading-none uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            NOVA Journey
          </h2>
          <p className="font-geist font-normal text-xs sm:text-sm md:text-base tracking-[0.25em] text-white/90 mt-3 uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            International Innovation Roadshow & Hackathon
          </p>
        </div>

        {/* Central Canvas Container */}
        <div 
          ref={scrollContainerRef}
          className="w-full overflow-x-auto no-scrollbar relative py-2"
        >
          {/* Timeline canvas wrapper */}
          <div className="relative w-[1400px] h-[340px] mx-auto select-none">
            
            {/* Background Wavy Track Line & Active Path */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible" viewBox="0 0 1400 340" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M 120 170 C 240 170, 300 205, 380 205 C 460 205, 510 135, 593 135 C 670 135, 730 205, 806 205 C 880 205, 940 135, 1019 135 C 1100 135, 1170 170, 1232 170 L 1280 170"
                stroke="rgba(255, 255, 255, 0.12)"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              <motion.path
                d="M 120 170 C 240 170, 300 205, 380 205 C 460 205, 510 135, 593 135 C 670 135, 730 205, 806 205 C 880 205, 940 135, 1019 135 C 1100 135, 1170 170, 1232 170 L 1280 170"
                stroke="url(#wavyGradient)"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
                style={{ pathLength: scrollYProgress }}
                className="filter drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]"
              />
              <defs>
                <linearGradient id="wavyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#a841f7" />
                  <stop offset="50%" stopColor="#d946ef" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
            </svg>

            {/* Timeline Node Dots */}
            {percentages.map((pct, idx) => {
              const nodeY = nodeYPositions[idx];
              const isPassed = idx <= activeIndex;
              const isCurrent = idx === activeIndex;

              return (
                <div
                  key={idx}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                  style={{ left: `${pct}%`, top: `${nodeY}px` }}
                >
                  <div className="relative flex items-center justify-center">
                    {isCurrent && (
                      <div className="absolute w-5 h-5 rounded-full bg-purple-500/40 border border-purple-400/30 animate-ping" />
                    )}
                    <motion.div
                      animate={{
                        scale: isCurrent ? 1.35 : isPassed ? 1.1 : 0.9,
                        backgroundColor: isCurrent ? "#a841f7" : isPassed ? "#7c3aed" : "#18181b",
                        borderColor: isCurrent ? "#ffffff" : isPassed ? "#c084fc" : "rgba(255,255,255,0.2)",
                      }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="w-3.5 h-3.5 rounded-full border-2 transform-gpu"
                    />
                  </div>
                </div>
              );
            })}

            {/* Pulsing Tracker Circle Node traveling along the Wavy Path */}
            <motion.div
              style={{
                left: orbX,
                top: orbY,
              }}
              className="absolute z-30 flex items-center justify-center pointer-events-none transform-gpu will-change-transform -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative flex items-center justify-center">
                {/* Ambient pulse ring */}
                <div className="absolute w-7 h-7 rounded-full bg-purple-500/30 border border-purple-400/40 animate-ping" />
                
                {/* Core Glowing Orb */}
                <div className="w-4.5 h-4.5 rounded-full bg-gradient-to-tr from-purple-500 via-fuchsia-400 to-white border-2 border-white shadow-[0_0_18px_rgba(168,85,247,0.85)]" />
              </div>
            </motion.div>

            {/* Timeline Cards */}
            {timelineSteps.map((step, idx) => {
              const isAbove = idx === 0 || idx === 2 || idx === 4;
              const isActive = idx === activeIndex;
              const isLast = idx === timelineSteps.length - 1;

              // Card vertical position matching nodeYPositions exactly
              const cardYStyle = isAbove
                ? { bottom: `${340 - nodeYPositions[idx] + 18}px` }
                : { top: `${nodeYPositions[idx] + 18}px` };

              return (
                <div
                  key={idx}
                  className="absolute -translate-x-1/2"
                  style={{
                    left: `${percentages[idx]}%`,
                    ...cardYStyle,
                  }}
                >
                  <motion.div
                    animate={{
                      scale: isActive ? 1.03 : 0.95,
                      y: isActive ? 0 : (isAbove ? -4 : 4),
                    }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="w-[210px] h-[140px] p-[18px] select-text relative group transition-shadow duration-300 transform-gpu"
                    style={{
                      filter: isActive ? "drop-shadow(0 8px 24px rgba(168, 85, 247, 0.15))" : "none",
                    }}
                  >
                    {/* Layered High-Tech HUD SVG Background Cutout */}
                    <div className="absolute inset-0 z-0 pointer-events-none">
                      <svg className="w-full h-full overflow-visible" viewBox="0 0 210 140" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <motion.path
                          d="M 20 0 L 80 0 L 84 3 L 126 3 L 130 0 L 190 0 A 20 20 0 0 1 210 20 L 210 120 L 195 140 L 15 140 L 0 120 L 0 20 A 20 20 0 0 1 20 0 Z"
                          animate={{
                            fill: isActive ? "rgba(20, 16, 32, 0.92)" : "rgba(10, 10, 12, 0.75)",
                            stroke: isActive ? "rgba(168, 85, 247, 0.45)" : "rgba(255, 255, 255, 0.12)",
                          }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                          strokeWidth="1.2"
                        />
                        
                        {/* Micro-detailing notches & line accents */}
                        <motion.path
                          d="M 25 7 L 75 7"
                          animate={{
                            stroke: isActive ? "rgba(168, 85, 247, 0.3)" : "rgba(255, 255, 255, 0.08)",
                          }}
                          transition={{ duration: 0.35 }}
                          strokeWidth="1"
                        />
                        <motion.path
                          d="M 135 7 L 185 7"
                          animate={{
                            stroke: isActive ? "rgba(168, 85, 247, 0.3)" : "rgba(255, 255, 255, 0.08)",
                          }}
                          transition={{ duration: 0.35 }}
                          strokeWidth="1"
                        />
                      </svg>
                    </div>

                    {/* Content Layer */}
                    <div className="relative z-10 flex flex-col justify-between h-full w-full">
                      {/* Top Row: Number & Tag */}
                      <div className="flex items-center justify-between w-full">
                        <span className={`font-garamond text-base font-normal leading-none ${isActive ? "text-purple-300" : "text-white/50"}`}>
                          {step.number}
                        </span>
                        <span className={`font-geist text-[8.5px] tracking-wider uppercase font-light leading-none ${isActive ? "text-purple-300/90" : "text-white/40"}`}>
                          {step.tag}
                        </span>
                      </div>

                      {/* Middle: Title & Description */}
                      <div className="flex flex-col gap-1 my-1">
                        <h3 className={`font-garamond text-[15px] font-normal leading-snug ${isActive ? "text-white" : "text-white/85"}`}>
                          {step.title}
                        </h3>
                        <p className={`font-geist font-light text-[10.5px] leading-relaxed line-clamp-2 ${isActive ? "text-white/80" : "text-white/55"}`}>
                          {step.description}
                        </p>
                      </div>

                      {/* Bottom Utility Row */}
                      <div className="flex items-center justify-between w-full mt-0.5">
                        {/* Timestamp Container */}
                        <div className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border transition-colors duration-300 ${
                          isActive 
                            ? "bg-purple-950/30 border-purple-500/25 text-purple-300/90 font-light" 
                            : "bg-white/5 border-white/5 text-white/45"
                        }`}>
                          <Calendar className={`w-2.5 h-2.5 ${isActive ? "text-purple-400/80" : "text-white/35"}`} />
                          <span className="font-geist text-[9px] tracking-wide">
                            {step.time}
                          </span>
                        </div>

                        {/* Lock Status (only on last card) */}
                        {isLast && (
                          <div className={`flex items-center justify-center rounded-full border transition-colors duration-300 ${
                            isActive
                              ? "bg-purple-500/15 border-purple-500/30 text-purple-300 px-2 py-0.5"
                              : "bg-white/5 border-white/5 text-white/30 px-2 py-0.5"
                          }`}>
                            <LockIcon isActive={isActive} />
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}

          </div>
        </div>

        {/* Scroll Hint */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="flex flex-col items-center justify-center gap-1.5 select-none"
        >
          <span className="font-geist text-[9px] tracking-[0.25em] text-white/50 uppercase font-light">
            Scroll Down to Travel
          </span>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="text-purple-400/80 w-3.5 h-3.5"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <polyline points="19 12 12 19 5 12" />
            </svg>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
