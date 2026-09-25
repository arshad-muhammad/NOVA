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
  // Count from 0 to 100,000, finishing exactly at frame 70
  const TARGET_FRAME = 70;
  const finishProgress = TARGET_FRAME / NUM_FRAMES;
  
  const prizeNumber = useTransform(
    smoothProgress, 
    [0, finishProgress], 
    [0, 100000]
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

        {/* Overlay Gradients for depth and blending */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#010101] via-transparent to-[#010101] z-10 pointer-events-none opacity-80" />
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply z-10 pointer-events-none" />

        {/* Title & Counter */}
        <div className="relative z-20 flex flex-col items-center text-center px-6">
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white/90 tracking-wide mb-8 sm:mb-12">
            The Reward
          </h2>
          
          <div className="flex items-center justify-center">
            <span className="font-sans text-5xl sm:text-6xl md:text-[90px] lg:text-[120px] font-light text-white/70 mr-2 sm:mr-6 drop-shadow-xl -mt-4 sm:-mt-8">
              ₹
            </span>
            <motion.h3 className="font-serif text-7xl sm:text-8xl md:text-[150px] lg:text-[200px] font-light text-white leading-[0.9] tracking-tighter tabular-nums drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
              {formattedPrize}
            </motion.h3>
          </div>
          
          <p className="font-mono text-white/80 text-xs sm:text-sm md:text-base lg:text-lg font-semibold tracking-[0.4em] md:tracking-[0.5em] uppercase mt-12 sm:mt-16 drop-shadow-xl">
            Prize Pool
          </p>
        </div>

      </div>
    </section>
  );
}
