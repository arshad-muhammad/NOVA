import React from "react";
import { motion } from "motion/react";

export default function PrizePool() {
  return (
    <section id="prizes" className="relative w-full bg-[#010101] z-20 overflow-hidden py-24 sm:py-32">
      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col items-center justify-center">
        
        {/* Title */}
        <div className="text-center mb-12 sm:mb-16 z-20">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal mb-4">
            The Reward
          </h2>
          <p className="font-sans text-white/50 text-sm sm:text-base max-w-2xl mx-auto uppercase tracking-widest">
            Extraordinary minds deserve extraordinary stakes
          </p>
        </div>

        {/* Prize Pool Display */}
        <div className="relative w-full aspect-[4/3] sm:aspect-video md:aspect-[21/9] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 group">
          
          {/* Background Image from Video */}
          <div className="absolute inset-0">
            <img 
              src="/prize-pool-bg.jpg" 
              alt="Prize Pool Background"
              className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out opacity-70"
            />
            {/* Overlay Gradients for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#010101] via-[#010101]/20 to-transparent" />
            <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
          </div>

          {/* Text Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            >
              <h3 className="font-serif text-7xl sm:text-8xl md:text-9xl text-white drop-shadow-2xl">
                100,000
              </h3>
              <p className="font-mono text-sm sm:text-base md:text-lg text-white/90 uppercase tracking-[0.4em] mt-6 font-bold drop-shadow-md">
                Prize Pool
              </p>
            </motion.div>
          </div>
          
        </div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[50%] bg-white/5 blur-[120px] rounded-[100%] pointer-events-none z-0" />
    </section>
  );
}
