"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from "motion/react";
import { prizeFrames } from "@/src/constants/prizeFrames";

const NUM_FRAMES = 91;

export default function PrizePool() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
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

  // Preload and pre-decode all frames on mount
  useEffect(() => {
    const loadedImages = prizeFrames.map((url) => {
      const img = new Image();
      img.src = url;
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
      return img;
    });
    imagesRef.current = loadedImages;
  }, []);

  const renderFrame = (progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const frameIndex = Math.min(
      NUM_FRAMES - 1,
      Math.max(0, Math.floor(progress * NUM_FRAMES))
    );

    if (frameIndex === lastFrameIndexRef.current) return;

    const img = imagesRef.current[frameIndex];
    if (img && img.complete && img.naturalHeight !== 0) {
      // Draw preserving aspect ratio
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;
      
      let drawWidth = canvas.width;
      let drawHeight = canvas.height;
      let drawX = 0;
      let drawY = 0;

      if (imgRatio > canvasRatio) {
        drawWidth = canvas.height * imgRatio;
        drawX = (canvas.width - drawWidth) / 2;
      } else {
        drawHeight = canvas.width / imgRatio;
        drawY = (canvas.height - drawHeight) / 2;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
      lastFrameIndexRef.current = frameIndex;
    }
  };

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = canvas.clientWidth * (typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1);
      canvas.height = canvas.clientHeight * (typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1);
      lastFrameIndexRef.current = null;
      renderFrame(smoothProgress.get());
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    renderFrame(latest);
  });

  // Calculate prize pool number based on scroll progress
  // Count from 0 to 100,000 with dynamic pacing:
  // It slows down noticeably around frame 20 and frame 40 to build anticipation.
  const prizeNumber = useTransform(
    smoothProgress, 
    [
      0, 
      18 / NUM_FRAMES, 
      20 / NUM_FRAMES, 
      25 / NUM_FRAMES, 
      38 / NUM_FRAMES, 
      40 / NUM_FRAMES, 
      45 / NUM_FRAMES, 
      70 / NUM_FRAMES
    ], 
    [
      0,          // Start
      30000,      // Fast climb to 30k
      35000,      // Hit frame 20
      38000,      // Slow crawl to 38k (slows down at 20)
      65000,      // Fast climb to 65k
      70000,      // Hit frame 40
      73000,      // Slow crawl to 73k (slows down at 40)
      100000      // Normal climb to finish at frame 70
    ]
  );
  
  const formattedPrize = useTransform(prizeNumber, (latest) => 
    Math.round(latest).toLocaleString()
  );

  return (
    <section ref={containerRef} id="prizes" className="relative w-full bg-[#010101] z-20 h-[250vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center">
        
        {/* Canvas Background */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-70"
        />

        {/* Overlay Gradients for cinematic depth */}
        {/* Top/Bottom shadow */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#010101] via-transparent to-[#010101] z-10 pointer-events-none opacity-90" />
        {/* Edge vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#010101_100%)] z-10 pointer-events-none opacity-60 mix-blend-multiply" />
        {/* Subtle center spotlight to lift typography */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[40vh] bg-white/5 blur-[120px] rounded-full z-10 pointer-events-none" />

        {/* Text Composition */}
        <div className="relative z-20 flex flex-col items-center text-center px-6">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-light text-white/90 tracking-wide mb-4 sm:mb-6 drop-shadow-lg">
            The Reward
          </h2>
          
          <div className="flex items-baseline justify-center gap-1 sm:gap-3">
            <span className="font-serif text-5xl sm:text-6xl md:text-[100px] lg:text-[130px] font-light text-white/80 drop-shadow-xl translate-y-[-0.05em]">
              ₹
            </span>
            <motion.h3 className="font-serif text-6xl sm:text-7xl md:text-[120px] lg:text-[160px] font-normal text-white leading-none tracking-tight tabular-nums drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
              {formattedPrize}
            </motion.h3>
          </div>
          
          <p className="font-sans text-white/60 text-[10px] sm:text-xs md:text-sm font-medium tracking-[0.5em] uppercase mt-6 sm:mt-8 drop-shadow-md">
            Prize Pool
          </p>
        </div>
      </div>
    </section>
  );
}
