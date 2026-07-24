import type { Metadata } from "next";
import Footer from "@/src/components/Footer";

export const metadata: Metadata = {
  title: "Code of Conduct | NOVA 2026",
  description:
    "Community standards, ethical guidelines, anti-harassment policy, and enforcement protocols for NOVA 2026 International Innovation Program & Dubai Hackathon.",
  alternates: {
    canonical: "/conduct",
  },
  openGraph: {
    title: "Code of Conduct | NOVA 2026",
    description:
      "Community standards, ethical guidelines, anti-harassment policy, and enforcement protocols for NOVA 2026.",
    url: "https://nova.spherehive.in/conduct",
  },
};

export default function ConductPage() {
  const conductSections = [
    {
      id: "01",
      title: "Our Commitment",
      description:
        "NOVA is committed to providing a safe, respectful, inclusive, and harassment-free experience for all participants, mentors, judges, organizers, and partners regardless of gender, sexual orientation, disability, physical appearance, race, ethnicity, or technical skill level."
    },
    {
      id: "02",
      title: "Expected Behavior",
      items: [
        "Be inclusive, welcoming, respectful, and empathetic towards fellow participants.",
        "Engage in constructive discussions and value diverse perspectives and technical ideas.",
        "Maintain academic and professional integrity across all project submissions and pitches.",
        "Respect event venue guidelines, physical infrastructure, and online communication channels."
      ]
    },
    {
      id: "03",
      title: "Unacceptable Behavior",
      items: [
        "Harassment, intimidation, discrimination, or offensive verbal or written comments in any form.",
        "Plagiarism, code theft, or deliberate misrepresentation of intellectual property.",
        "Sustained disruption of workshops, pitch sessions, roadshows, or online channels.",
        "Unauthorized access or cyber threats against NOVA event platforms, servers, or partner systems."
      ]
    },
    {
      id: "04",
      title: "Enforcement & Incident Reporting",
      items: [
        "Participants asked to stop any unacceptable behavior are expected to comply immediately.",
        "Organizers reserve the right to disqualify any participant or team found violating this Code of Conduct.",
        "Incidents can be reported directly to the NOVA Organising Committee or via community leaders at host campuses.",
        "Reports will be reviewed rapidly with strict confidentiality and appropriate administrative or legal action taken."
      ]
    }
  ];

  return (
    <main className="relative w-full min-h-screen bg-[#010101] text-white pt-32 sm:pt-40 flex flex-col justify-between overflow-x-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/2 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none z-0 opacity-40" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col px-6 md:px-12 lg:px-16 pb-16 w-full flex-1">
        {/* Page Header */}
        <div className="mb-16 text-center md:text-left border-b border-white/5 pb-12">
          <span className="font-mono text-xs md:text-sm tracking-[0.35em] text-white/40 uppercase mb-4 block">
            COMMUNITY STANDARDS
          </span>
          <h1 className="font-garamond text-4xl sm:text-6xl md:text-7xl font-normal text-white uppercase tracking-tight leading-tight">
            CODE OF CONDUCT
          </h1>
          <p className="font-geist text-white/70 font-light text-base sm:text-lg max-w-2xl mt-4 leading-relaxed">
            Fostering an open, respectful, and ethical environment across all online challenges, college roadshows, and the Dubai Grand Finale.
          </p>
        </div>

        {/* Conduct Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {conductSections.map((section) => (
            <div
              key={section.id}
              className="liquid-glass rounded-2xl p-6 sm:p-8 flex flex-col gap-4 border border-white/5 hover:border-white/15 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <span className="font-mono text-xs font-semibold text-white/30 group-hover:text-white/60 transition-colors">
                  PROTOCOL {section.id}
                </span>
                <span className="w-2 h-2 rounded-full bg-white/40 group-hover:bg-white transition-colors" />
              </div>

              <h2 className="font-garamond text-2xl text-white font-normal tracking-wide">
                {section.title}
              </h2>

              {section.description && (
                <p className="font-geist text-sm text-stone-300/80 font-light leading-relaxed">
                  {section.description}
                </p>
              )}

              {section.items && (
                <ul className="flex flex-col gap-3 font-geist text-sm text-stone-300/80 font-light leading-relaxed">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-white/40 font-mono text-xs mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-20 w-full">
        <Footer />
      </div>
    </main>
  );
}
