"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Spotlight } from "./ui/spotlight-new";

export default function SplashScreen({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    // Display the splash screen for 1.3 seconds for a smooth 2-second total experience
    const timer = setTimeout(() => setIsLoading(false), 1300); 
    return () => clearTimeout(timer);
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
