"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { TeamMember } from "../constants/team";

// Minimal Smart Chip Icon
const SmartChip = () => {
  return (
    <svg className="w-4 h-3 text-white/20" viewBox="0 0 32 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="30" height="26" rx="3" stroke="currentColor" strokeWidth="1" />
      <path d="M 8 1 L 8 27 M 16 1 L 16 27 M 24 1 L 24 27" stroke="currentColor" strokeWidth="0.8" />
      <path d="M 1 14 L 31 14" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
};

// Minimal Tech Decal QR Code
const TechQRCode = () => {
  return (
    <svg className="w-4.5 h-4.5 text-white/15" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="20" height="20" stroke="currentColor" strokeWidth="0.8" fill="none" />
      <rect x="2" y="2" width="5" height="5" fill="currentColor" />
      <rect x="13" y="2" width="5" height="5" fill="currentColor" />
      <rect x="2" y="13" width="5" height="5" fill="currentColor" />
      <rect x="9" y="9" width="2" height="2" fill="currentColor" />
    </svg>
  );
};

// Sleek Astronaut Helmet Vector Line Art (Monochrome Silver/White)
const AstronautHelmet = ({ hovered }: { hovered: boolean }) => {
  return (
    <svg 
      className="w-28 h-28 opacity-45 group-hover:opacity-85 group-hover:scale-105 transition-all duration-700 ease-out" 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Subtle pulsing background aura */}
      <circle cx="50" cy="45" r="28" fill="none" stroke="currentColor" strokeWidth="0.4" className="text-white/10 opacity-15" />
      
      {/* Outer Helmet Outline */}
      <path 
        d="M 50 15 
           C 32 15, 20 26, 20 48 
           C 20 56, 23 66, 29 72
           L 29 76
           C 34 81, 40 83, 50 83
           C 60 83, 66 81, 71 76
           L 71 72
           C 77 66, 80 56, 80 48
           C 80 26, 68 15, 50 15 Z" 
        stroke="currentColor" 
        strokeWidth="1.2" 
        fill="rgba(0, 0, 0, 0.55)"
        className="text-white/30 group-hover:text-white/60 transition-colors duration-500"
      />
      
      {/* Visor Frame */}
      <path 
        d="M 50 24 
           C 35 24, 27 30, 27 44 
           C 27 54, 35 59, 50 59
           C 65 59, 73 54, 73 44
           C 73 30, 65 24, 50 24 Z" 
        stroke="currentColor" 
        strokeWidth="1" 
        fill="rgba(255, 255, 255, 0.01)"
        className="text-white/20 group-hover:text-white/40 transition-colors duration-500"
      />
      
      {/* Visor Reflection Highlights */}
      <path 
        d="M 34 33 C 38 29, 44 28, 48 28" 
        stroke="white" 
        strokeWidth="0.8" 
        strokeLinecap="round" 
        className="opacity-20 group-hover:opacity-40 transition-opacity duration-500" 
      />
      
      {/* Helmet details (Breathing gear) */}
      <path d="M 45 66 L 50 71 L 55 66 Z" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-white/20 group-hover:text-white/40" />
      
      {/* Neck ring/suit joint */}
      <path d="M 25 76 C 25 76, 34 80, 50 80 C 66 80, 75 76, 75 76" stroke="currentColor" strokeWidth="1" className="text-white/25 group-hover:text-white/45" />
    </svg>
  );
};

// Clean octagonal HUD outline overlay (Monochrome / Silver highlight)
const CardHUDFrame = ({ hovered }: { hovered: boolean }) => {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 270 400" fill="none" preserveAspectRatio="none">
      {/* Octagon path */}
      <path 
        d="M 20 0 H 270 V 380 L 250 400 H 0 V 20 Z" 
        stroke={hovered ? "rgba(255, 255, 255, 0.25)" : "rgba(255, 255, 255, 0.06)"} 
        strokeWidth="1.2"
        fill="rgba(2, 2, 2, 0.6)"
        className="transition-all duration-500"
      />
      
      {/* Top Left bevel accent */}
      <path d="M 0 30 V 20 L 20 0 H 30" stroke={hovered ? "rgba(255, 255, 255, 0.35)" : "rgba(255, 255, 255, 0.12)"} strokeWidth="1" className="transition-colors duration-500" />
      
      {/* Bottom Right bevel accent */}
      <path d="M 270 370 V 380 L 250 400 H 240" stroke={hovered ? "rgba(255, 255, 255, 0.35)" : "rgba(255, 255, 255, 0.12)"} strokeWidth="1" className="transition-colors duration-500" />
      
      {/* Technical crosshairs corners */}
      <path d="M 255 10 H 260 V 15" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.8" />
      <path d="M 15 390 H 10 V 385" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.8" />
    </svg>
  );
};

interface TeamCardProps {
  member: TeamMember;
  index: number;
}

export default function TeamCard({ member, index }: TeamCardProps) {
  const [hovered, setHovered] = useState(false);
  const isSH = member.org === "sh";
  
  // Sophisticated, extremely subtle shadow on hover
  const shadowStyle = hovered
    ? { boxShadow: "0 0 35px rgba(255, 255, 255, 0.05)", borderColor: "rgba(255, 255, 255, 0.3)" }
    : {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative w-full max-w-[270px] h-[400px] bg-transparent mx-auto cursor-default transition-all duration-500 border border-transparent rounded-[4px]"
      style={shadowStyle}
    >
      {/* Octagonal Card Shell */}
      <div 
        style={{ clipPath: "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)" }}
        className="w-full h-full relative overflow-hidden backdrop-blur-md"
      >
        {/* Layered HUD Borders and Octagon Fill */}
        <CardHUDFrame hovered={hovered} />

        {/* Inner Card Content */}
        <div className="absolute inset-0 p-4.5 flex flex-col justify-between">
          
          {/* Portrait Section */}
          <div className="relative h-[225px] w-full border-b border-white/5 overflow-hidden">
            
            {/* Minimal Space Background */}
            <div className="absolute inset-0 bg-[#020202] rounded-none overflow-hidden flex items-center justify-center">
              {/* Subtle grid pattern inside portrait */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:12px_12px] z-10 opacity-30" />
              
              {member.image ? (
                <motion.img
                  src={member.image}
                  alt={member.name}
                  className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
                    member.imagePosition === "top" 
                      ? "object-top" 
                      : member.imagePosition === "bottom" 
                      ? "object-bottom" 
                      : "object-center"
                  }`}
                  style={{
                    filter: hovered 
                      ? "contrast(1.05) brightness(1.05)" 
                      : "contrast(1) brightness(0.85)",
                  }}
                />
              ) : (
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute inset-0 bg-[radial-gradient(1px_1px_at_20px_30px,#fff,transparent_8px),radial-gradient(1px_1px_at_75px_120px,#fff,transparent_8px),radial-gradient(1px_1px_at_180px_60px,#fff,transparent_8px)] opacity-20" />
                  <AstronautHelmet hovered={hovered} />
                </div>
              )}
              
              {/* Scanline overlay effect on hover */}
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0)_95%,rgba(255,255,255,0.06)_95%)] bg-[size:100%_16px] z-20 pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity duration-300 animate-scanline" />
              
              {/* Cinematic Vignette overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 z-20 pointer-events-none" />
            </div>

            {/* Subtle, Tasteful Org Label Tag (Monochrome Silver/Gray) */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5 font-mono text-[6.5px] tracking-widest text-white/50 select-none bg-black/40 px-2 py-0.5 rounded-full border border-white/5">
              <span className={`w-1 h-1 rounded-full ${isSH ? "bg-white" : "bg-white/40"}`} />
              {isSH ? "SH OPERATIVE" : "MTC COUNCIL"}
            </div>

            {/* Corner Bracket Accents */}
            <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-white/5 pointer-events-none group-hover:border-white/20 transition-colors duration-300" />
            <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-white/5 pointer-events-none group-hover:border-white/20 transition-colors duration-300" />
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-white/5 pointer-events-none group-hover:border-white/20 transition-colors duration-300" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-white/5 pointer-events-none group-hover:border-white/20 transition-colors duration-300" />
          </div>

          {/* Details Section */}
          <div className="pt-3.5 flex-1 flex flex-col justify-between relative z-10">
            
            {/* Header: Name and Role */}
            <div className="flex flex-col">
              <span className="font-mono text-[7px] tracking-[0.2em] text-white/35 uppercase font-medium">
                {member.role}
              </span>
              <h3 className="font-garamond text-base text-white/90 font-normal mt-1 leading-tight group-hover:text-white transition-colors duration-300">
                {member.name}
              </h3>
            </div>

            {/* Middle Grid: Badge IDs and Organization */}
            <div className="grid grid-cols-2 gap-x-4 border-t border-white/5 pt-2.5 font-mono text-[7.5px] tracking-widest text-white/30 uppercase">
              <div>
                <span className="text-white/20 block mb-0.5 text-[6px]">MEMBER ID</span>
                <span className="text-white/70 group-hover:text-white/90 transition-colors duration-300">
                  {member.memberId}
                </span>
              </div>
              <div>
                <span className="text-white/20 block mb-0.5 text-[6px]">ORGANIZATION</span>
                <span className="text-white/70 group-hover:text-white transition-all duration-300 font-medium">
                  {isSH ? "SPHERE HIVE" : "MICROSOFT CLUB"}
                </span>
              </div>
            </div>

            {/* Bottom Tech Bar: Chip and Decal QR */}
            <div className="flex items-center justify-between border-t border-white/5 pt-2">
              <div className="flex items-center gap-2 font-mono text-[6px] tracking-wider text-white/20 uppercase">
                <SmartChip />
              </div>
              
              <TechQRCode />
            </div>

          </div>
        </div>
      </div>
    </motion.div>
  );
}
