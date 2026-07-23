"use client";

import { useRef, useTransition, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValueEvent } from "motion/react";
import Footer from "../../components/Footer";
import TeamCard from "../../components/TeamCard";
import StaggeredFade from "../../components/StaggeredFade";
import { TEAM_MEMBERS } from "../../constants/team";
import { teamFrames } from "../../constants/teamFrames";

const NUM_FRAMES = 80;
const FIRST_FRAME_URL = teamFrames[0];
const PIXELS_PER_FRAME = 12; // Controls scroll scrubbing speed (lower is faster, higher is slower)

interface TeamPageClientProps {
  org?: "sh" | "mtc";
}

export default function TeamPageClient({ org }: TeamPageClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Canvas frames references
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [preloaded, setPreloaded] = useState(false);
  const lastFrameIndexRef = useRef<number | null>(null);

  // Track absolute scroll pixels for canvas video scrub
  const { scrollY } = useScroll();

  // Smooth physics-based spring interpolation for absolute scroll pixels
  const smoothScrollY = useSpring(scrollY, {
    stiffness: 120,
    damping: 25,
    mass: 0.15,
    restDelta: 0.1
  });

  // Scroll-linked transforms for the sticky hero section (fully synced to 420px)
  const heroOpacity = useTransform(scrollY, [0, 420], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 420], [1, 0.94]);
  const heroY = useTransform(scrollY, [0, 420], [0, -50]);

  // Non-linear kinetic translation for the cards panel
  const panelY = useTransform(scrollY, [0, 420], [180, 0]);

  // Filter team members based on the organization prop
  const filteredMembers = org 
    ? TEAM_MEMBERS.filter((m) => m.org === org)
    : TEAM_MEMBERS;

  const handleFilterChange = (path: string) => {
    startTransition(() => {
      router.push(path, { scroll: false });
    });
  };

  // Canvas Frame Rendering logic
  const renderFrameAtIndex = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Ensure frameIndex is positive and loops within boundaries
    const index = Math.max(0, Math.min(NUM_FRAMES - 1, frameIndex));

    // Skip drawing if we already drew this exact frame
    if (index === lastFrameIndexRef.current) return;

    const img = imagesRef.current[index];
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
      
      lastFrameIndexRef.current = index;
    }
  };

  // Preload and pre-decode all 80 frames on mount
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages = teamFrames.map((url) => {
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
            console.error("Failed to decode team bg frame:", url, err);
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

  // Listen to smoothScrollY changes and render corresponding canvas frames based on absolute scroll position
  useMotionValueEvent(smoothScrollY, "change", (latest) => {
    const frameIndex = Math.floor(Math.abs(latest) / PIXELS_PER_FRAME) % NUM_FRAMES;
    renderFrameAtIndex(frameIndex);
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
      const initialFrame = Math.floor(Math.abs(smoothScrollY.get()) / PIXELS_PER_FRAME) % NUM_FRAMES;
      renderFrameAtIndex(initialFrame);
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
    <div ref={containerRef} className="relative w-full min-h-screen bg-[#010101] text-white overflow-x-clip flex flex-col">
      
      {/* Ambient background grids, space canvas and silver lighting */}
      <div className="absolute inset-0 bg-[#010101] z-0 pointer-events-none">
        
        {/* Fixed background canvas scrubbing through frame sequence */}
        <div className="fixed inset-0 w-full h-full overflow-hidden z-0 bg-black transform-gpu">
          {!preloaded && (
            <img
              src={FIRST_FRAME_URL}
              className="w-full h-full object-cover object-center opacity-30 transform-gpu"
              alt="Loading backdrop..."
            />
          )}
          <canvas
            ref={canvasRef}
            className={`w-full h-full object-cover object-center opacity-45 transition-opacity duration-500 transform-gpu ${
              preloaded ? "opacity-100" : "opacity-0"
            }`}
            style={{ willChange: "transform" }}
          />
        </div>

        {/* Cinematic dark mask overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#010101]/30 via-transparent to-[#010101] z-10" />

        {/* Subtle overall digital grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] z-20 pointer-events-none" />
        
        {/* Sleek silver volumetric lighting spheres (no generic pink/blue) */}
        <div className="absolute top-[15%] left-[10%] w-[450px] h-[450px] bg-white/2 rounded-full blur-[130px] z-20" />
        <div className="absolute top-[35%] right-[5%] w-[550px] h-[550px] bg-white/2 rounded-full blur-[140px] z-20" />
        <div className="absolute bottom-[25%] left-[20%] w-[450px] h-[450px] bg-white/1.5 rounded-full blur-[130px] z-20" />
      </div>

      {/* Sticky Cinematic Hero (Visible on load, fades out as we scroll) */}
      <motion.div
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
        className="fixed inset-0 h-screen flex flex-col items-center justify-center text-center max-w-3xl mx-auto px-6 pointer-events-none z-0 select-none"
      >
        <h1 className="font-garamond text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-normal leading-tight tracking-tight uppercase mb-6 flex flex-col items-center">
          <StaggeredFade text="THE PEOPLE" />
          <StaggeredFade text="BEHIND NOVA" className="text-white/95" />
        </h1>

        <p className="text-white/70 font-light leading-relaxed text-xs sm:text-sm md:text-base font-geist max-w-2xl">
          A global collective of developers, designers, and organizers from KVGCE Sphere Hive and Microsoft Club, BITS Pilani Dubai Campus, building the future of code and design.
        </p>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5">
          <span className="font-mono text-[8px] tracking-[0.25em] text-white/35 uppercase select-none">
            SCROLL TO EXPLORE
          </span>
          <div className="w-[18px] h-[30px] rounded-full border border-white/15 flex justify-center p-1.5 relative overflow-hidden bg-black/10 backdrop-blur-sm">
            <motion.div 
              animate={{
                y: [0, 12, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-1 h-1.5 bg-white/70 rounded-full"
            />
          </div>
        </div>
      </motion.div>

      {/* Scrollable stacking content layer */}
      <div className="relative z-10 w-full flex flex-col">
        {/* Spacer to push content down, allowing the hero to take center stage initially */}
        <div className="h-screen w-full pointer-events-none" />

        {/* Sliding Panel: Covers the hero as the user scrolls up */}
        <motion.div 
          style={{ y: panelY }}
          className="w-full bg-black/90 md:bg-black/75 backdrop-blur-none md:backdrop-blur-md border-t border-white/5 pt-16 shadow-[0_-30px_60px_rgba(0,0,0,0.95)]"
        >
          <div className="max-w-7xl mx-auto w-full px-4 md:px-12 lg:px-16 flex flex-col">
            
            {/* Premium Monochrome Organization Filtering Tabs */}
            <div className="flex items-center justify-center mb-16 relative w-full px-2">
              <div className="flex items-center justify-start md:justify-center overflow-x-auto no-scrollbar w-full max-w-lg p-1.5 liquid-glass rounded-full border border-white/5 shadow-2xl whitespace-nowrap gap-1 bg-neutral-900/40">
                <button
                  onClick={() => handleFilterChange("/team")}
                  disabled={isPending}
                  className={`font-mono text-[8px] sm:text-[9px] uppercase font-bold tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    !org 
                      ? "bg-white text-stone-950 shadow-md" 
                      : "text-white/55 hover:text-white hover:bg-white/5"
                  }`}
                >
                  ALL ASTRONAUTS
                </button>
                <button
                  onClick={() => handleFilterChange("/team/sh")}
                  disabled={isPending}
                  className={`font-mono text-[8px] sm:text-[9px] uppercase font-bold tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    org === "sh" 
                      ? "bg-white text-stone-950 shadow-md" 
                      : "text-white/55 hover:text-white hover:bg-white/5"
                  }`}
                >
                  SPHERE HIVE [SH]
                </button>
                <button
                  onClick={() => handleFilterChange("/team/mtc")}
                  disabled={isPending}
                  className={`font-mono text-[8px] sm:text-[9px] uppercase font-bold tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    org === "mtc" 
                      ? "bg-white text-stone-950 shadow-md" 
                      : "text-white/55 hover:text-white hover:bg-white/5"
                  }`}
                >
                  MICROSOFT CLUB [MTC]
                </button>
              </div>
            </div>

            {/* Responsive Grid with animated transition */}
            <div className="relative w-full flex-1 flex flex-col justify-start">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={org || "all"}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 md:gap-x-10 md:gap-y-14 justify-items-center w-full pb-28"
                >
                  {filteredMembers.map((member, index) => (
                    <TeamCard key={member.id} member={member} index={index} />
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

          <Footer />
        </motion.div>
      </div>

    </div>
  );
}
