"use client";

import { useRef } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { Calendar } from "lucide-react";

interface TimelineStep {
  number: string;
  tag: string;
  title: string;
  time: string;
  description: string;
}

const timelineSteps: TimelineStep[] = [
  {
    number: "01",
    tag: "✦ SPARK",
    title: "Innovation Challenge",
    time: "Aug 1 - Aug 25, 2026",
    description: "Submit your problem statement, solution idea, and a short pitch video online. Our expert panel will review all submissions and select the most promising ideas to advance.",
  },
  {
    number: "02",
    tag: "✦ ROADSHOW I",
    title: "HACK[AI]THON 2.0",
    time: "August 15, 2026",
    description: "First physical qualifier sprints at VTU Belagavi & HACKNOVA at IIT Tirupati. Compete in intense 24-hour coding marathons.",
  },
  {
    number: "03",
    tag: "✦ ROADSHOW II",
    title: "KVGCE Qualifier",
    time: "September 12, 2026",
    description: "Partner college innovation qualifier rounds hosted at KVGCE campus. Engage in workshops, mentoring sessions, and preliminary judging.",
  },
  {
    number: "04",
    tag: "✦ ROADSHOW III",
    title: "AI Build Sprint",
    time: "October 8, 2026",
    description: "Fast-paced design, UI/UX sprints, and cloud engineering qualifiers. Show off your rapid prototyping skills and architecture planning.",
  },
  {
    number: "05",
    tag: "✦ SELECTION",
    title: "Finalist Screening",
    time: "Late October 2026",
    description: "Evaluations close. Winning roadshow teams secure direct Dubai tickets. Prepare your final pitches and refine your prototypes.",
  },
  {
    number: "06",
    tag: "✦ FINALE",
    title: "Grand Finale Dubai",
    time: "November 21, 2026",
    description: "The ultimate 24-hour innovation hackathon at BITS Pilani Dubai Campus. Present your fully functional solutions to global tech leaders.",
  },
];

const TimelineCard = ({ step }: { step: TimelineStep }) => (
  <div className="relative p-4 md:p-6 rounded-2xl liquid-glass shadow-2xl shadow-black/20 transition-all duration-500 backdrop-blur-md bg-black/40 border border-white/10">
    <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3 w-full justify-between">
      <span className="font-mono text-xs md:text-sm text-white/40">{step.number}</span>
      <span className="font-mono text-[9px] md:text-[10px] tracking-widest uppercase text-violet-400 bg-violet-500/10 px-2 py-1 rounded-full border border-violet-500/20">
        {step.tag}
      </span>
    </div>

    <h3 className="font-serif text-lg md:text-xl text-white mb-1 md:mb-2 leading-tight">
      {step.title}
    </h3>

    <div className="flex items-center gap-1.5 md:gap-2 text-stone-400 font-sans text-[10px] md:text-xs mb-3 md:mb-4">
      <Calendar className="w-3 md:w-3.5 h-3 md:h-3.5 text-pink-400" />
      <span>{step.time}</span>
    </div>
    
    <p className="text-stone-300 text-xs md:text-sm leading-relaxed">
      {step.description}
    </p>
  </div>
);

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // The scroll progress maps precisely to the drawn line tip hitting the center of the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Scrub the video based on scroll progress
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (videoRef.current && videoRef.current.readyState >= 2) {
      const duration = videoRef.current.duration || 10;
      videoRef.current.currentTime = latest * duration;
    }
  });

  // SVG Path for Desktop
  const desktopPathString = `
    M 500,0
    C 500,100 800,100 800,200
    C 800,400 200,400 200,600
    C 200,800 800,800 800,1000
    C 800,1200 200,1200 200,1400
    C 200,1600 800,1600 800,1800
    C 800,2000 200,2000 200,2200
    C 200,2300 500,2300 500,2400
  `;
  const desktopNodePositions = [
    { x: 80, y: (200 / 2400) * 100 },
    { x: 20, y: (600 / 2400) * 100 },
    { x: 80, y: (1000 / 2400) * 100 },
    { x: 20, y: (1400 / 2400) * 100 },
    { x: 80, y: (1800 / 2400) * 100 },
    { x: 20, y: (2200 / 2400) * 100 },
  ];

  // SVG Path for Mobile (narrower curve, on the left side)
  const mobilePathString = `
    M 150,0
    C 150,100 250,100 250,200
    C 250,400 50,400 50,600
    C 50,800 250,800 250,1000
    C 250,1200 50,1200 50,1400
    C 50,1600 250,1600 250,1800
    C 250,2000 50,2000 50,2200
    C 50,2300 150,2300 150,2400
  `;
  const mobileNodePositions = [
    { x: 25, y: (200 / 2400) * 100 },
    { x: 5,  y: (600 / 2400) * 100 },
    { x: 25, y: (1000 / 2400) * 100 },
    { x: 5,  y: (1400 / 2400) * 100 },
    { x: 25, y: (1800 / 2400) * 100 },
    { x: 5,  y: (2200 / 2400) * 100 },
  ];

  return (
    <section id="timeline" className="relative bg-[#010101] text-white min-h-screen pb-32">
      {/* Sticky Background Container */}
      <div className="absolute inset-0 z-0">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <video
            ref={videoRef}
            src="/videos/timeline-scrub.mp4"
            className="absolute top-0 left-0 w-full h-full object-cover opacity-30 mix-blend-screen"
            muted
            playsInline
            preload="auto"
          />
          {/* Top and bottom gradient fades */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#010101] via-transparent to-[#010101]" />
        </div>
      </div>

      <div className="relative z-10 pt-32 pb-16">
        <div className="text-center mb-16 px-4">
          <h2 className="font-serif text-4xl md:text-6xl tracking-wide text-white leading-none uppercase mb-4 drop-shadow-md">
            NOVA Timeline
          </h2>
          <p className="font-mono text-sm tracking-[0.2em] text-violet-400/80 uppercase max-w-xl mx-auto">
            ✦ International Innovation Roadshow & Hackathon
          </p>
        </div>

        {/* Map Container */}
        <div ref={containerRef} className="relative w-full max-w-4xl mx-auto h-[2400px]">
          
          {/* SVG Map Path - Desktop */}
          <div className="absolute inset-0 w-full h-full pointer-events-none hidden md:block">
            <svg 
              className="w-full h-full drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]"
              viewBox="0 0 1000 2400"
              preserveAspectRatio="none"
            >
              <defs>
                <mask id="draw-mask-desktop">
                  <motion.path
                    d={desktopPathString}
                    fill="none"
                    stroke="white"
                    strokeWidth="40"
                    strokeLinecap="round"
                    style={{ pathLength: scrollYProgress }}
                  />
                </mask>
              </defs>
              <path d={desktopPathString} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="4" strokeDasharray="15 15" />
              <path d={desktopPathString} fill="none" stroke="white" strokeWidth="6" strokeDasharray="15 15" mask="url(#draw-mask-desktop)" />
            </svg>
          </div>

          {/* SVG Map Path - Mobile */}
          <div className="absolute inset-0 w-full h-full pointer-events-none block md:hidden">
            <svg 
              className="w-full h-full drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]"
              viewBox="0 0 1000 2400"
              preserveAspectRatio="none"
            >
              <defs>
                <mask id="draw-mask-mobile">
                  <motion.path
                    d={mobilePathString}
                    fill="none"
                    stroke="white"
                    strokeWidth="40"
                    strokeLinecap="round"
                    style={{ pathLength: scrollYProgress }}
                  />
                </mask>
              </defs>
              <path d={mobilePathString} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="4" strokeDasharray="15 15" />
              <path d={mobilePathString} fill="none" stroke="white" strokeWidth="6" strokeDasharray="15 15" mask="url(#draw-mask-mobile)" />
            </svg>
          </div>

          {/* Map Nodes and Static Cards - Desktop */}
          <div className="hidden md:block">
            {timelineSteps.map((step, index) => {
              const pos = desktopNodePositions[index];
              const isRightSide = pos.x > 50;

              return (
                <div 
                  key={`desktop-${index}`}
                  className="absolute flex items-center justify-center pointer-events-none"
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-40% 0px -40% 0px" }}
                    className="relative z-20 w-6 h-6 rounded-full bg-[#010101] border-2 border-white shadow-[0_0_15px_rgba(255,255,255,0.6)] flex items-center justify-center"
                  >
                    <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-40% 0px -40% 0px" }}
                    transition={{ duration: 0.4 }}
                    className={`absolute z-10 w-[320px] pointer-events-auto
                      ${isRightSide ? 'left-12' : 'right-12'}
                    `}
                  >
                    <TimelineCard step={step} />
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Map Nodes and Static Cards - Mobile */}
          <div className="block md:hidden">
            {timelineSteps.map((step, index) => {
              const pos = mobileNodePositions[index];

              return (
                <div 
                  key={`mobile-${index}`}
                  className="absolute w-full flex items-center pointer-events-none"
                  style={{ top: `${pos.y}%`, transform: 'translateY(-50%)' }}
                >
                  {/* Node Dot (Absolutely positioned on the path) */}
                  <div className="absolute" style={{ left: `${pos.x}%`, transform: 'translateX(-50%)' }}>
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-40% 0px -40% 0px" }}
                      className="relative z-20 w-5 h-5 rounded-full bg-[#010101] border-[1.5px] border-white shadow-[0_0_10px_rgba(255,255,255,0.6)] flex items-center justify-center"
                    >
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    </motion.div>
                  </div>

                  {/* Card (Side-by-side layout: anchored closer to the node) */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40% 0px -40% 0px" }}
                    transition={{ duration: 0.4 }}
                    className={`absolute z-10 w-[65%] max-w-[280px] pointer-events-auto ${
                      index % 2 === 0 ? "right-[5%]" : "left-[12%]"
                    }`}
                  >
                    <TimelineCard step={step} />
                  </motion.div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}


