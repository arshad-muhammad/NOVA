"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useMotionValueEvent, useSpring } from "motion/react";
import { Calendar } from "lucide-react";

import { TimelineStep, timelineSteps } from "@/src/constants/timeline";
import { timelineFrames } from "@/src/constants/timelineFrames";

const NUM_FRAMES = 80;
const FIRST_FRAME_URL = timelineFrames[0];

const TimelineCard = ({ step }: { step: TimelineStep }) => (
  <div className="relative p-4 md:p-6 rounded-2xl liquid-glass shadow-2xl shadow-black/20 transition-all duration-500 backdrop-blur-md bg-black/40 border border-white/10">
    <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3 w-full justify-between">
      <span className="font-mono text-xs md:text-sm text-white/40">{step.number}</span>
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
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [preloaded, setPreloaded] = useState(false);
  const lastFrameIndexRef = useRef<number | null>(null);

  // The scroll progress maps precisely to the drawn line tip hitting the center of the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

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
    const loadedImages = timelineFrames.map((url) => {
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
            console.error("Failed to decode timeline frame:", url, err);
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
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
          {!preloaded && (
            <img
              src={FIRST_FRAME_URL}
              className="absolute top-0 left-0 w-full h-full object-cover opacity-30 mix-blend-screen"
              alt="Loading backdrop..."
            />
          )}
          <canvas
            ref={canvasRef}
            className={`absolute top-0 left-0 w-full h-full object-cover opacity-30 mix-blend-screen transition-opacity duration-300 ${
              preloaded ? "opacity-30" : "opacity-0"
            }`}
          />
          {/* Top and bottom gradient fades */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#010101] via-transparent to-[#010101]" />
        </div>
      </div>

      <div className="relative z-10 pt-32 pb-16">
        <div className="text-center mb-16 px-4">
          <p className="font-garamond text-4xl sm:text-6xl md:text-7xl font-normal pb-2 text-center text-white">
            NOVA Timeline
          </p>
          <p className="font-geist font-light text-base sm:text-lg md:text-xl tracking-wide text-center text-white/70 mt-2 max-w-lg mx-auto">
            International Innovation Roadshow & Hackathon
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


