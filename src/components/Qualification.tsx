"use client";

import { motion, useScroll, useMotionValueEvent, useTransform, MotionValue, useMotionTemplate, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";

import { steps } from "@/src/constants/qualification";
import { useIsMobile } from "@/src/hooks/useIsMobile";
import { qualifyFrames } from "@/src/constants/qualifyFrames";
import GrandFinale from "./GrandFinale";

const NUM_FRAMES = 80;
const FIRST_FRAME_URL = qualifyFrames[0];

export default function Qualification() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [preloaded, setPreloaded] = useState(false);
  const lastFrameIndexRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Apply a spring for buttery smooth interpolation of video scrubbing and text animations
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.15,
    restDelta: 0.001
  });

  // Render a specific frame on the canvas based on scroll progress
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
    const loadedImages = qualifyFrames.map((url) => {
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
            console.error("Failed to decode qualify frame:", url, err);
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

  // Fade out background video as we transition into the location showcase
  const videoOpacity = useTransform(smoothProgress, [0.76, 0.84], [1, 0]);
  const bgGlowOpacity = useTransform(smoothProgress, [0.76, 0.84], [0, 1]);
  const bgStarsOpacity = useTransform(smoothProgress, [0.76, 0.84], [0, 0.25]);

  return (
    <section
      id="qualification"
      ref={containerRef}
      className="relative w-full bg-[#010101] h-[400vh] md:h-[800vh]"
    >
      <div className="sticky top-0 w-full min-h-[100dvh] h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-[#010101]">

        {/* ── Ambient Stars (faint stars over the picture) ── */}
        <motion.div
          style={{ 
            opacity: bgStarsOpacity,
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
          className="absolute inset-0 pointer-events-none z-0"
        />

        {/* ── Background Canvas ────────── */}
        <motion.div style={{ opacity: videoOpacity }} className="absolute inset-0 z-0 bg-black">
          {!preloaded && (
            <img
              src={FIRST_FRAME_URL}
              className="w-full h-full object-cover brightness-50"
              alt="Loading backdrop..."
            />
          )}
          <canvas
            ref={canvasRef}
            className={`w-full h-full object-cover brightness-50 transition-opacity duration-300 ${
              preloaded ? "opacity-100" : "opacity-0"
            }`}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
        </motion.div>

        {/* ── Top/Bottom Gradient Transitions ─── */}
        <div className="absolute top-0 left-0 right-0 h-40 md:h-64 bg-gradient-to-b from-[#010101] via-[#010101]/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-[30vh] md:h-[25vh] bg-gradient-to-t from-[#010101] via-[#010101]/90 to-transparent z-10 pointer-events-none" />

        {/* ── Text Scene (all 4 steps vertically) ────────────────── */}
        <div className="absolute inset-0 z-20 overflow-hidden">
          {steps.map((step, i) => (
            <StepText key={i} step={step} index={i} scrollYProgress={smoothProgress} />
          ))}
        </div>

        {/* ── Finale Location Showcase Content ────────────────── */}
        <GrandFinale scrollYProgress={smoothProgress} />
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
  const isMobile = useIsMobile(768);

  // Spacing values for all 4 steps
  const peak = 0.12 + index * 0.18; // 0.12, 0.30, 0.48, 0.66
  const start = peak - 0.12;        // 0.00, 0.18, 0.36, 0.54
  const end = peak + 0.12;          // 0.24, 0.42, 0.60, 0.78
  // Add a "hold plateau" so the text stays fully opaque and sharp for a while, drastically improving readability
  const holdStart = peak - 0.04;
  const holdEnd = peak + 0.04;

  // Scale: Shrinks from 1.1 to 1.0, stays at 1.0 during hold, then shrinks away
  const scale = useTransform(scrollYProgress, [start, holdStart, holdEnd, end], [1.1, 1.0, 1.0, 0.5]);

  // Opacity: Fades in to 1, stays at 1 during hold, then fades out completely
  const opacity = useTransform(scrollYProgress, [start, holdStart, holdEnd, end], [0, 1, 1, 0]);

  // Blur: Unblurs to 0, stays sharp during hold, then blurs away
  const blurRaw = useTransform(scrollYProgress, [start, holdStart, holdEnd, end], [10, 0, 0, 15]);
  const filter = useMotionTemplate`blur(${blurRaw}px)`;

  // Position logic: Alternates left and right of the astronaut
  const isLeft = index % 2 === 0;
  
  const containerPositionClass = isLeft
    ? "left-[5%] md:left-[15%] lg:left-[20%] w-[90%] md:w-[400px] lg:w-[500px]"
    : "right-[5%] md:right-[15%] lg:right-[20%] w-[90%] md:w-[400px] lg:w-[500px]";
  const alignmentClass = isLeft ? "items-start text-left" : "items-end text-right";

  return (
    <div className={`absolute top-1/2 -translate-y-1/2 ${containerPositionClass} pointer-events-none z-20`}>
      <motion.div
        initial={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
        style={{ opacity, scale, filter }}
        className={`flex flex-col ${alignmentClass} will-change-transform`}
      >
        <div className="font-mono text-xl md:text-3xl lg:text-4xl text-white/40 tracking-[0.1em] mb-2 md:mb-4 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
          {step.num}
        </div>
        <div className="font-serif font-black text-4xl md:text-6xl lg:text-7xl text-white uppercase tracking-tighter leading-none py-1 drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]">
          {step.text}
        </div>
        <p className="font-geist font-light text-stone-300/90 text-xs md:text-sm lg:text-base mt-2 md:mt-3 leading-relaxed max-w-[260px] sm:max-w-[320px] md:max-w-[380px] drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
          {step.description}
        </p>
      </motion.div>
    </div>
  );
}


