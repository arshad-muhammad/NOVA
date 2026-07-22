"use client";

import { motion, useScroll, useMotionValueEvent, useTransform, MotionValue, useMotionTemplate, useSpring } from "framer-motion";
import { useRef, useState } from "react";

import { steps } from "@/src/constants/qualification";

export default function Qualification() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Apply a spring for buttery smooth interpolation of video scrubbing and text animations
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 20,
    restDelta: 0.001
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (videoRef.current && !isNaN(videoRef.current.duration)) {
      videoRef.current.currentTime = latest * videoRef.current.duration;
    }
  });

  return (
    <section
      id="qualification"
      ref={containerRef}
      className="relative w-full bg-[#010101] h-[400vh]"
    >
      <div className="sticky top-0 w-full min-h-[100dvh] h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-[#010101]">
        {/* ── Background Video ────────── */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            src="https://res.cloudinary.com/dkqm6vhzy/video/upload/v1784716583/qualify_out_jsqwsy.mp4"
            className="w-full h-full object-cover brightness-50"
            playsInline
            muted
            preload="auto"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
        </div>

        {/* ── Top/Bottom Gradient Transitions ─── */}
        <div className="absolute top-0 left-0 right-0 h-40 md:h-64 bg-gradient-to-b from-[#010101] via-[#010101]/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-[30vh] md:h-[20vh] bg-gradient-to-t from-[#010101] via-[#010101]/90 to-transparent z-10 pointer-events-none" />

        {/* ── Text Scene ─────────────────────────────── */}
        <div className="absolute inset-0 z-20 overflow-hidden">
          {steps.map((step, i) => (
            <StepText key={i} step={step} index={i} scrollYProgress={smoothProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StepText({
  step,
  index,
  scrollYProgress,
}: {
  step: any;
  index: number;
  scrollYProgress: MotionValue<number>;
}) {
  // We space the 4 steps evenly across the scroll timeline, ensuring all values stay within [0, 1]
  // index 0 -> peak: 0.1, start: 0.0, end: 0.4
  // index 3 -> peak: 0.7, start: 0.6, end: 1.0
  const peak = 0.1 + index * 0.2;
  const start = peak - 0.1; // When it starts appearing
  const end = peak + 0.3; // When it fully disappears into the distance

  // Scale: Starts slightly larger, hits 1.0 (sharp) at peak, then shrinks to simulate moving into the background
  const scale = useTransform(scrollYProgress, [start, peak, peak + 0.15, end], [1.1, 1, 0.7, 0.5]);

  // Opacity: Fades in, stays partially visible while shrinking, then fades completely out
  const opacity = useTransform(scrollYProgress, [start, peak, peak + 0.15, end], [0, 1, 0.4, 0]);

  // Blur: Blurred initially, perfectly sharp at peak, then blurs as it shrinks away
  const blurRaw = useTransform(scrollYProgress, [start, peak, peak + 0.15, end], [10, 0, 5, 15]);
  const filter = useMotionTemplate`blur(${blurRaw}px)`;

  // Position logic: Alternates left and right of the astronaut
  const isLeft = index % 2 === 0;
  
  // Tailwind classes for positioning:
  // We use `left-1/4` (25% from left) for even indices, and `right-1/4` (25% from right) for odd indices.
  // This keeps them static on the screen while the astronaut sits in the center (50%).
  const xPositionClass = isLeft ? "left-[5%] md:left-[15%] lg:left-[20%]" : "right-[5%] md:right-[15%] lg:right-[20%]";

  return (
    <div className={`absolute top-1/2 -translate-y-1/2 ${xPositionClass} pointer-events-none z-20 w-[90%] md:w-[400px] lg:w-[500px]`}>
      <motion.div
        initial={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
        style={{ opacity, scale, filter }}
        className={`flex flex-col ${isLeft ? "items-start text-left" : "items-end text-right"} will-change-transform`}
      >
        <div className="font-mono text-xl md:text-3xl lg:text-4xl text-white/40 tracking-[0.1em] mb-2 md:mb-4 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
          {step.num}
        </div>
        <div className="font-serif font-black text-4xl md:text-6xl lg:text-7xl text-white uppercase tracking-tighter leading-none py-1 drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]">
          {step.text}
        </div>
      </motion.div>
    </div>
  );
}
