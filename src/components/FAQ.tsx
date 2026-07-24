"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Globe, FileText, HelpCircle } from "lucide-react";

interface FAQItem {
  id: string;
  category: "general" | "roadshows" | "finale";
  question: string;
  answer: string;
  link?: { href: string; label: string };
}

const faqData: FAQItem[] = [
  {
    id: "faq-1",
    category: "general",
    question: "What is the NOVA Innovation Program?",
    answer: "NOVA is a four-month international innovation program running from August to November 2026, organized jointly by KVGCE Sphere Hive and the Microsoft Tech Club, BITS Pilani Dubai Campus. It bridges academic research, software development, and product design sprint qualifiers across multiple colleges into a single international hackathon finale in Dubai."
  },
  {
    id: "faq-2",
    category: "general",
    question: "Who is eligible to participate?",
    answer: "Eligibility is open globally to all university students, academic researchers, and early-career software/hardware developers. NOVA welcomes participants of all technical and creative disciplines who are passionate about building real-world solutions."
  },
  {
    id: "faq-3",
    category: "general",
    question: "Are there any entry fees or registration charges?",
    answer: "No, participation in all Roadshow qualifiers, the Global Online Challenge, mentorship sessions, and the Grand Finale in Dubai is 100% free of charge. Open-source tools, cloud platform credits, and qualifier access are fully sponsored."
  },
  {
    id: "faq-4",
    category: "roadshows",
    question: "How do I qualify for the Grand Finale?",
    answer: "Teams can qualify through three main paths: Track A (IIT qualifiers & regional builds), Track B (non-IIT partner campus roadshows), or Track C (Global Online Submission via Unstop/HackerEarth). Winning teams from physical qualifiers and top submissions from the online track secure direct final invitations."
  },
  {
    id: "faq-5",
    category: "roadshows",
    question: "What are the rules regarding team formations?",
    answer: "Teams must consist of 2 to 4 members. Cross-institutional, cross-college, and cross-departmental team configurations are fully permitted. Solo applicants can register and form groups during the online matching phase."
  },
  {
    id: "faq-6",
    category: "finale",
    question: "Where and when will the Grand Finale take place?",
    answer: "The international Grand Finale hackathon is scheduled for November 14 & 15, 2026, hosted physically at the BITS Pilani Dubai Campus in Dubai International Academic City, UAE. Finalists will pitch directly to global tech executives, VCs, and academic judges."
  },
  {
    id: "faq-7",
    category: "general",
    question: "How can I contact the organizing team or get support?",
    answer: "You can reach out directly to the NOVA program committee, KVGCE Sphere Hive, and Microsoft Tech Club co-organizers via our official Contact Hub. Submit inquiries regarding roadshows, sponsorships, or the Dubai finale.",
    link: { href: "/contact", label: "Visit Official Contact Page" }
  }
];

const CATEGORIES = [
  { id: "all", label: "ALL" },
  { id: "general", label: "GENERAL" },
  { id: "roadshows", label: "ROADSHOWS" },
  { id: "finale", label: "FINALE" }
];

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);

  // Filter FAQ items dynamically based on active category and search query
  const filteredFaq = useMemo(() => {
    return faqData.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;
      const matchesSearch = 
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  return (
    <section id="faq" className="relative w-full bg-[#010101] py-24 md:py-32 px-6 md:px-12 lg:px-16 border-t border-white/5 overflow-hidden select-none">
      
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-gradient-to-tr from-pink-500/10 to-transparent blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-gradient-to-br from-[#00f0ff]/5 to-transparent blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative z-10">
        
        {/* Left Column: Title and Filters */}
        <div className="lg:col-span-4 flex flex-col justify-start lg:sticky lg:top-28 h-fit">
          <span className="text-white/40 text-xs md:text-sm font-mono tracking-[0.35em] uppercase mb-3">
            QUESTIONS & ANSWERS
          </span>
          <h2 className="font-garamond text-4xl sm:text-5xl lg:text-6xl text-white font-normal uppercase tracking-wide leading-tight mb-6">
            FREQUENTLY ASKED
          </h2>
          <p className="font-sans text-sm text-stone-400 font-light leading-relaxed mb-8 max-w-sm">
            Everything you need to know about the NOVA Innovation Program, roadshows, and Grand Finale eligibility.
          </p>

          {/* Search bar */}
          <div className="relative w-full mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white/[0.02] border border-white/5 rounded-2xl font-sans text-xs text-white placeholder-white/35 focus:outline-none focus:border-white/20 transition-all duration-300"
            />
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setOpenId(null);
                  }}
                  className={`px-4 py-2 border rounded-full font-mono text-[10px] tracking-widest cursor-pointer transition-all duration-300 ${
                    isActive 
                      ? "bg-white/10 text-white border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                      : "bg-transparent text-white/45 border-white/5 hover:text-white/80 hover:border-white/15"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Accordions List */}
        <div className="lg:col-span-8">
          <motion.div layout className="flex flex-col gap-4">
            <AnimatePresence mode="popLayout">
              {filteredFaq.length > 0 ? (
                filteredFaq.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <AccordionItem
                      item={item}
                      isOpen={openId === item.id}
                      onToggle={() => setOpenId(openId === item.id ? null : item.id)}
                    />
                  </motion.div>
                ))
              ) : (
                <motion.div
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full text-center py-16 font-sans text-xs text-white/30 tracking-widest uppercase"
                >
                  No matching questions found.
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

function AccordionItem({ item, isOpen, onToggle }: { item: FAQItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div 
      className={`liquid-glass rounded-2xl transition-all duration-300 border border-white/[0.03] ${
        isOpen ? "bg-white/[0.04] border-white/10 shadow-[0_0_25px_rgba(255,255,255,0.02)]" : "hover:border-white/[0.08]"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex justify-between items-center p-6 text-left focus:outline-none cursor-pointer group"
      >
        <span className="font-serif text-lg md:text-xl text-white/90 group-hover:text-white transition-colors duration-300 font-normal leading-snug">
          {item.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="text-white/30 group-hover:text-white/60 shrink-0 ml-4 transition-colors duration-300"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.span>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-white/5 text-stone-300 text-xs md:text-sm leading-relaxed font-sans font-light pt-4 flex flex-col items-start gap-3">
              <p>{item.answer}</p>
              {item.link && (
                <a
                  href={item.link.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-xs uppercase tracking-wider transition-all duration-300 group/link"
                >
                  <span>{item.link.label}</span>
                  <span className="group-hover/link:translate-x-1 transition-transform duration-300">→</span>
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
