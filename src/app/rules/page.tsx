import type { Metadata } from "next";
import Footer from "@/src/components/Footer";

export const metadata: Metadata = {
  title: "Official Program Rules | NOVA 2026",
  description:
    "Official competition rules, track requirements, intellectual property policies, and evaluation criteria for NOVA 2026 International Innovation Program & Dubai Hackathon.",
  alternates: {
    canonical: "/rules",
  },
  openGraph: {
    title: "Official Program Rules | NOVA 2026",
    description:
      "Official competition rules, track requirements, intellectual property policies, and evaluation criteria for NOVA 2026.",
    url: "https://nova.spherehive.in/rules",
  },
};

export default function RulesPage() {
  const ruleSections = [
    {
      id: "01",
      title: "Eligibility & Team Composition",
      items: [
        "Open to university students, researchers, and early-career innovators worldwide. No geographical restrictions.",
        "Participation is structured in teams of 2 to 4 members.",
        "Cross-institutional and inter-college team compositions are fully allowed.",
        "100% free registration across all qualification tracks."
      ]
    },
    {
      id: "02",
      title: "Qualification Tracks & Structure",
      items: [
        "Track A (IIT Hackathon Series): On-ground qualifier hackathons hosted across 3 IITs (August, September, October 2026).",
        "Track B (College Hackathon Series): On-ground qualifier hackathons hosted across 3 non-IIT partner colleges.",
        "Track C (Global Online Submission Route): Online submission of problem statements, pitch decks, and demo videos open globally.",
        "Winners and top teams from Tracks A, B, and C earn direct qualification to the International Grand Finale in Dubai."
      ]
    },
    {
      id: "03",
      title: "Project Originality & Intellectual Property",
      items: [
        "All code, design assets, and prototype materials submitted must be built during or explicitly developed for the program.",
        "Use of existing open-source libraries, public SDKs, and pre-trained models is permitted, provided they are cited in the submission documentation.",
        "Participants retain 100% ownership of their intellectual property (IP) and project source code."
      ]
    },
    {
      id: "04",
      title: "Submission Requirements",
      items: [
        "Submissions must include a functional code repository / prototype link, a 2-3 minute video demonstration, and a project summary slide.",
        "Project entries must explicitly state which program theme or track they are competing under.",
        "Late submissions past official track deadlines will not be evaluated."
      ]
    },
    {
      id: "05",
      title: "Judging & Evaluation Criteria",
      items: [
        "Innovation & Originality (30%): Uniqueness of approach and novel technical/design paradigm.",
        "Technical Execution (30%): Depth of engineering, software architecture, and functional implementation.",
        "Practical Impact & Viability (20%): Real-world applicability, scalability, and market relevance.",
        "Pitch & Presentation (20%): Clarity of communication, demo quality, and structural presentation."
      ]
    },
    {
      id: "06",
      title: "Grand Finale Protocol (Dubai)",
      items: [
        "Direct finalists must present on-ground at BITS Pilani Dubai Campus on November 14 & 15, 2026.",
        "Finalists will pitch live to an international jury of tech executives, venture capitalists, and academic judges.",
        "Decisions made by the NOVA Grand Jury are final and binding."
      ]
    }
  ];

  return (
    <main className="relative w-full min-h-screen bg-[#010101] text-white pt-32 sm:pt-40 pb-16 px-6 md:px-12 lg:px-16 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/2 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none z-0 opacity-40" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col">
        {/* Page Header */}
        <div className="mb-16 text-center md:text-left border-b border-white/5 pb-12">
          <span className="font-mono text-xs md:text-sm tracking-[0.35em] text-white/40 uppercase mb-4 block">
            GOVERNANCE & PROTOCOLS
          </span>
          <h1 className="font-garamond text-4xl sm:text-6xl md:text-7xl font-normal text-white uppercase tracking-tight leading-tight">
            OFFICIAL PROGRAM RULES
          </h1>
          <p className="font-geist text-white/70 font-light text-base sm:text-lg max-w-2xl mt-4 leading-relaxed">
            Standardized guidelines governing participation, submissions, evaluation criteria, and the Dubai Grand Finale for NOVA 2026.
          </p>
        </div>

        {/* Rules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {ruleSections.map((section) => (
            <div
              key={section.id}
              className="liquid-glass rounded-2xl p-6 sm:p-8 flex flex-col gap-4 border border-white/5 hover:border-white/15 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <span className="font-mono text-xs font-semibold text-white/30 group-hover:text-white/60 transition-colors">
                  SECTION {section.id}
                </span>
                <span className="w-2 h-2 rounded-full bg-white/40 group-hover:bg-white transition-colors" />
              </div>

              <h2 className="font-garamond text-2xl text-white font-normal tracking-wide">
                {section.title}
              </h2>

              <ul className="flex flex-col gap-3 font-geist text-sm text-stone-300/80 font-light leading-relaxed">
                {section.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-white/40 font-mono text-xs mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
