"use client";

import React from "react";
import { motion } from "framer-motion";
import { sponsorsData } from "@/src/constants/sponsors";
import { ExternalLink, Mail, ShieldCheck, Zap } from "lucide-react";

export default function Sponsorship() {
  const partnersInfo = [
    {
      ...sponsorsData[0],
      description: "Co-organizing institution driving student innovation, engineering sprints, and regional qualifier hackathons across India.",
      accent: "HOST COLLEGE",
      badge: "SH SPHERES",
    },
    {
      ...sponsorsData[1],
      description: "Official venue partner & co-organizer hosting the International Grand Finale on November 14 & 15, 2026 in Dubai.",
      accent: "GRAND FINALE VENUE",
      badge: "MTC DUBAI",
    },
    {
      ...sponsorsData[2],
      description: "Official domain technology partner empowering finalists with global Web3 & tech domains for their projects.",
      accent: "TECH PARTNER",
      badge: "GEN.XYZ",
    },
  ];

  return (
    <section
      id="sponsors"
      className="relative w-full bg-[#010101] py-24 md:py-36 px-6 md:px-12 lg:px-16 border-t border-white/5 overflow-hidden select-none"
    >
      {/* Ambient background volumetric lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-white/2 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-white/1.5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none z-0 opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 font-mono text-xs md:text-sm tracking-[0.35em] text-white/40 uppercase mb-4"
          >
            <Zap className="w-3.5 h-3.5 text-white/60" />
            <span>06 / ORGANIZERS & PARTNERS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-garamond text-3xl sm:text-5xl md:text-6xl text-white font-normal uppercase tracking-tight leading-tight mb-5"
          >
            POWERED BY VISIONARY INSTITUTIONS & PARTNERS
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-geist text-white/70 font-light text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed"
          >
            Bringing together academic leadership, developer communities, and industry pioneers to build the next paradigm of technology.
          </motion.p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {partnersInfo.map((partner, index) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="liquid-glass rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-white/10 hover:border-white/25 transition-all duration-500 group relative overflow-hidden"
            >
              {/* Top Accent Pill */}
              <div className="flex items-center justify-between mb-8 z-10">
                <span className="font-mono text-[9px] tracking-widest text-white/50 uppercase px-3 py-1 rounded-full bg-white/5 border border-white/10 group-hover:border-white/20 transition-colors">
                  {partner.accent}
                </span>
                <span className="font-mono text-[10px] text-white/30 group-hover:text-white/60 transition-colors">
                  0{index + 1}
                </span>
              </div>

              {/* Logo Box */}
              <div className="relative w-full h-32 flex items-center justify-center mb-8 z-10">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white p-3.5 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.15)] group-hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-500 border border-white/20">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="w-full h-full object-contain rounded-full transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col text-center items-center z-10 mt-auto">
                <span className="font-mono text-[9px] tracking-[0.25em] text-white/40 uppercase mb-1">
                  {partner.role}
                </span>
                <h3 className="font-garamond text-2xl sm:text-3xl text-white font-normal tracking-wide mb-3 group-hover:text-white transition-colors">
                  {partner.name}
                </h3>
                <p className="font-geist text-xs sm:text-sm text-stone-300/80 font-light leading-relaxed">
                  {partner.description}
                </p>
              </div>

              {/* Hover Glow Highlight */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Become a Sponsor Call-To-Action Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="liquid-glass rounded-3xl p-8 sm:p-12 md:p-14 border border-white/10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left"
        >
          {/* Subtle decorative glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col max-w-2xl relative z-10">
            <div className="flex items-center justify-center md:justify-start gap-2 font-mono text-xs tracking-widest text-white/40 uppercase mb-3">
              <ShieldCheck className="w-4 h-4 text-white/60" />
              <span>PARTNERSHIP OPPORTUNITIES</span>
            </div>
            <h3 className="font-garamond text-2xl sm:text-4xl text-white font-normal uppercase tracking-wide mb-3">
              BECOME AN OFFICIAL NOVA SPONSOR
            </h3>
            <p className="font-geist text-stone-300/80 font-light text-xs sm:text-sm md:text-base leading-relaxed">
              Gain direct visibility among 5,000+ developers, AI researchers, and creators across global qualifiers and the Dubai Grand Finale. Keynote, recruitment, and brand integration tiers available.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 relative z-10 w-full md:w-auto justify-center">
            <a
              href="mailto:spherehive@kvgce.ac.in?subject=NOVA%20Sponsorship%20Inquiry"
              className="w-full sm:w-auto px-7 py-3.5 bg-white text-black hover:bg-stone-200 rounded-full font-mono text-xs font-semibold tracking-widest uppercase cursor-pointer transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2 group"
            >
              <Mail className="w-4 h-4" />
              <span>Become a Partner</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
