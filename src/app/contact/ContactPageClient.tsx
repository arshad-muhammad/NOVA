"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Mail, MapPin, Globe, Send, CheckCircle2, MessageSquare, Sparkles, ShieldCheck } from "lucide-react";
import Footer from "@/src/components/Footer";

export default function ContactPageClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Parallax transforms for dynamic background movement
  const bgY = useTransform(smoothProgress, [0, 1], ["0%", "-15%"]);
  const bgScale = useTransform(smoothProgress, [0, 1], [1.05, 1.2]);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState)
      });
    } catch (err) {
      console.error("Form submission notice:", err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#010101] text-white flex flex-col justify-between overflow-x-hidden">
      {/* ── Fixed Full-Coverage Animated Parallax Background Image ── */}
      <div className="fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-none select-none">
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="relative w-full h-full"
        >
          <img
            src="https://res.cloudinary.com/dimxynois/image/upload/v1784857051/ChatGPT_Image_Jul_24_2026_07_06_01_AM_lw4iqf.png"
            alt="Contact Backdrop"
            className="w-full h-full object-cover object-center brightness-90 opacity-65"
          />
        </motion.div>

        {/* Minimal Vignettes for high image visibility & clear card contrast */}
        <div className="absolute top-0 inset-x-0 h-36 bg-gradient-to-b from-[#010101] to-transparent z-10" />
        <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-[#010101] to-transparent z-10" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full pt-28 pb-20 px-4 md:px-8 lg:px-16 flex-1 flex flex-col items-center">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-white/[0.02] rounded-full blur-[140px] pointer-events-none z-10" />
        <div className="absolute bottom-10 left-10 w-[400px] h-[200px] bg-white/[0.015] rounded-full blur-[120px] pointer-events-none" />

        {/* Header Section */}
        <div className="relative z-10 max-w-4xl mx-auto text-center mb-16 sm:mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-garamond text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-white mb-6 uppercase"
          >
            GET IN TOUCH
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-geist font-light text-stone-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Have questions about the roadshows, online innovation challenges, sponsorships, or the Grand Finale at BITS Pilani Dubai Campus? Reach out to our organizing committee.
          </motion.p>
        </div>

        {/* Main Grid: Form + Info Cards */}
        <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-7 liquid-glass rounded-3xl p-6 sm:p-8 md:p-10 border border-white/10 shadow-2xl relative"
          >
            <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-2 flex items-center gap-3">
              <MessageSquare className="w-6 h-6 text-white/60" />
              Send a Message
            </h2>
            <p className="font-geist text-xs sm:text-sm text-stone-400 font-light mb-8">
              Fill out the form below and our team will get back to you within 24 hours.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center flex flex-col items-center justify-center gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="font-serif text-2xl text-white">Message Transmitted</h3>
                <p className="font-geist text-sm text-stone-300 max-w-md">
                  Thank you for reaching out! Our organizing team has received your transmission and will follow up shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({ name: "", email: "", subject: "General Inquiry", message: "" });
                  }}
                  className="mt-4 px-6 py-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 font-mono text-xs text-white uppercase tracking-widest transition-all cursor-pointer"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-xs uppercase tracking-widest text-stone-400">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Alex Morgan"
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 transition-colors font-geist"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-xs uppercase tracking-widest text-stone-400">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="e.g. alex@university.edu"
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 transition-colors font-geist"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-mono text-xs uppercase tracking-widest text-stone-400">Subject</label>
                  <select
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 transition-colors font-geist cursor-pointer"
                  >
                    <option value="General Inquiry" className="bg-stone-900">General Inquiry</option>
                    <option value="Roadshow Qualifiers" className="bg-stone-900">Roadshow Qualifiers</option>
                    <option value="Sponsorship & Partnerships" className="bg-stone-900">Sponsorship & Partnerships</option>
                    <option value="Grand Finale Dubai" className="bg-stone-900">Grand Finale (Dubai)</option>
                    <option value="Technical Support" className="bg-stone-900">Technical Support</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-mono text-xs uppercase tracking-widest text-stone-400">Message *</label>
                  <textarea
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="How can our team assist you?"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 transition-colors font-geist resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-white text-stone-950 hover:bg-stone-200 font-mono text-xs uppercase font-bold tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 mt-2"
                >
                  {isSubmitting ? (
                    <span>TRANSMITTING...</span>
                  ) : (
                    <>
                      <span>TRANSMIT MESSAGE</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Right Column: Organization Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Co-Organizers Card */}
            <div className="liquid-glass rounded-3xl p-6 sm:p-8 border border-white/10 flex flex-col gap-5">
              <h3 className="font-mono text-xs tracking-widest uppercase text-white/50 border-b border-white/10 pb-3">
                OFFICIAL CO-ORGANIZERS
              </h3>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white shrink-0 mt-0.5">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base text-white font-medium">KVGCE Sphere Hive</h4>
                    <p className="font-geist text-xs text-stone-400 font-light mt-0.5">
                      Innovation & Execution Protocol Lead
                    </p>
                    <a
                      href="https://spherehive.in"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block font-mono text-[11px] text-white/70 hover:text-white underline underline-offset-4 mt-1"
                    >
                      spherehive.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-white/5">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base text-white font-medium">Microsoft Tech Club</h4>
                    <p className="font-geist text-xs text-stone-400 font-light mt-0.5">
                      BITS Pilani Dubai Campus Co-Organizer
                    </p>
                    <span className="inline-block font-mono text-[11px] text-white/70 mt-1">
                      BITS Pilani Dubai Campus, UAE
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Email Contact Card */}
            <div className="liquid-glass rounded-3xl p-6 sm:p-8 border border-white/10 flex flex-col gap-4">
              <h3 className="font-mono text-xs tracking-widest uppercase text-white/50 border-b border-white/10 pb-3">
                DIRECT CHANNELS
              </h3>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-geist text-xs text-stone-400">KVGCE Sphere Hive Email</span>
                    <a
                      href="mailto:spherehive@kvgce.ac.in"
                      className="font-mono text-xs text-white hover:underline underline-offset-4 font-medium break-all"
                    >
                      spherehive@kvgce.ac.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-white/5">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-geist text-xs text-stone-400">Microsoft Tech Club Email</span>
                    <a
                      href="mailto:microsofttechclub@dubai.bits-pilani.ac.in"
                      className="font-mono text-xs text-white hover:underline underline-offset-4 font-medium break-all"
                    >
                      microsofttechclub@dubai.bits-pilani.ac.in
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Grand Finale Venue Card */}
            <div className="liquid-glass rounded-3xl p-6 sm:p-8 border border-white/10 flex flex-col gap-4">
              <h3 className="font-mono text-xs tracking-widest uppercase text-white/50 border-b border-white/10 pb-3">
                GRAND FINALE VENUE
              </h3>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif text-base text-white font-medium">BITS Pilani Dubai Campus</h4>
                  <p className="font-geist text-xs text-stone-300 font-light mt-1 leading-relaxed">
                    Dubai International Academic City,<br />
                    P.O. Box 345055, Dubai, United Arab Emirates
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Footer Section */}
      <div className="relative z-20 w-full">
        <Footer />
      </div>
    </div>
  );
}
