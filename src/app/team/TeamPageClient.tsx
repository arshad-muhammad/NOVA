"use client";

import { useRef, useTransition, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import Footer from "../../components/Footer";
import TeamCard from "../../components/TeamCard";
import StaggeredFade from "../../components/StaggeredFade";
import { TEAM_MEMBERS } from "../../constants/team";
import { useIsMobile } from "../../hooks/useIsMobile";

interface TeamPageClientProps {
  org?: "sh" | "mtc";
}

export default function TeamPageClient({ org }: TeamPageClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  // Use the project's isMobile hook (evaluated on client side)
  const isMobile = useIsMobile(768);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Track window scroll progress
  const { scrollY } = useScroll();

  // Scroll-linked transforms for the sticky hero section (fully synced to 420px)
  const heroOpacity = useTransform(scrollY, [0, 420], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 420], [1, 0.94]);
  const heroY = useTransform(scrollY, [0, 420], [0, -50]);

  // Scroll-linked zoom scale for the background video
  const videoScale = useTransform(scrollY, [0, 1000], [1, 1.22]);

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

  return (
    <div ref={containerRef} className="relative w-full min-h-screen bg-[#010101] text-white overflow-x-clip flex flex-col">
      
      {/* Ambient background grids, space videos and glow spheres */}
      <div className="absolute inset-0 bg-[#010101] z-0 pointer-events-none">
        
        {/* Fixed cinematic background video with dynamic scroll zoom */}
        <div className="fixed inset-0 w-full h-full overflow-hidden z-0 opacity-60 mix-blend-screen">
          {mounted && (
            <motion.video
              style={{ scale: videoScale, willChange: "transform" }}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-center"
              src={
                isMobile
                  ? "https://res.cloudinary.com/dimxynois/video/upload/v1784355488/Extraterrestrial_valley_looping___202607181120_gwr_video_mvp_zlmbn4.mp4"
                  : "https://res.cloudinary.com/dimxynois/video/upload/v1784355486/watermark-removed-Extraterrestrial_valley_looping___202607181118_cammht.mp4"
              }
            />
          )}
        </div>

        {/* Cinematic dark mask overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#010101]/20 via-transparent to-[#010101] z-10" />

        {/* Subtle overall digital grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:24px_24px] z-20 pointer-events-none" />
        
        {/* Glow Spheres */}
        <div className="absolute top-[15%] left-[10%] w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[130px] z-20" />
        <div className="absolute top-[35%] right-[5%] w-[500px] h-[500px] bg-cyan-600/8 rounded-full blur-[140px] z-20" />
        <div className="absolute bottom-[25%] left-[20%] w-[450px] h-[450px] bg-pink-600/8 rounded-full blur-[130px] z-20" />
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
      </motion.div>

      {/* Scrollable stacking content layer */}
      <div className="relative z-10 w-full flex flex-col">
        {/* Spacer to push content down, allowing the hero to take center stage initially */}
        <div className="h-screen w-full pointer-events-none" />

        {/* Sliding Panel: Covers the hero as the user scrolls up */}
        {/* Optimized: bg-black/90 and backdrop-blur-none on mobile to eliminate expensive GPU blur math, preserving md:backdrop-blur-md on desktop */}
        <motion.div 
          style={{ y: panelY }}
          className="w-full bg-black/90 md:bg-black/60 backdrop-blur-none md:backdrop-blur-md border-t border-white/5 pt-16 shadow-[0_-30px_60px_rgba(0,0,0,0.95)]"
        >
          <div className="max-w-7xl mx-auto w-full px-4 md:px-12 lg:px-16 flex flex-col">
            
            {/* Dynamic Organization Filtering Tabs */}
            <div className="flex items-center justify-center mb-16 relative w-full px-2">
              <div className="flex items-center justify-start md:justify-center overflow-x-auto no-scrollbar w-full max-w-lg p-1.5 liquid-glass rounded-full border border-white/5 shadow-xl whitespace-nowrap gap-1">
                <button
                  onClick={() => handleFilterChange("/team")}
                  disabled={isPending}
                  className={`font-mono text-[8px] sm:text-[9px] uppercase font-bold tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    !org 
                      ? "bg-white text-stone-950 shadow-md" 
                      : "text-white/50 hover:text-white hover:bg-white/5"
                  }`}
                >
                  ALL ASTRONAUTS
                </button>
                <button
                  onClick={() => handleFilterChange("/team/sh")}
                  disabled={isPending}
                  className={`font-mono text-[8px] sm:text-[9px] uppercase font-bold tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    org === "sh" 
                      ? "bg-cyan-500 text-stone-950 shadow-md shadow-cyan-500/20" 
                      : "text-white/50 hover:text-white hover:bg-white/5"
                  }`}
                >
                  SPHERE HIVE [SH]
                </button>
                <button
                  onClick={() => handleFilterChange("/team/mtc")}
                  disabled={isPending}
                  className={`font-mono text-[8px] sm:text-[9px] uppercase font-bold tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    org === "mtc" 
                      ? "bg-pink-500 text-stone-950 shadow-md shadow-pink-500/20" 
                      : "text-white/50 hover:text-white hover:bg-white/5"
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
