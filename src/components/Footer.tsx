"use client";

import { usePathname, useRouter } from "next/navigation";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (pathname === "/") {
      e.preventDefault();
      const el = document.getElementById(targetId);
      if (el) {
        const yOffset = -40;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  };

  const scrollToTop = () => {
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push("/");
    }
  };

  return (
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
              <li>
                <a 
                  href="/#discover" 
                  onClick={(e) => handleNavClick(e, "discover")} 
                  className="hover:text-white transition-colors duration-300"
                >
                  Overview
                </a>
              </li>
              <li>
                <a 
                  href="/#timeline" 
                  onClick={(e) => handleNavClick(e, "timeline")} 
                  className="hover:text-white transition-colors duration-300"
                >
                  Timeline
                </a>
              </li>
              <li>
                <a 
                  href="/#qualification" 
                  onClick={(e) => handleNavClick(e, "qualification")} 
                  className="hover:text-white transition-colors duration-300"
                >
                  Qualification
                </a>
              </li>
              <li>
                <a 
                  href="/#faq" 
                  onClick={(e) => handleNavClick(e, "faq")} 
                  className="hover:text-white transition-colors duration-300"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-mono text-[9px] tracking-widest text-white/40 uppercase">02 / ENGAGE</span>
            <ul className="flex flex-col gap-2.5 font-geist font-light text-xs sm:text-sm text-white/70">
              <li>
                <a 
                  href="/#tracks" 
                  onClick={(e) => handleNavClick(e, "tracks")} 
                  className="hover:text-white transition-colors duration-300"
                >
                  Tracks
                </a>
              </li>
              <li>
                <a 
                  href="/#prizes" 
                  onClick={(e) => handleNavClick(e, "prizes")} 
                  className="hover:text-white transition-colors duration-300"
                >
                  Prizes
                </a>
              </li>
              <li>
                <a 
                  href="/#sponsors" 
                  onClick={(e) => handleNavClick(e, "sponsors")} 
                  className="hover:text-white transition-colors duration-300"
                >
                  Sponsors
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4 col-span-2 lg:col-span-1">
            <span className="font-mono text-[9px] tracking-widest text-white/40 uppercase">03 / GUIDELINES</span>
            <ul className="flex flex-col gap-2.5 font-geist font-light text-xs sm:text-sm text-white/70">
              <li><a href="/rules" className="hover:text-white transition-colors duration-300">Rules</a></li>
              <li><a href="/conduct" className="hover:text-white transition-colors duration-300">Conduct</a></li>
              <li><a href="/privacy" className="hover:text-white transition-colors duration-300">Privacy</a></li>
              <li><a href="/team" className="hover:text-white transition-colors duration-300">Team Page</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors duration-300">Contact Us</a></li>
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
  );
}
