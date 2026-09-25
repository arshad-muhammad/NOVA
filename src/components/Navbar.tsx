"use client";
import {
  Navbar as AceternityNavbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "./ui/resizable-navbar";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const navItems = [
    { name: "Home", link: isHome ? "#discover" : "/#discover" },
    { name: "About", link: isHome ? "#experience" : "/#experience" },
    { name: "Register", link: "https://unstop.com/p/nova-hackathon-birla-institute-of-technology-science-bits-dubai-campus-1724238" },
    { name: "Sponsors", link: isHome ? "#sponsors" : "/#sponsors" },
    { name: "Contact", link: "/contact" },
    { name: "Team", link: "/team" },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <motion.div 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      // Delaying slightly so it enters elegantly just as the splash screen reveals the page
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1.8 }}
      className="fixed inset-x-0 top-0 z-[100] w-full"
    >
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-0 left-0 w-screen h-[100dvh] bg-black/60 backdrop-blur-md lg:hidden z-0"
          />
        )}
      </AnimatePresence>
      <AceternityNavbar className="top-6 relative z-10">
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo />
          <NavItems items={navItems} />
          <div className="flex items-center gap-4">

            <NavbarButton variant="primary" className="bg-white text-black" href="https://unstop.com/p/nova-hackathon-birla-institute-of-technology-science-bits-dubai-campus-1724238" target="_blank" rel="noopener noreferrer">Register</NavbarButton>
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navItems.map((item, idx) => (
              <a
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative text-neutral-300 dark:text-neutral-300 py-2 border-b border-white/5 w-full uppercase tracking-widest text-xs hover:text-white transition-colors"
              >
                <span className="block">{item.name}</span>
              </a>
            ))}
            <div className="flex w-full flex-col gap-4 mt-2">

              <NavbarButton
                href="https://unstop.com/p/nova-hackathon-birla-institute-of-technology-science-bits-dubai-campus-1724238"
                onClick={() => setIsMobileMenuOpen(false)}
                variant="primary"
                className="w-full bg-white text-black"
                target="_blank"
                rel="noopener noreferrer"
              >
                Register
              </NavbarButton>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </AceternityNavbar>
    </motion.div>
  );
}
