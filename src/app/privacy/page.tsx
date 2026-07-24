import type { Metadata } from "next";
import Footer from "@/src/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | NOVA 2026",
  description:
    "Privacy policy, data collection, participant rights, and security protocols for NOVA 2026 International Innovation Program & Dubai Hackathon.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy | NOVA 2026",
    description:
      "Privacy policy, data collection, participant rights, and security protocols for NOVA 2026.",
    url: "https://nova.spherehive.in/privacy",
  },
};

export default function PrivacyPage() {
  const privacySections = [
    {
      id: "01",
      title: "Data We Collect",
      items: [
        "Personal details submitted during registration (e.g., name, email address, institution, contact number, country).",
        "Team and project details (e.g., team name, problem statement, repository links, pitch video URLs).",
        "Technical telemetry logs standard for web application analytics and performance monitoring."
      ]
    },
    {
      id: "02",
      title: "How We Use Your Data",
      items: [
        "To manage participant registrations, verify eligibility, and structure competition tracks.",
        "To communicate critical event updates, track deadlines, and Grand Finale invitations.",
        "To evaluate project submissions and issue digital certificates of participation and achievement."
      ]
    },
    {
      id: "03",
      title: "Data Sharing & Protection",
      items: [
        "Data is shared strictly between official co-organizers: KVGCE Sphere Hive and Microsoft Tech Club, BITS Pilani Dubai Campus.",
        "Participant data is never sold or rented to third-party advertisers.",
        "Official sponsors receive participant details solely for legitimate recruitment or prize fulfillment when explicit consent is provided."
      ]
    },
    {
      id: "04",
      title: "Participant Rights & Security",
      items: [
        "Participants may request access to, correction of, or deletion of their personal information at any time before the finale.",
        "All data transmissions are encrypted using standard TLS protocols.",
        "For privacy inquiries or data requests, contact spherehive@kvgce.ac.in."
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
            DATA PROTECTION PROTOCOLS
          </span>
          <h1 className="font-garamond text-4xl sm:text-6xl md:text-7xl font-normal text-white uppercase tracking-tight leading-tight">
            PRIVACY POLICY
          </h1>
          <p className="font-geist text-white/70 font-light text-base sm:text-lg max-w-2xl mt-4 leading-relaxed">
            Transparency on how participant information is collected, processed, secured, and respected during NOVA 2026.
          </p>
        </div>

        {/* Privacy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {privacySections.map((section) => (
            <div
              key={section.id}
              className="liquid-glass rounded-2xl p-6 sm:p-8 flex flex-col gap-4 border border-white/5 hover:border-white/15 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <span className="font-mono text-xs font-semibold text-white/30 group-hover:text-white/60 transition-colors">
                  CLAUSE {section.id}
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

      <div className="relative z-20 w-full">
        <Footer />
      </div>
    </main>
  );
}
