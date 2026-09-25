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

    // Map the scroll progress [0.78, 0.92] to frame index [0, 79]
    // We only want the video to play while we are in the GrandFinale section
    // By stopping at 0.92, we create a "buffer" where the screen holds completely still
    // for the remaining 8% of the scroll so the user can read the dates and location comfortably.
    let normalizedProgress = (progress - 0.78) / (0.92 - 0.78);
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
  const textScale = useTransform(smoothProgress, [0.78, 0.92], [0.9, 1.05]);
  
  // Parallax horizontal movement (Right to Left) tracking the camera pan
  // Disabled on mobile screens (< 768px) to keep text perfectly centered
  const textX = useTransform(smoothProgress, (latest) => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      return "0vw";
    }
    const progress = Math.max(0, Math.min(1, (latest - 0.78) / (0.92 - 0.78)));
    return `${15 - progress * 35}vw`;
  });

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
          style={{ opacity: preloaded ? 0.6 : 0 }}
        />
        {/* Vignette and Gradient Overlay for cinematic feel and text readability */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#010101_100%)] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#010101]/40 via-transparent to-[#010101]/90 pointer-events-none" />
      </div>

      {/* Centered Parallax Text Content */}
      <motion.div
        style={{ scale: textScale, x: textX }}
        className="relative z-10 flex flex-col items-center text-center select-none px-6 max-w-4xl will-change-transform"
      >
        <span className="font-mono text-sm md:text-base tracking-[0.4em] text-white/50 uppercase mb-2 drop-shadow-md">
          GRAND FINALE
        </span>
        
        <div className="flex flex-col items-center mb-12">
          <span className="font-garamond text-white text-4xl sm:text-5xl md:text-6xl lg:text-[6.5rem] font-black tracking-tight drop-shadow-xl text-white/90">
            14 &
          </span>
          <h2 className="font-garamond text-white text-5xl sm:text-6xl md:text-[7rem] lg:text-[8rem] font-black leading-[0.9] tracking-tighter drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] mt-1">
            15
          </h2>
          <h3 className="font-sans text-white text-xs sm:text-sm md:text-base lg:text-sm font-semibold tracking-[0.4em] md:tracking-[0.5em] drop-shadow-xl mt-3 md:mt-4">
            NOVEMBER 2026
          </h3>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="w-12 h-[2px] bg-white/20 mb-6" />
          <p className="font-mono text-xs md:text-sm tracking-[0.3em] text-white/60 uppercase mb-3">
            LOCATION
          </p>
          <p className="font-sans text-base md:text-xl text-stone-300 font-light leading-relaxed max-w-lg drop-shadow-lg">
            BITS Pilani Dubai Campus,<br /> Dubai International Academic City, Dubai, UAE
          </p>
        </div>

        {/* Dynamic BounceCards for Mobile (below text) */}
        <AnimatePresence>
          {showCards && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4 }}
              className="mt-8 pointer-events-auto flex justify-center w-full max-w-[300px] mx-auto md:hidden"
            >
              <BounceCards
                images={pilaniImages}
                containerWidth="100%"
                containerHeight={200}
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
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute right-4 md:right-12 lg:right-24 xl:right-32 top-1/2 -translate-y-1/2 z-30 pointer-events-auto hidden md:flex justify-center w-[400px] lg:w-[500px]"
          >
            <BounceCards
              images={pilaniImages}
              containerWidth="100%"
              containerHeight={400}
              animationDelay={0.1}
              animationStagger={0.1}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
