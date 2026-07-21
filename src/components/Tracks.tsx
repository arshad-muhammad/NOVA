"use client";

import Link from "next/link";
import { TracksFlowchart } from "./TracksFlowchart";
import { tracksData } from "@/src/constants/tracks";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function Tracks() {
  return (
    <section
      id="tracks"
      className="relative w-full bg-[#010101] min-h-[100dvh] xl:h-[100dvh] py-12 xl:py-4 flex flex-col items-center justify-center overflow-hidden"
    >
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
      <div className="relative z-10 w-full text-center mb-6 xl:mb-8 mt-4 xl:mt-0">
        <h2 className="font-garamond text-3xl sm:text-5xl md:text-6xl font-normal pb-1 text-white drop-shadow-xl">
          Hackathon Tracks
        </h2>
        <p className="font-geist font-light text-[9px] md:text-[10px] tracking-[0.3em] text-white/70 uppercase max-w-lg mx-auto">
          ✦ Choose your path to the Grand Finale ✦
        </p>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 md:px-8 flex flex-col xl:flex-row gap-8 xl:gap-4 items-center">
        
        {/* ════════════════════════════════════════════
            LEFT PANEL  –  Track Grid
        ════════════════════════════════════════════ */}
        <div className="w-full xl:w-[45%] flex flex-col justify-center">

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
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
        <div className="w-full xl:w-[55%] flex items-center justify-center min-h-[400px] xl:min-h-[450px]">
          <TracksFlowchart />
        </div>

      </div>
    </section>
  );
}

function TrackCard({ data, className }: { data: any; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Link href={`/tracks/${data.letter.toLowerCase()}`} className={`block ${className}`} style={{ perspective: "1000px" }}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative h-full bg-white/[0.02] border border-white/[0.08] rounded-2xl p-4 lg:p-5 backdrop-blur-sm flex flex-col transition-colors hover:bg-white/[0.05] hover:border-white/30 cursor-pointer hover:shadow-[0_20px_40px_-15px_rgba(255,255,255,0.05)]"
      >
        {/* Glossy sheen overlay on hover */}
        <div 
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" 
          style={{ transform: "translateZ(1px)" }}
        />

        <div className="flex justify-between items-start mb-2 relative z-10" style={{ transform: "translateZ(40px)" }}>
          <div>
            <span className="block font-mono text-[9px] md:text-[10px] tracking-[0.28em] text-white/30 uppercase mb-1.5 transition-colors duration-500 group-hover:text-white/60">
              {data.label}
            </span>
            <h3 className="font-serif font-bold text-white text-base lg:text-lg drop-shadow-md">
              {data.title}
            </h3>
          </div>
          
          {/* Animated Arrow */}
          <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center bg-white/[0.02] opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:bg-white/[0.1] transition-all duration-500 ease-out shrink-0 ml-4 shadow-[0_0_20px_rgba(255,255,255,0.05)]">
            <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
        
        <div 
          className="w-8 h-[1px] bg-white/20 mb-2 relative z-10 transition-all duration-500 group-hover:w-16 group-hover:bg-white/40 shadow-sm" 
          style={{ transform: "translateZ(30px)" }}
        />
        
        <p 
          className="text-stone-400 text-[11px] leading-relaxed mb-3 flex-grow relative z-10 transition-colors duration-500 group-hover:text-stone-300"
          style={{ transform: "translateZ(30px)" }}
        >
          {data.description}
        </p>
        
        <div 
          className="flex flex-col gap-1.5 mt-auto relative z-10"
          style={{ transform: "translateZ(40px)" }}
        >
          {data.pills.map((pill: string, j: number) => (
            <div
              key={j}
              className="bg-white/[0.04] border border-white/[0.08] rounded-full px-3 py-1.5 text-stone-300 text-[9px] lg:text-[10px] leading-snug transition-all duration-500 group-hover:border-white/20 group-hover:bg-white/[0.08] shadow-[0_4px_10px_rgba(0,0,0,0.1)] group-hover:shadow-[0_10px_20px_rgba(255,255,255,0.05)]"
            >
              {pill}
            </div>
          ))}
        </div>
      </motion.div>
    </Link>
  );
}
