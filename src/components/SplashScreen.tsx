"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Spotlight } from "./ui/spotlight-new";
import { aboutFrames } from "../constants/aboutFrames";
import { timelineFrames } from "../constants/timelineFrames";
import { qualifyFrames } from "../constants/qualifyFrames";
import { prizeFrames } from "../constants/prizeFrames";
import { tracksFrames } from "../constants/tracksFrames";
import { teamFrames } from "../constants/teamFrames";

export default function SplashScreen({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);

  const criticalImages = [
    "/logo.svg",
    "/SH_LOGO.PNG",
    "/BITS_logo.jpeg",
    "/kvgce-logo.png",
    "/cave-bg.jpg",
    "/prize_pool.PNG",
    aboutFrames[0],
    qualifyFrames[0],
    timelineFrames[0],
    teamFrames[0],
    tracksFrames[0],
    prizeFrames[0]
  ];

  useEffect(() => {
    setIsLoading(true);
    
    // 1. Preload critical images in the background
    const preloadPromise = Promise.all(
      criticalImages.filter(Boolean).map((src) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.src = src;
          img.onload = resolve;
          img.onerror = resolve; // resolve anyway so we don't block on error
        });
      })
    );

    // 2. Enforce a minimum display time of 1.3s for smooth animation
    const minTimePromise = new Promise((resolve) => setTimeout(resolve, 1300));
    
    // 3. Enforce a maximum timeout of 4s just in case network is very slow
    const maxTimePromise = new Promise((resolve) => setTimeout(resolve, 4000));

    // Wait for BOTH (images loaded AND min time passed), OR timeout after max time
    Promise.race([
      Promise.all([preloadPromise, minTimePromise]),
      maxTimePromise
    ]).then(() => {
      setIsLoading(false);
      
      // Start lazy prefetching all frames in background (don't await these!)
      // This ensures all the heavy image sequences load quickly for smooth scrolling
      const prefetchAllFrames = () => {
        const allFrames = [
          ...aboutFrames,
          ...timelineFrames,
          ...qualifyFrames,
          ...tracksFrames,
          ...prizeFrames
        ];
        
        // Defer this heavy loading so it doesn't interrupt the splash screen exit animation
        setTimeout(() => {
          allFrames.forEach(url => {
            const img = new Image();
            img.src = url;
          });
        }, 1500);
      };
      
      prefetchAllFrames();
    });

  }, [pathname]);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            key="splash"
            className="fixed inset-0 z-[9999] bg-[#010101] flex flex-col items-center justify-center overflow-hidden"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            // The background overlay fades out smoothly after the logo starts expanding
            exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut", delay: 0.2 } }}
          >
            {/* Ambient Spotlight Background */}
            <Spotlight />
            
            {/* The entire content container fades smoothly and quickly into view */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="flex flex-col items-center gap-0 relative z-10"
            >
              
              {/* Main Title Row */}
              <div className="flex items-center text-5xl sm:text-6xl md:text-7xl font-serif tracking-widest font-light text-white">
                
                {/* N */}
                <motion.span exit={{ opacity: 0, transition: { duration: 1.0 } }}>
                  N
                </motion.span>
                
                {/* Expanding Logo */}
                <motion.div
                  className="-mx-3 sm:-mx-4 md:-mx-6 relative flex items-center justify-center z-50"
                  exit={{ 
                    scale: 150,
                    opacity: 0,
                    filter: "blur(10px)",
                    transition: { duration: 2.0, ease: [0.76, 0, 0.24, 1] } 
                  }}
                >
                  <img 
                    src="/logo.svg" 
                    alt="O" 
                    className="w-[1.4em] h-[1.4em] object-contain"
                  />
                </motion.div>

                {/* VA */}
                <motion.span exit={{ opacity: 0, transition: { duration: 1.0 } }}>
                  VA
                </motion.span>

              </div>
              
              {/* Subtitle */}
              <motion.div 
                exit={{ opacity: 0, transition: { duration: 1.0 } }}
                className="flex flex-col items-center w-full mt-0"
              >
                {/* Expanding Progress Bar */}
                <div className="relative h-[1px] w-[80%] max-w-[200px] mb-2">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.3, ease: "easeInOut" }}
                    className="absolute top-0 h-full bg-gradient-to-r from-transparent via-white to-transparent left-1/2 -translate-x-1/2"
                  />
                </div>
                <p className="font-sans text-[10px] sm:text-xs md:text-sm text-white/60 tracking-[0.4em] uppercase font-light ml-[0.4em]">
                  Invent the Infinite
                </p>
              </motion.div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Page Content underneath will be revealed natively as the splash screen fades away */}
      {children}
    </>
  );
}
