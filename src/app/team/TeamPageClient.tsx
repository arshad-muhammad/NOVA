"use client";

import { useState, useEffect, useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "motion/react";
import Footer from "../../components/Footer";
import TeamCard from "../../components/TeamCard";
import StaggeredFade from "../../components/StaggeredFade";
import { TEAM_MEMBERS, TeamMember } from "../../constants/team";
import { teamFrames } from "../../constants/teamFrames";
import { Users } from "lucide-react";

// Single ultra-high quality background image from the frame sequence
const BACKGROUND_IMAGE_URL = teamFrames[0];

interface TeamPageClientProps {
  org?: "sh" | "mtc";
}

export default function TeamPageClient({ org }: TeamPageClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const containerRef = useRef<HTMLDivElement>(null);
  const [members, setMembers] = useState<TeamMember[]>(TEAM_MEMBERS);

  useEffect(() => {
    fetch("/api/team")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.team && data.team.length > 0) {
          setMembers(data.team);
        }
      })
      .catch(() => {});
  }, []);

  // Smooth hardware-accelerated scroll tracking for 60fps Parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001,
  });

  // Parallax transforms for the background image
  const bgY = useTransform(smoothProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(smoothProgress, [0, 1], [1, 1.12]);

  // Parallax & fade transforms for the hero header text
  const heroY = useTransform(smoothProgress, [0, 0.35], [0, -50]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.35], [1, 0.4]);

  // Helper function to order members by memberId and interleave 2 SH then 2 MTC
  const formatTeamMembersOrder = (list: TeamMember[]): TeamMember[] => {
    const shList = list
      .filter((m) => m.org === "sh")
      .sort((a, b) => (a.memberId || "").localeCompare(b.memberId || "", undefined, { numeric: true, sensitivity: "base" }));

    const mtcList = list
      .filter((m) => m.org === "mtc")
      .sort((a, b) => (a.memberId || "").localeCompare(b.memberId || "", undefined, { numeric: true, sensitivity: "base" }));

    const result: TeamMember[] = [];
    let shIdx = 0;
    let mtcIdx = 0;

    while (shIdx < shList.length || mtcIdx < mtcList.length) {
      for (let i = 0; i < 2 && shIdx < shList.length; i++) {
        result.push(shList[shIdx++]);
      }
      for (let i = 0; i < 2 && mtcIdx < mtcList.length; i++) {
        result.push(mtcList[mtcIdx++]);
      }
    }

    const others = list.filter((m) => m.org !== "sh" && m.org !== "mtc");
    result.push(...others);
    return result;
  };

  // Filter team members based on the organization prop
  const filteredMembers = org
    ? members
        .filter((m) => m.org === org)
        .sort((a, b) => (a.memberId || "").localeCompare(b.memberId || "", undefined, { numeric: true, sensitivity: "base" }))
    : formatTeamMembersOrder(members);

  const handleFilterChange = (path: string) => {
    startTransition(() => {
      router.push(path, { scroll: false });
    });
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-[#010101] text-white overflow-x-hidden flex flex-col pt-28 sm:pt-36"
    >
      {/* ── Fixed Parallax Background Image Container ── */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-black">
        <motion.img
          src={BACKGROUND_IMAGE_URL}
          alt="Team Backdrop"
          style={{ y: bgY, scale: bgScale }}
          className="w-full h-full object-cover object-center opacity-40 transform-gpu will-change-transform"
        />

        {/* Cinematic Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#010101]/60 via-transparent to-[#010101] z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#010101_85%)] z-10" />

        {/* Subtle Ambient Digital Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px] z-20 opacity-30" />

        {/* Silver Lighting Flares */}
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-white/2 rounded-full blur-[140px] z-20" />
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-white/2 rounded-full blur-[140px] z-20" />
      </div>

      {/* ── Parallax Hero Header ── */}
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center flex flex-col items-center mb-12 sm:mb-16 transform-gpu"
      >
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 font-mono text-xs md:text-sm tracking-[0.35em] text-white/40 uppercase mb-4"
        >
          <Users className="w-3.5 h-3.5 text-white/60" />
          <span>GLOBAL ORGANIZING TEAM</span>
        </motion.div>

        <h1 className="font-garamond text-4xl sm:text-6xl md:text-7xl font-normal leading-tight tracking-tight uppercase mb-5 flex flex-col items-center">
          <StaggeredFade text="THE PEOPLE" />
          <StaggeredFade text="BEHIND NOVA" className="text-white/95" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-white/70 font-light leading-relaxed text-xs sm:text-sm md:text-base font-geist max-w-2xl"
        >
          A global collective of developers, designers, and organizers from KVGCE Sphere Hive and Microsoft Tech Club, BITS Pilani Dubai Campus, building the future of code and design.
        </motion.p>
      </motion.div>

      {/* ── Main Interactive Content Layer ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-12 lg:px-16 flex flex-col flex-1">
        
        {/* Organization Filter Tabs */}
        <div className="flex items-center justify-center mb-12 relative w-full px-2">
          <div className="flex items-center justify-start md:justify-center overflow-x-auto no-scrollbar w-full max-w-lg p-1.5 liquid-glass rounded-full border border-white/10 shadow-2xl whitespace-nowrap gap-1 bg-neutral-900/60 backdrop-blur-md">
            <button
              onClick={() => handleFilterChange("/team")}
              disabled={isPending}
              className={`font-mono text-[8px] sm:text-[9px] uppercase font-bold tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                !org 
                  ? "bg-white text-stone-950 shadow-md" 
                  : "text-white/55 hover:text-white hover:bg-white/5"
              }`}
            >
              ALL ASTRONAUTS
            </button>
            <button
              onClick={() => handleFilterChange("/team/sh")}
              disabled={isPending}
              className={`font-mono text-[8px] sm:text-[9px] uppercase font-bold tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                org === "sh" 
                  ? "bg-white text-stone-950 shadow-md" 
                  : "text-white/55 hover:text-white hover:bg-white/5"
              }`}
            >
              SPHERE HIVE [SH]
            </button>
            <button
              onClick={() => handleFilterChange("/team/mtc")}
              disabled={isPending}
              className={`font-mono text-[8px] sm:text-[9px] uppercase font-bold tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                org === "mtc" 
                  ? "bg-white text-stone-950 shadow-md" 
                  : "text-white/55 hover:text-white hover:bg-white/5"
              }`}
            >
              MICROSOFT TECH CLUB [MTC]
            </button>
          </div>
        </div>

        {/* Responsive Team Grid */}
        <div className="relative w-full flex-1 flex flex-col justify-start pb-20">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={org || "all"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-x-8 md:gap-y-12 justify-items-center w-full"
            >
              {filteredMembers.map((member, index) => (
                <TeamCard key={member.id} member={member} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
