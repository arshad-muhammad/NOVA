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
  const [activeIndex, setActiveIndex] = useState(0);

  // Balanced Node percentages
  const percentages = [12, 27.2, 42.4, 57.6, 72.8, 88];

  // Track the vertical scroll of the 250vh parent container
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Fade out scroll hint
  const hintOpacity = useTransform(scrollYProgress, [0, 0.15], [0.6, 0]);

  // Stepped mascot percentage mapping function
  const getMascotPercentage = (linearProgress: number): number => {
    const stepsCount = 6;
    const segment = 1 / (stepsCount - 1);
    const idx = Math.floor(linearProgress / segment);
    if (idx >= stepsCount - 1) return percentages[stepsCount - 1];
    const local = (linearProgress - idx * segment) / segment;

    // Dwell (pause) at node for first 35% and last 35% of the scroll track segment.
    // Transition quickly over the middle 30% gap using a smoothstep curve.
    let t = 0;
    if (local < 0.35) {
      t = 0;
    } else if (local > 0.65) {
      t = 1;
    } else {
      const factor = (local - 0.35) / 0.30;
      t = factor * factor * (3 - 2 * factor);
    }
    return percentages[idx] + t * (percentages[idx + 1] - percentages[idx]);
  };

  // Bind mascot percentage position
  const mascotPercent = useTransform(scrollYProgress, (latest: number) => {
    const travelProgress = latest < 0.05
      ? 0
      : latest > 0.85
        ? 1
        : (latest - 0.05) / 0.80;
    return getMascotPercentage(travelProgress);
  });

  // Bind active progress line width (from 12% to mascot percent)
  const progressWidth = useTransform(mascotPercent, (latest: number) => {
    return `${Math.max(0, latest - 12)}%`;
  });

  // Scroll listener to update active card index and auto-scroll viewport on mobile/tablet
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const travelProgress = latest < 0.05
      ? 0
      : latest > 0.85
        ? 1
        : (latest - 0.05) / 0.80;
    const pct = getMascotPercentage(travelProgress);
    
    // Find closest node index
    const index = percentages.reduce((closestIdx, val, currentIdx) => {
      return Math.abs(val - pct) < Math.abs(percentages[closestIdx] - pct)
        ? currentIdx
        : closestIdx;
    }, 0);

    if (index !== activeIndex) {
      setActiveIndex(index);
    }

    // Centering the active node / mascot on mobile/tablet viewports
    const container = scrollContainerRef.current;
    if (container) {
      const mascotX = (pct / 100) * 1400; // Mascot pixel offset on the canvas
      const containerWidth = container.clientWidth;
      const targetScrollLeft = mascotX - containerWidth / 2;
      container.scrollLeft = targetScrollLeft;
    }
  });

  // Initial horizontal alignment on mount
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      const initialPct = getMascotPercentage(0);
      const mascotX = (initialPct / 100) * 1400;
      const containerWidth = container.clientWidth;
      container.scrollLeft = mascotX - containerWidth / 2;
    }
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative h-[250vh] bg-[#010101] text-white"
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
      <div className="sticky top-0 w-full h-screen overflow-hidden pt-28 lg:pt-32 pb-8 flex flex-col justify-between">
        
        {/* Header */}
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 select-none">
          <h2 className="font-serif text-4xl md:text-5xl tracking-wide text-white leading-none uppercase">
            NOVA Journey
          </h2>
          <p className="font-mono text-[9px] tracking-[0.25em] text-violet-400/80 mt-2 uppercase">
            ✦ International Innovation Roadshow & Hackathon
          </p>
        </div>

        {/* Central Canvas Container */}
        <div 
          ref={scrollContainerRef}
          className="w-full overflow-x-auto no-scrollbar relative py-2"
        >
          {/* Timeline canvas wrapper */}
          <div className="relative w-[1400px] h-[320px] mx-auto select-none">
            
            {/* Background Track Line */}
            <div className="absolute top-1/2 left-[12%] right-[12%] h-[2px] bg-white/10 -translate-y-1/2" />

            {/* Active Progress Line */}
            <motion.div
              style={{ width: progressWidth }}
              className="absolute top-1/2 left-[12%] h-[3px] bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 -translate-y-1/2 rounded-full z-10 shadow-[0_0_8px_rgba(168,85,247,0.5)]"
            />

            {/* Timeline Node Dots */}
            {percentages.map((pct, idx) => {
              const isPassed = idx <= activeIndex;
              const isCurrent = idx === activeIndex;

              return (
                <div
                  key={idx}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                  style={{ left: `${pct}%`, top: '50%' }}
                >
                  <div className="relative flex items-center justify-center">
                    {isCurrent && (
                      <div className="absolute w-5 h-5 rounded-full bg-pink-500/30 border border-pink-500/20 animate-ping" />
                    )}
                    <motion.div
                      animate={{
                        scale: isCurrent ? 1.4 : isPassed ? 1.15 : 0.9,
                        backgroundColor: isCurrent ? "#f472b6" : isPassed ? "#8b5cf6" : "#1c1917",
                        borderColor: isCurrent ? "#f472b6" : isPassed ? "#a78bfa" : "rgba(255,255,255,0.15)",
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="w-3.5 h-3.5 rounded-full border-2"
                    />
                  </div>
                </div>
              );
            })}

            {/* Mascot Dweller */}
            <motion.div
              style={{
                left: useTransform(mascotPercent, (v) => `${v}%`),
                top: "50%",
                x: "-50%",
                y: "-50%",
              }}
              className="absolute z-30 w-14 h-14"
            >
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                className="w-full h-full relative"
              >
                {/* Outer pink/violet pulsing glow */}
                <div className="absolute inset-0 rounded-full bg-pink-500/15 border border-violet-500/25 animate-pulse" />
                
                {/* Cute Detailed Robot SVG */}
                <svg className="w-full h-full relative z-10" viewBox="0 0 64 64" fill="none">
                  {/* Antenna */}
                  <line x1="32" y1="16" x2="32" y2="9" stroke="#ec4899" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="32" cy="8" r="3.5" fill="#f472b6" className="animate-pulse" />
                  
                  {/* Lavender Ears */}
                  <rect x="14" y="21" width="4" height="8" rx="2" fill="#c084fc" />
                  <rect x="46" y="21" width="4" height="8" rx="2" fill="#c084fc" />

                  {/* Head Casing */}
                  <rect x="18" y="15" width="28" height="20" rx="6" fill="#1e1b4b" stroke="#6366f1" strokeWidth="1.5" />
                  
                  {/* Face Screen */}
                  <rect x="22" y="19" width="20" height="12" rx="3.5" fill="#0f0e26" />
                  
                  {/* Rosy Cheeks */}
                  <ellipse cx="25" cy="27" rx="1.5" ry="1" fill="#fda4af" />
                  <ellipse cx="39" cy="27" rx="1.5" ry="1" fill="#fda4af" />

                  {/* Smiling Cyan Eyes */}
                  <path d="M26 23 C26.5 22.2, 28.5 22.2, 29 23" stroke="#22d3ee" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M35 23 C35.5 22.2, 37.5 22.2, 38 23" stroke="#22d3ee" strokeWidth="1.8" strokeLinecap="round" />

                  {/* Body Casing */}
                  <rect x="22" y="37" width="20" height="13" rx="4" fill="#1e1b4b" stroke="#6366f1" strokeWidth="1.5" />
                  <circle cx="28" cy="43" r="1.5" fill="#a78bfa" />
                  <circle cx="36" cy="43" r="1.5" fill="#f472b6" />

                  {/* Fire Jet Exhaust Flame */}
                  <motion.path
                    d="M28 50 L32 61 L36 50 Z"
                    fill="url(#fireGradient)"
                    animate={{
                      scaleY: [1, 1.25, 0.95, 1.15, 1],
                      scaleX: [1, 0.9, 1.1, 0.95, 1],
                      y: [0, 1, -0.5, 0.5, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.6,
                      ease: "easeInOut"
                    }}
                    style={{ originX: "32px", originY: "50px" }}
                  />
                  
                  <defs>
                    <linearGradient id="fireGradient" x1="32" y1="50" x2="32" y2="61" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#ef4444" />
                      <stop offset="50%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#eab308" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>
            </motion.div>

            {/* Timeline Cards */}
            {timelineSteps.map((step, idx) => {
              const isOdd = idx % 2 === 0;
              const isActive = idx === activeIndex;
              const isLast = idx === timelineSteps.length - 1;

              return (
                <div
                  key={idx}
                  className="absolute -translate-x-1/2"
                  style={{
                    left: `${percentages[idx]}%`,
                    ...(isOdd ? { bottom: "55%" } : { top: "55%" }),
                  }}
                >
                  <motion.div
                    animate={{
                      scale: isActive ? 1.04 : 0.96,
                      y: isActive ? 0 : (isOdd ? 5 : -5),
                      color: isActive ? "#1c1917" : "#d6d3d1",
                    }}
                    transition={{ type: "spring", stiffness: 280, damping: 18 }}
                    className={`w-[210px] h-[140px] p-[18px] select-text group relative transition-shadow duration-300`}
                    style={{
                      filter: isActive ? "drop-shadow(0 12px 30px rgba(139, 92, 246, 0.25))" : "none",
                    }}
                  >
                    {/* Layered High-Tech HUD SVG Background */}
                    <div className="absolute inset-0 z-0 pointer-events-none">
                      <svg className="w-full h-full" viewBox="0 0 210 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <motion.path
                          d="M 20 0 L 80 0 L 84 3 L 126 3 L 130 0 L 190 0 A 20 20 0 0 1 210 20 L 210 120 L 195 140 L 15 140 L 0 120 L 0 20 A 20 20 0 0 1 20 0 Z"
                          animate={{
                            fill: isActive ? "#dfdcf5" : "rgba(255, 255, 255, 0.02)",
                            stroke: isActive ? "#a78bfa" : "rgba(255, 255, 255, 0.08)",
                          }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                          strokeWidth="1.2"
                        />
                        
                        {/* Inner white glow / highlight for active state */}
                        {isActive && (
                          <motion.path
                            d="M 21 1.2 L 79 1.2 L 83 3.8 L 127 3.8 L 131 1.2 L 189 1.2 A 18.8 18.8 0 0 1 208.8 20 L 208.8 119 L 194.2 138.8 L 15.8 138.8 L 1.2 119 L 1.2 20 A 18.8 18.8 0 0 1 21 1.2 Z"
                            stroke="rgba(255, 255, 255, 0.6)"
                            strokeWidth="0.8"
                            fill="none"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                          />
                        )}
                        
                        {/* Micro-detailing notches & line accents */}
                        <motion.path
                          d="M 25 7 L 75 7"
                          animate={{
                            stroke: isActive ? "rgba(124, 58, 237, 0.2)" : "rgba(255, 255, 255, 0.12)",
                          }}
                          transition={{ duration: 0.35 }}
                          strokeWidth="1"
                        />
                        <motion.path
                          d="M 135 7 L 185 7"
                          animate={{
                            stroke: isActive ? "rgba(124, 58, 237, 0.2)" : "rgba(255, 255, 255, 0.12)",
                          }}
                          transition={{ duration: 0.35 }}
                          strokeWidth="1"
                        />
                        <motion.circle
                          cx="105"
                          cy="7"
                          r="1.5"
                          animate={{
                            fill: isActive ? "#7c3aed" : "rgba(255, 255, 255, 0.35)",
                          }}
                          transition={{ duration: 0.35 }}
                        />
                      </svg>
                    </div>

                    {/* Content Layer */}
                    <div className="relative z-10 flex flex-col justify-between h-full w-full">
                      {/* Top Row: Number & Tag */}
                      <div className="flex items-center justify-between w-full">
                        <span className={`font-serif text-lg font-bold leading-none ${isActive ? "text-stone-950" : "text-white/60"}`}>
                          {step.number}
                        </span>
                        <span className={`font-mono text-[8px] tracking-wider uppercase leading-none ${isActive ? "text-stone-700 font-bold" : "text-white/40"}`}>
                          {step.tag}
                        </span>
                      </div>

                      {/* Middle: Title & Description */}
                      <div className="flex flex-col gap-1 my-1">
                        <h3 className={`font-serif text-[15px] font-semibold leading-tight ${isActive ? "text-stone-900" : "text-white"}`}>
                          {step.title}
                        </h3>
                        <p className={`font-sans text-[10px] leading-relaxed line-clamp-2 ${isActive ? "text-stone-700" : "text-stone-400"}`}>
                          {step.description}
                        </p>
                      </div>

                      {/* Bottom Utility Row */}
                      <div className="flex items-center justify-between w-full mt-0.5">
                        {/* Timestamp Container */}
                        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-colors duration-300 ${
                          isActive 
                            ? "bg-stone-900/5 border-stone-950/10 text-stone-700 font-medium" 
                            : "bg-white/5 border-white/5 text-stone-400"
                        }`}>
                          <Calendar className={`w-2.5 h-2.5 ${isActive ? "text-stone-600" : "text-white/30"}`} />
                          <span className="font-sans text-[8.5px] tracking-wide">
                            {step.time}
                          </span>
                        </div>

                        {/* Lock Status (only on last card) */}
                        {isLast && (
                          <div className={`flex items-center justify-center rounded-full border transition-colors duration-300 ${
                            isActive
                              ? "bg-pink-500/10 border-pink-500/20 text-pink-500 px-2 py-0.5"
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
          <span className="font-mono text-[8px] tracking-[0.25em] text-white/40 uppercase">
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
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="text-violet-400/70 w-3.5 h-3.5"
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
