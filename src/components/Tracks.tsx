"use client";

import Link from "next/link";
import { TracksFlowchart } from "./TracksFlowchart";
import { tracksData } from "@/src/constants/tracks";
import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll, useMotionValueEvent } from "framer-motion";
import { tracksFrames } from "@/src/constants/tracksFrames";

const NUM_FRAMES = 80;
const FIRST_FRAME_URL = tracksFrames[0];

export default function Tracks() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [preloaded, setPreloaded] = useState(false);
  const lastFrameIndexRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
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
    const loadedImages = tracksFrames.map((url) => {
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
            console.error("Failed to decode tracks frame:", url, err);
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

  return (
    <section
      id="tracks"
      ref={containerRef}
      className="relative w-full bg-[#010101] xl:h-[300vh]"
    >
      <div className="xl:sticky xl:top-0 w-full min-h-[100dvh] pt-24 xl:pt-28 pb-8 flex flex-col items-center justify-start overflow-hidden bg-[#010101]">
        {/* ── Background Canvas ──────────────────────────────── */}
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen bg-black pointer-events-none">
          {!preloaded && (
            <img
              src={FIRST_FRAME_URL}
              className="w-full h-full object-cover"
              alt="Loading backdrop..."
            />
          )}
          <canvas
            ref={canvasRef}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              preloaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        {/* ── Top Gradient Transition (fixes harsh section cut) ─── */}
        <div className="absolute top-0 left-0 right-0 h-40 sm:h-56 lg:h-72 bg-gradient-to-b from-[#010101] via-[#010101]/80 to-transparent z-0 pointer-events-none" />
        
        {/* ── Bottom Gradient Transition (fixes harsh section cut) ─── */}
        <div className="absolute bottom-0 left-0 right-0 h-40 sm:h-56 lg:h-72 bg-gradient-to-t from-[#010101] via-[#010101]/80 to-transparent z-0 pointer-events-none" />

      {/* ── Starfield ─────────────────────────────────────── */}
      <div
        className="absolute inset-0 opacity-[0.15] pointer-events-none z-0"
        style={{
          backgroundImage: `
            radial-gradient(1px 1px at 20px 40px,#fff,transparent),
            radial-gradient(1px 1px at 80px 120px,#fff,transparent),
            radial-gradient(1px 1px at 150px 60px,#fff,transparent),
            radial-gradient(1px 1px at 220px 180px,#fff,transparent),
            radial-gradient(1.5px 1.5px at 60px 200px,#fff,transparent),
            radial-gradient(1px 1px at 300px 90px,#fff,transparent)
          `,
          backgroundRepeat: "repeat",
          backgroundSize: "340px 240px",
        }}
      />

      {/* ════════════════════════════════════════════
          CENTERED SECTION HEADING
      ════════════════════════════════════════════ */}
      <div className="relative z-10 w-full text-center mb-4 xl:mb-4 mt-4 xl:mt-0">
        <p className="font-garamond text-4xl sm:text-5xl xl:text-5xl font-normal pb-1 text-center text-white">
          Hackathon Tracks
        </p>
        <p className="font-geist font-light text-base sm:text-lg xl:text-base tracking-wide text-center text-white/70 mt-1 max-w-lg mx-auto">
          Choose your path to the Grand Finale
        </p>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 md:px-8 flex flex-col xl:flex-row gap-8 xl:gap-4 items-center">
        
        {/* ════════════════════════════════════════════
            LEFT PANEL  –  Track Grid
        ════════════════════════════════════════════ */}
        <div className="w-full xl:w-[45%] flex flex-col justify-center">

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 xl:gap-4">
            {/* Track A */}
            <TrackCard data={tracksData[0]} className="col-span-1" />
            
            {/* Track B */}
            <TrackCard data={tracksData[1]} className="col-span-1" />
            
            {/* Track C (Spans 2 columns on larger screens) */}
            <TrackCard data={tracksData[2]} className="col-span-1 sm:col-span-2" />
          </div>
        </div>

        {/* ════════════════════════════════════════════
            RIGHT PANEL  –  Flowchart
        ════════════════════════════════════════════ */}
        <div className="w-full xl:w-[55%] flex items-center justify-center min-h-[300px] xl:min-h-[320px]">
          <TracksFlowchart progress={smoothProgress} />
        </div>

      </div>
      </div>
    </section>
  );
}

function TrackCard({ data, className }: { data: any; className?: string }) {
  return (
    <Link href={`/tracks/${data.letter.toLowerCase()}`} className={`block ${className}`}>
      <div
        className="group relative h-full liquid-glass rounded-2xl p-3 lg:p-4 flex flex-col transition-all duration-500 cursor-pointer shadow-lg shadow-black/20 hover:shadow-2xl hover:-translate-y-1"
      >
        {/* Glossy sheen overlay on hover */}
        <div 
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" 
        />

        <div className="flex justify-between items-start mb-1.5 relative z-10">
          <div>
            <span className="block font-mono text-[8px] md:text-[9px] font-bold tracking-[0.28em] text-white uppercase mb-1 transition-colors duration-500 group-hover:text-white">
              {data.label}
            </span>
            <h3 className="font-serif text-lg xl:text-xl text-white mb-1 font-normal tracking-wide text-left">
              {data.title}
            </h3>
          </div>
          
          {/* Glassmorphism Details Pill Button */}
          <div className="px-2.5 py-1 rounded-full font-mono text-[8px] tracking-widest uppercase text-white/70 bg-white/5 border border-white/15 group-hover:border-white/40 group-hover:text-white group-hover:bg-white/10 transition-all duration-300 flex items-center gap-1 shrink-0 ml-3 shadow-sm">
            <span>Details</span>
            <svg className="w-2.5 h-2.5 text-white transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
        
        <div 
          className="w-8 h-[1px] bg-white/20 mb-2 relative z-10 transition-all duration-500 group-hover:w-12 group-hover:bg-white/40 shadow-sm" 
        />
        
        <p 
          className="text-white/70 font-sans text-xs xl:text-[13px] mb-1 leading-relaxed text-left flex-grow relative z-10 transition-colors duration-500 group-hover:text-white"
        >
          {data.description}
        </p>
      </div>
    </Link>
  );
}
