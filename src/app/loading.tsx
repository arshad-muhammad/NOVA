"use client";

import { motion } from "motion/react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 bg-[#010101] flex flex-col items-center justify-center overflow-hidden">
      {/* Cinematic subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center gap-3"
      >
        {/* N[logo]VA Container */}
        <div className="flex items-center text-5xl sm:text-6xl md:text-7xl font-serif tracking-widest font-light">
          
          {/* N with Shimmer Effect */}
          <motion.span
            className="text-transparent bg-clip-text bg-gradient-to-r from-white/30 via-white to-white/30 bg-[length:200%_auto]"
            animate={{ backgroundPosition: ["200% center", "-200% center"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            N
          </motion.span>
          
          {/* Logo 'O' Replacement */}
          <motion.div
            // A slow, elegant breathing/expanding effect while loading
            animate={{ scale: [1,80] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="-mx-3 sm:-mx-4 md:-mx-6 relative flex items-center justify-center"
          >
            <img 
              src="/logo.svg" 
              alt="O" 
              className="w-[1.4em] h-[1.4em] object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]"
            />
          </motion.div>

          {/* VA with Shimmer Effect */}
          <motion.span
            className="text-transparent bg-clip-text bg-gradient-to-r from-white/30 via-white to-white/30 bg-[length:200%_auto]"
            animate={{ backgroundPosition: ["200% center", "-200% center"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 0.2 }}
          >
            VA
          </motion.span>

        </div>
        
        {/* Subtitle with fade-in and subtle pulse */}
        <div className="flex flex-col items-center w-full mt-2">
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "100%", opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
            className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/20 to-transparent mb-3"
          />
          
          <motion.p 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: [0.4, 0.8, 0.4], y: 0 }}
            transition={{ 
              opacity: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 },
              y: { duration: 1, ease: "easeOut", delay: 0.5 }
            }}
            className="font-sans text-[10px] sm:text-xs md:text-sm text-white/60 tracking-[0.4em] uppercase font-light ml-[0.4em]"
          >
            Invent the Infinite
          </motion.p>
        </div>

      </motion.div>
    </div>
  );
}
