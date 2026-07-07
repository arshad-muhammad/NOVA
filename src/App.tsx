import { useState, FormEvent, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Sparkles, Globe, Calendar, MapPin, ArrowUp } from "lucide-react";
import StaggeredFade from "./components/StaggeredFade";

export default function App() {
  // Hacknova Hero Section state
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [time, setTime] = useState("");
  const headlineLetters = Array.from("HACKNOVA");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toUTCString().replace("GMT", "UTC"));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Animation variants for the staggered headline letters (Hacknova intro)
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
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      localStorage.setItem("hacknova_subscribed_email", email);
      setTimeout(() => {
        setEmail("");
      }, 2000);
    }
  };

  return (
    <div className="relative w-full bg-[#010101] text-white overflow-x-hidden">
      
      {/* SECTION 1: HACKNOVA HERO */}
      <section className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-stone-950 select-none">
        {/* Full-screen looping background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
          src="https://res.cloudinary.com/dimxynois/video/upload/v1783414919/animate_this_image_dont_make_cuaamt.mp4"
        />

        {/* Ambient overlay layer */}
        <div className="absolute inset-0 bg-black/30 z-0 pointer-events-none" />

        {/* Top Header */}
        <header className="relative p-6 md:p-10 lg:p-12 flex justify-between items-start z-10 pointer-events-none">
          <div className="flex items-center gap-3 pointer-events-auto">
            <div className="w-8 h-8 rounded-full flex items-center justify-center liquid-glass">
              <Sparkles className="w-4 h-4 text-white/90" />
            </div>
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-white/80">
              HACKNOVA // 2026
            </span>
          </div>

          <div className="flex gap-6 pointer-events-auto">
            <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] tracking-wider text-white/60">
              <Globe className="w-3.5 h-3.5" />
              <span>GLOBAL DEVS WELCOME</span>
            </div>
          </div>
        </header>

        {/* Main Hero Elements */}
        <div className="relative flex-1 flex flex-col justify-end w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pb-24 md:pb-20 lg:pb-24 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end w-full">
            
            {/* Left Column: Headline */}
            <div className="lg:col-span-8 flex flex-col items-start w-full">
              <motion.div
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
              </motion.div>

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
                <span>48H INNOVATION CRUCIBLE</span>
              </div>
            </div>

            {/* Right Column: Pre-registration Form */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end w-full lg:text-right">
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
                        type="email"
                        required
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full sm:flex-1 bg-white/5 focus:bg-white/10 border border-white/10 focus:border-white/30 outline-none rounded-xl py-3 px-4 text-xs font-sans placeholder-white/40 text-white transition-all duration-300"
                      />
                      <button
                        type="submit"
                        className="w-full sm:w-auto bg-white hover:bg-stone-200 text-stone-950 font-mono text-[10px] uppercase font-bold tracking-widest px-5 py-3 rounded-xl flex items-center justify-center gap-1 transition-all duration-300 shadow-lg cursor-pointer shrink-0"
                      >
                        SECURE PASS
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
      <section className="relative w-full h-screen overflow-hidden bg-[#010101] flex flex-col items-center justify-center">
        {/* Full-screen looping background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4"
        />

        {/* Cinematic ambient gradient mask overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#010101]/60 via-transparent to-[#010101]/95 z-10 pointer-events-none" />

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

      {/* SECTION 3: CINEMATIC FOOTER WITH CUSTOM LOOPING SYSTEM VIDEO */}
      <footer className="relative w-full overflow-hidden bg-[#010101] border-t border-white/5 py-16 sm:py-24 px-6 md:px-12 lg:px-16 flex flex-col justify-between min-h-[500px]">
        {/* Looping ambient organic vision system background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none opacity-40 mix-blend-screen"
          src="https://d8j0ntlcm1z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260604_125109_19424216-4e2a-4560-b9f2-f1b5f6eb2c2e.mp4"
        />

        {/* Beautiful high-contrast dark vignette gradient masking */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#010101] via-[#010101]/85 to-[#010101]/95 z-10 pointer-events-none" />

        {/* Premium Grid Content */}
        <div className="relative z-20 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-12 sm:pb-16 border-b border-white/5">
          
          {/* Left Column: Bespoke Branding */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/50 mb-4 block">
              SYNTHETIC BIOSPHERE × DESIGN
            </span>
            <h3 className="font-garamond text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-none tracking-tight">
              HACKNOVA
            </h3>
            <h4 className="font-serif italic text-2xl sm:text-3xl text-white/60 font-light mt-2">
              Organic Visions
            </h4>
            <p className="text-white/40 font-geist font-light text-sm max-w-sm mt-5 leading-relaxed">
              Where digital paradigms melt into natural structures. We explore the unmapped space of cyber-botany and experimental visual engineering.
            </p>
          </div>

          {/* Right Column: Dynamic Directories */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 w-full">
            <div className="flex flex-col gap-4">
              <span className="font-mono text-[9px] tracking-widest text-white/40 uppercase">01 / DISCOVER</span>
              <ul className="flex flex-col gap-2.5 font-geist font-light text-xs sm:text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors duration-300">Wander</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Archive</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Story</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Connect</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <span className="font-mono text-[9px] tracking-widest text-white/40 uppercase">02 / INTERACTIVE</span>
              <ul className="flex flex-col gap-2.5 font-geist font-light text-xs sm:text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors duration-300">Hacknova 2026</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Synthetic Nature</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Hidden Realm</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Metaverse Hybrid</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-4 col-span-2 sm:col-span-1">
              <span className="font-mono text-[9px] tracking-widest text-white/40 uppercase">03 / INITIATIVES</span>
              <ul className="flex flex-col gap-2.5 font-geist font-light text-xs sm:text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors duration-300">Open Source</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Cyber-Botany</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Legacy Systems</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Metadata & Actions */}
        <div className="relative z-20 w-full max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center sm:items-start gap-2">
            <span className="font-mono text-[9px] tracking-widest text-white/30 uppercase text-center sm:text-left">
              © 2026 HACKNOVA & ORGANIC VISIONS. ALL RIGHTS RESERVED.
            </span>
            <span className="font-mono text-[9px] tracking-widest text-white/20 uppercase hidden sm:inline">
              CRAFTED TO DISRUPT AND INSPIRE • STANDALONE EXPERIMENT
            </span>
          </div>

          {/* Real-time Session Status */}
          <div className="flex items-center gap-2.5 bg-white/5 border border-white/5 px-4 py-2 rounded-full font-mono text-[10px] tracking-wider text-white/50 shadow-inner">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>ACTIVE SESSION // {time || "SYNCING..."}</span>
          </div>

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
