"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from "framer-motion";
import React, { useRef, useState, useEffect } from "react";
import { sponsorsFrames } from "@/src/constants/sponsorsFrames";
import { sponsorsData } from "@/src/constants/sponsors";

const NUM_FRAMES = 80;
const FIRST_FRAME_URL = sponsorsFrames[0];

export default function Sponsorship() {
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
    const loadedImages = sponsorsFrames.map((url) => {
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
            console.error("Failed to decode sponsor frame:", url, err);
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

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    renderFrame(latest);
  });

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = canvas.clientWidth * (typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1);
      canvas.height = canvas.clientHeight * (typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1);
      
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

  // Overall Section Opacities
  const sectionOpacity = useTransform(smoothProgress, [0.0, 0.12, 1.0], [0, 1, 1]);

  // Individual Stage 1: KVGCE (Host College)
  const s1Scale = useTransform(smoothProgress, [0.12, 0.18, 0.26, 0.32], [0.9, 1, 1, 1.1]);
  const s1Opacity = useTransform(smoothProgress, [0.12, 0.18, 0.26, 0.32], [0, 1, 1, 0]);
  const s1Y = useTransform(smoothProgress, [0.12, 0.18, 0.26, 0.32], [25, 0, 0, -25]);

  // Individual Stage 2: BITS Pilani Dubai (Partnered College)
  const s2Scale = useTransform(smoothProgress, [0.32, 0.38, 0.46, 0.52], [0.9, 1, 1, 1.1]);
  const s2Opacity = useTransform(smoothProgress, [0.32, 0.38, 0.46, 0.52], [0, 1, 1, 0]);
  const s2Y = useTransform(smoothProgress, [0.32, 0.38, 0.46, 0.52], [25, 0, 0, -25]);

  // Individual Stage 3: GEN.XYZ (Domain Sponsor)
  const s3Scale = useTransform(smoothProgress, [0.52, 0.58, 0.66, 0.72], [0.9, 1, 1, 1.1]);
  const s3Opacity = useTransform(smoothProgress, [0.52, 0.58, 0.66, 0.72], [0, 1, 1, 0]);
  const s3Y = useTransform(smoothProgress, [0.52, 0.58, 0.66, 0.72], [25, 0, 0, -25]);

  // Final Stage 4: ALL Sponsors Together + CTA
  const s4Scale = useTransform(smoothProgress, [0.72, 0.80, 1.0], [0.95, 1, 1]);
  const s4Opacity = useTransform(smoothProgress, [0.72, 0.80, 1.0], [0, 1, 1]);
  const s4Y = useTransform(smoothProgress, [0.72, 0.80, 1.0], [30, 0, 0]);

  return (
    <section
      ref={containerRef}
      id="sponsorship"
      className="relative w-full h-[400vh] bg-[#010101] z-20"
    >
      <motion.div
        style={{ opacity: sectionOpacity }}
        className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-center items-center bg-[#010101]"
      >
        {/* ── Background Canvas ──────────────────────────────── */}
        <div className="absolute inset-0 z-0 bg-black pointer-events-none">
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
          
          {/* Top and Bottom Linear Gradients to blend edges seamlessly into adjacent sections */}
          <div className="absolute top-0 inset-x-0 h-24 md:h-48 bg-gradient-to-b from-[#010101] to-transparent z-10" />
          <div className="absolute bottom-0 inset-x-0 h-24 md:h-48 bg-gradient-to-t from-[#010101] to-transparent z-10" />
        </div>

        {/* ── Cinematic Vignette Overlay (fades out edges to blend with surrounding black) ── */}
        <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_10%,#010101_80%)] pointer-events-none" />

        {/* ── Spotlight Backing Shadow (Darkens the center of the nebula for readable text/logos) ── */}
        <div className="absolute w-[400px] h-[400px] rounded-full bg-black/45 blur-[45px] z-10 pointer-events-none" />

        {/* ── Center Spotlight Content Container ──────────────── */}
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none select-none">
          
          {/* SPONSOR 1: (Individual stage) */}
          {sponsorsData[0] && (
            <motion.div
              style={{ scale: s1Scale, opacity: s1Opacity, y: s1Y }}
              className="absolute flex flex-col items-center justify-center pointer-events-auto"
            >
              <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-white p-4.5 flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.2)] overflow-hidden mb-6 border border-white/10">
                <img src={sponsorsData[0].logo} className="w-full h-full object-contain rounded-full" alt={sponsorsData[0].name} />
              </div>
              <span className="font-mono text-xs md:text-sm text-white/50 tracking-[0.3em] uppercase block mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                {sponsorsData[0].role}
              </span>
              <h3 className="font-garamond text-3xl md:text-4xl text-white font-medium tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                {sponsorsData[0].name}
              </h3>
            </motion.div>
          )}

          {/* SPONSOR 2: (Individual stage) */}
          {sponsorsData[1] && (
            <motion.div
              style={{ scale: s2Scale, opacity: s2Opacity, y: s2Y }}
              className="absolute flex flex-col items-center justify-center pointer-events-auto"
            >
              <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-white p-4.5 flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.2)] overflow-hidden mb-6 border border-white/10">
                <img src={sponsorsData[1].logo} className="w-full h-full object-contain rounded-full" alt={sponsorsData[1].name} />
              </div>
              <span className="font-mono text-xs md:text-sm text-white/50 tracking-[0.3em] uppercase block mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                {sponsorsData[1].role}
              </span>
              <h3 className="font-garamond text-3xl md:text-4xl text-white font-medium tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                {sponsorsData[1].name}
              </h3>
            </motion.div>
          )}

          {/* SPONSOR 3: (Individual stage) */}
          {sponsorsData[2] && (
            <motion.div
              style={{ scale: s3Scale, opacity: s3Opacity, y: s3Y }}
              className="absolute flex flex-col items-center justify-center pointer-events-auto"
            >
              <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-white p-4.5 flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.2)] overflow-hidden mb-6 border border-white/10">
                <img src={sponsorsData[2].logo} className="w-full h-full object-contain rounded-full" alt={sponsorsData[2].name} />
              </div>
              <span className="font-mono text-xs md:text-sm text-white/50 tracking-[0.3em] uppercase block mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                {sponsorsData[2].role}
              </span>
              <h3 className="font-garamond text-3xl md:text-4xl text-white font-medium tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                {sponsorsData[2].name}
              </h3>
            </motion.div>
          )}

          {/* STAGE 4: ALL SPONSORS TOGETHER + CTA */}
          <motion.div
            style={{ scale: s4Scale, opacity: s4Opacity, y: s4Y }}
            className="absolute flex flex-col items-center justify-center pointer-events-auto w-full max-w-4xl px-6"
          >
            {/* Wider backing shadow specifically for this wide view */}
            <div className="absolute w-[95%] h-[340px] rounded-[100px] bg-black/50 blur-[50px] -z-10 pointer-events-none" />

            {/* Horizontal Row of Sponsors */}
            <div className="flex flex-row justify-center items-start gap-8 sm:gap-12 md:gap-16 mb-12 w-full">
              {sponsorsData.map((sponsor) => (
                <div key={sponsor.id} className="flex flex-col items-center text-center max-w-[120px] sm:max-w-[160px]">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white p-2.5 flex items-center justify-center shadow-lg overflow-hidden mb-3 border border-white/10">
                    <img src={sponsor.logo} className="w-full h-full object-contain rounded-full" alt={sponsor.name} />
                  </div>
                  <span className="font-mono text-[8px] sm:text-[9px] text-white/40 tracking-wider uppercase block mb-1 drop-shadow-[0_1.5px_4px_rgba(0,0,0,0.9)]">
                    {sponsor.displayRole}
                  </span>
                  <h4 className="font-garamond text-base sm:text-lg text-white font-normal tracking-wide drop-shadow-[0_1.5px_4px_rgba(0,0,0,0.9)]">
                    {sponsor.displayName}
                  </h4>
                </div>
              ))}
            </div>

            {/* CTA Content below the row */}
            <div className="flex flex-col items-center text-center max-w-xl">
              <h4 className="font-garamond text-xl sm:text-2xl text-white uppercase tracking-wide mb-2 leading-snug drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                SUPPORT THE NEXT REALM OF INNOVATION
              </h4>
              <p className="font-sans text-[11px] sm:text-xs text-stone-400 font-light max-w-sm leading-relaxed mb-5 drop-shadow-[0_1.5px_4px_rgba(0,0,0,0.9)]">
                Connect with the next generation of global builders, designers, and innovators at BITS Pilani Dubai Campus.
              </p>
              <a
                href="mailto:spherehive@kvgce.ac.in?subject=NOVA%20Sponsorship%20Inquiry"
                className="px-5 py-2.5 bg-white/[0.03] hover:bg-white/[0.08] border border-white/20 hover:border-white/40 rounded-full font-mono text-[9px] tracking-widest text-white uppercase cursor-pointer transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]"
              >
                Become a Partner
              </a>
            </div>

          </motion.div>

        </div>

      </motion.div>
    </section>
  );
}
