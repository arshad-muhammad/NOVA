"use client";

import { motion, useTransform, MotionValue, useMotionValueEvent, useSpring, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { finaleFrames } from "@/src/constants/finaleFrames";
import BounceCards from "./ui/BounceCards";

const NUM_FRAMES = 80;
const FIRST_FRAME_URL = finaleFrames[0];

const pilaniImages = [
  "/pilani/IMG_5697.JPG.jpeg",
  "/pilani/IMG_5698.JPG.jpeg",
  "/pilani/IMG_5699.PNG",
  "/pilani/IMG_5700.JPG.jpeg",
  "/pilani/IMG_5701.PNG"
];

export default function GrandFinale({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [preloaded, setPreloaded] = useState(false);
  const [showCards, setShowCards] = useState(false);
  const lastFrameIndexRef = useRef<number | null>(null);

  // Apply a spring for buttery smooth interpolation of video scrubbing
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

    // Map the scroll progress [0.78, 1.0] to frame index [0, 79]
    // We only want the video to play while we are in the GrandFinale section
    let normalizedProgress = (progress - 0.78) / (1.0 - 0.78);
    normalizedProgress = Math.max(0, Math.min(1, normalizedProgress));

    const frameIndex = Math.min(
      NUM_FRAMES - 1,
      Math.floor(normalizedProgress * NUM_FRAMES)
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

  // Preload and pre-decode all frames on mount
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages = finaleFrames.map((url) => {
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
            console.error("Failed to decode finale frame:", url, err);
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
    
    // Mount the GSAP BounceCards animation when the user is deep into this section
    if (latest > 0.95 && !showCards) {
      setShowCards(true);
    } else if (latest <= 0.95 && showCards) {
      setShowCards(false);
    }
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

  // Fade in the entire section after the 4 steps are finished
  const sectionOpacity = useTransform(smoothProgress, [0.78, 0.86], [0, 1]);
  
  // Subtle scale-up for the text content as you scroll deeper
  const textScale = useTransform(smoothProgress, [0.78, 1.0], [0.95, 1.0]);

  return (
    <motion.div
      style={{ opacity: sectionOpacity }}
      className="absolute inset-0 z-20 w-full h-full flex items-center justify-center overflow-hidden pointer-events-none bg-[#010101]"
    >
      {/* Canvas Scrubbing Background */}
      <div className="absolute inset-0 w-full h-full z-0">
        {!preloaded && (
          <img
            src={FIRST_FRAME_URL}
            className="w-full h-full object-cover opacity-60"
            alt="Loading backdrop..."
          />
        )}
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover transition-opacity duration-300"
          style={{ opacity: preloaded ? 0.8 : 0 }}
        />
        {/* Cinematic Vignette and Lighting */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#010101_100%)] pointer-events-none opacity-80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#010101]/80 via-transparent to-[#010101]/90 pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vh] bg-white/5 blur-[120px] rounded-full pointer-events-none" />
      </div>

      {/* Asymmetric Editorial Text Content */}
      <motion.div
        style={{ scale: textScale }}
        className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left select-none px-6 md:px-12 lg:px-24 xl:px-32 w-full h-full justify-center max-w-7xl mx-auto will-change-transform"
      >
        <div className="flex flex-col items-center md:items-start max-w-xl">
          <span className="font-sans text-xs sm:text-sm tracking-[0.4em] text-white/60 uppercase mb-4 md:mb-6 drop-shadow-md">
            GRAND FINALE
          </span>
          
          <div className="flex flex-col items-center md:items-start mb-10 md:mb-16">
            <h2 className="font-serif text-white text-5xl sm:text-6xl md:text-7xl lg:text-[7.5rem] font-light leading-[1.1] tracking-tight drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
              14 & 15
            </h2>
            <h3 className="font-sans text-white/90 text-sm sm:text-base lg:text-lg font-medium tracking-[0.3em] md:tracking-[0.4em] drop-shadow-xl mt-2 md:mt-4">
              NOVEMBER 2026
            </h3>
          </div>
          
          <div className="flex flex-col items-center md:items-start mt-4 md:mt-8">
            <div className="w-12 md:w-16 h-[1px] bg-white/30 mb-6 md:mb-8" />
            <p className="font-sans text-[10px] md:text-xs tracking-[0.4em] text-white/50 uppercase mb-3 md:mb-4">
              LOCATION
            </p>
            <p className="font-sans text-sm md:text-base lg:text-lg text-white/80 font-light leading-relaxed max-w-sm drop-shadow-lg">
              BITS Pilani Dubai Campus,<br /> Dubai International Academic City, Dubai, UAE
            </p>
          </div>
        </div>

        {/* Dynamic BounceCards for Mobile (stacked below text) */}
        <AnimatePresence>
          {showCards && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mt-12 pointer-events-auto flex justify-center w-full max-w-[280px] mx-auto md:hidden"
            >
              <BounceCards
                images={pilaniImages}
                containerWidth="100%"
                containerHeight={220}
                animationDelay={0.1}
                animationStagger={0.1}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Dynamic BounceCards shown near end of scroll - Placed on the right */}
      <AnimatePresence>
        {showCards && (
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-6 md:right-12 lg:right-24 xl:right-32 top-1/2 -translate-y-1/2 z-30 pointer-events-auto hidden md:flex justify-center w-[300px] lg:w-[380px]"
          >
            <BounceCards
              images={pilaniImages}
              containerWidth="100%"
              containerHeight={320}
              animationDelay={0.1}
              animationStagger={0.1}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
