"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Sparkles, Globe, Calendar, MapPin, ArrowUp, Menu, X } from "lucide-react";
import StaggeredFade from "../components/StaggeredFade";
import JourneyTimeline from "../components/JourneyTimeline";

export default function App() {
  // NOVA Hero Section state
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headlineLetters = Array.from("NOVA");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Animation variants for the staggered headline letters (NOVA intro)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.2,
      },
    },
  };

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 80,
      rotateX: 45
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      localStorage.setItem("NOVA_subscribed_email", email);
      setTimeout(() => {
        setEmail("");
      }, 2000);
    }
  };

  return (
    <div className="relative w-full bg-[#010101] text-white overflow-x-clip">
      
      {/* Floating Navigation Elements (Container bar removed, items float directly) */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] sm:w-[calc(100%-4rem)] max-w-7xl z-50 flex items-center justify-between pointer-events-none">
        {/* Left: Brand/Logo */}
        <div 
          onClick={scrollToTop}
          className="flex items-center gap-2 cursor-pointer select-none pointer-events-auto"
        >
          <div className="w-7 h-7 rounded-full flex items-center justify-center bg-white/10 border border-white/10 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-white/95" />
          </div>
          <span className="font-mono text-xs tracking-[0.25em] uppercase text-white/90 font-bold">
            NOVA
          </span>
        </div>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center gap-8 font-mono text-[9px] tracking-[0.2em] text-white/60 uppercase pointer-events-auto">
          <a 
            href="#discover" 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="hover:text-white transition-colors duration-300"
          >
            Discover
          </a>
          <a 
            href="#experience" 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="hover:text-white transition-colors duration-300"
          >
            Experience
          </a>
          <a 
            href="#journey" 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="hover:text-white transition-colors duration-300"
          >
            Journey
          </a>
          <a 
            href="#initiatives" 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("initiatives")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="hover:text-white transition-colors duration-300"
          >
            Initiatives
          </a>
        </div>

        {/* Right: CTA Button & Mobile Toggle */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          <button 
            id="top-register-btn"
            onClick={() => {
              document.getElementById("register-form")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="liquid-glass text-white font-mono text-[9px] uppercase font-bold tracking-[0.1em] px-4 py-2.5 rounded-full flex items-center gap-1.5 transition-all duration-300 shadow-md cursor-pointer"
          >
            Register Now
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Hamburger Menu Toggle Button (Mobile Only) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-8 h-8 rounded-full liquid-glass flex items-center justify-center text-white/80 hover:text-white cursor-pointer shadow-md"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed top-24 left-4 right-4 z-40 liquid-glass rounded-2xl p-6 flex flex-col gap-4 font-mono text-[10px] tracking-[0.25em] text-white/70 uppercase md:hidden shadow-2xl border border-white/5 pointer-events-auto"
          >
            <a 
              href="#discover" 
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="py-2.5 hover:text-white transition-colors duration-300 border-b border-white/5 flex items-center justify-between"
            >
              <span>Discover</span>
              <ArrowUpRight className="w-3 h-3 text-white/30" />
            </a>
            <a 
              href="#experience" 
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="py-2.5 hover:text-white transition-colors duration-300 border-b border-white/5 flex items-center justify-between"
            >
              <span>Experience</span>
              <ArrowUpRight className="w-3 h-3 text-white/30" />
            </a>
            <a 
              href="#journey" 
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="py-2.5 hover:text-white transition-colors duration-300 border-b border-white/5 flex items-center justify-between"
            >
              <span>Journey</span>
              <ArrowUpRight className="w-3 h-3 text-white/30" />
            </a>
            <a 
              href="#initiatives" 
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                document.getElementById("initiatives")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="py-2.5 hover:text-white transition-colors duration-300 flex items-center justify-between"
            >
              <span>Initiatives</span>
              <ArrowUpRight className="w-3 h-3 text-white/30" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 1: NOVA HERO */}
      <section id="discover" className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-stone-950 select-none">
        {/* Looping background video wrapper */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center"
            src="https://res.cloudinary.com/dimxynois/video/upload/v1783414919/gemini_generated_video_FC2F99E5_qw0o3n.mp4"
          />
        </div>

        {/* Ambient overlay layer */}
        <div className="absolute inset-0 bg-black/15 z-0 pointer-events-none" />

        {/* Eclipse Horizon transition bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-40 sm:h-52 bg-gradient-to-t from-[#010101] via-[#010101]/80 to-transparent backdrop-blur-[1.5px] z-0 pointer-events-none" />

        {/* Main Hero Elements */}
        <div className="relative flex-1 flex flex-col justify-end w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pb-24 md:pb-20 lg:pb-24 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end w-full">
            
            {/* Left Column: Headline */}
            <div className="lg:col-span-8 flex flex-col items-start w-full">
              <motion.h1
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-wrap overflow-hidden leading-none w-full"
              >
                {headlineLetters.map((char, index) => (
                  <motion.span
                    key={index}
                    variants={letterVariants}
                    className="inline-block font-serif text-[13.5vw] sm:text-[11vw] md:text-[10vw] lg:text-[140px] leading-[0.85] tracking-tighter text-white uppercase origin-bottom font-normal"
                    style={{ display: char === " " ? "inline-block" : "block", width: char === " " ? "1.5rem" : "auto" }}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.h1>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-white/70 font-mono text-xs tracking-widest uppercase">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-white/50" />
                  OCTOBER 23-25, 2026
                </span>
                <span className="hidden sm:inline text-white/30">•</span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-white/50" />
                  METAVERSE & HYBRID
                </span>
                <span className="hidden sm:inline text-white/30">•</span>
                <span>24H INNOVATION CRIBLE</span>
              </div>
            </div>

            {/* Right Column: Pre-registration Form */}
            <div id="register-form" className="lg:col-span-4 flex flex-col items-start lg:items-end w-full lg:text-right">
              <div className="w-full max-w-md liquid-glass p-6 rounded-2xl transition-all duration-500 shadow-2xl shadow-black/20">
                <h3 className="font-serif text-2xl text-white mb-2 font-normal tracking-wide text-left lg:text-right">
                  The Future is Unwritten
                </h3>
                <p className="text-white/60 font-sans text-xs mb-6 leading-relaxed text-left lg:text-right">
                  Join exceptional designers, engineers, and dreamers from around the globe to redefine boundaries. Submit your email below to receive priority access to applications.
                </p>

                <form onSubmit={handleSubscribe} className="relative flex flex-col sm:flex-row items-center w-full gap-2">
                  {submitted ? (
                    <motion.div 
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="w-full py-3 px-4 bg-white/10 rounded-xl text-center border border-white/20 text-xs tracking-wider uppercase font-mono text-white/90"
                    >
                      YOU ARE SECURED
                    </motion.div>
                  ) : (
                    <>
                      <input
                        id="user-email-input"
                        name="email"
                        type="email"
                        required
                        placeholder="Enter your email"
                        aria-label="Email address for registration"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full sm:flex-1 bg-white/5 focus:bg-white/10 border border-white/10 focus:border-white/30 outline-none rounded-xl py-3 px-4 text-xs font-sans placeholder-white/40 text-white transition-all duration-300"
                      />
                      <button
                        id="submit-register-btn"
                        type="submit"
                        className="w-full sm:w-auto bg-white hover:bg-stone-200 text-stone-950 font-mono text-[10px] uppercase font-bold tracking-widest px-5 py-3 rounded-xl flex items-center justify-center gap-1 transition-all duration-300 shadow-lg cursor-pointer shrink-0"
                      >
                        REGISTER NOW
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: CINEMATIC HERO CTA */}
      <section id="experience" className="relative w-full min-h-screen py-20 md:py-0 md:h-screen overflow-hidden bg-[#010101] flex flex-col items-center justify-center">
        {/* Looping background video wrapper */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4"
          />
        </div>

        {/* Cinematic ambient gradient mask overlay (Eclipse Horizon) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#010101] via-transparent via-30% to-[#010101]/95 z-10 pointer-events-none" />

        {/* Hero Content */}
        <div className="relative z-20 flex flex-col items-center justify-center text-center px-5 sm:px-8 max-w-4xl select-none">
          <h2 className="font-garamond text-4xl sm:text-6xl md:text-8xl lg:text-[110px] font-normal text-white leading-[1.05] tracking-tight mb-6 sm:mb-8 flex flex-col items-center uppercase select-text">
            <StaggeredFade text="WITNESS THE" />
            <StaggeredFade text="HIDDEN REALM" className="text-white/95" />
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 0.7, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="text-white/70 font-light leading-relaxed max-w-xs sm:max-w-md mb-8 sm:mb-10 text-sm sm:text-base md:text-lg select-text font-geist text-center"
          >
            An odyssey through delicate living forms,<br className="hidden sm:inline" /> revealed by lens and curiosity.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 2.0 }}
            className="liquid-glass text-white/90 rounded-full px-7 sm:px-10 py-3.5 sm:py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] sm:tracking-[0.2em] shadow-2xl cursor-pointer animate-none"
          >
            Begin the Experience
          </motion.button>
        </div>
      </section>

      {/* SECTION: JOURNEY TIMELINE */}
      <div id="journey">
        <JourneyTimeline />
      </div>

      {/* SECTION 3: CINEMATIC FOOTER WITH CUSTOM LOOPING SYSTEM VIDEO */}
      <footer id="initiatives" className="relative w-full overflow-hidden bg-[#010101] border-t border-white/5 py-16 sm:py-24 px-6 md:px-12 lg:px-16 flex flex-col justify-between min-h-[500px]">
        {/* Looping background video wrapper */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none opacity-50 mix-blend-screen">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center"
            src="https://res.cloudinary.com/dimxynois/video/upload/v1783418729/hf_20260604_125109_19424216-4e2a-4560-b9f2-f1b5f6eb2c2e_camgup.mp4"
          />
        </div>

        {/* Beautiful high-contrast dark vignette gradient masking */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#010101] via-transparent to-[#010101]/70 z-10 pointer-events-none" />

        {/* Premium Grid Content */}
        <div className="relative z-20 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start pb-12 sm:pb-16 border-b border-white/5">
          
          {/* Left Column: Bespoke Branding */}
          <div className="md:col-span-6 flex flex-col items-start">
            <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/50 mb-4 block">
              GLOBAL HACKATHON × DESIGN CRUCIBLE
            </span>
            <h3 className="font-garamond text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-none tracking-tight">
              NOVA
            </h3>
            <h4 className="font-serif italic text-2xl sm:text-3xl text-white/60 font-light mt-2">
              Invent the Infinite
            </h4>
            <p className="text-white/40 font-geist font-light text-sm max-w-sm mt-5 leading-relaxed">
              A 24-hour global crucible where digital paradigms melt into natural structures. Join us to push the boundaries of design, code, and synthetic biology.
            </p>
          </div>

          {/* Right Column: Dynamic Directories */}
          <div className="md:col-span-6 grid grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            <div className="flex flex-col gap-4">
              <span className="font-mono text-[9px] tracking-widest text-white/40 uppercase">01 / EVENT INFO</span>
              <ul className="flex flex-col gap-2.5 font-geist font-light text-xs sm:text-sm text-white/70">
                <li><a href="#discover" onClick={(e) => { e.preventDefault(); document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-white transition-colors duration-300">Overview</a></li>
                <li><a href="#journey" onClick={(e) => { e.preventDefault(); document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-white transition-colors duration-300">Journey Map</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Tracks</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">FAQ</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <span className="font-mono text-[9px] tracking-widest text-white/40 uppercase">02 / ENGAGE</span>
              <ul className="flex flex-col gap-2.5 font-geist font-light text-xs sm:text-sm text-white/70">
                <li><a href="#register-form" onClick={(e) => { e.preventDefault(); document.getElementById("register-form")?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-white transition-colors duration-300">Register</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Prizes</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Sponsors</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Discord</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-4 col-span-2 lg:col-span-1">
              <span className="font-mono text-[9px] tracking-widest text-white/40 uppercase">03 / GUIDELINES</span>
              <ul className="flex flex-col gap-2.5 font-geist font-light text-xs sm:text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors duration-300">Rules</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Conduct</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Privacy</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Metadata & Actions */}
        <div className="relative z-20 w-full max-w-7xl mx-auto pt-8 flex justify-end items-center">
          {/* Scroll back to top */}
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-white/80 hover:text-white shadow-xl cursor-pointer"
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </footer>

    </div>
  );
}
