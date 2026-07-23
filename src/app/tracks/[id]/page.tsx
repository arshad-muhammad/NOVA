import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { tracksInfo } from "@/src/constants/tracks";
import JsonLd from "@/src/components/JsonLd";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return [{ id: "a" }, { id: "b" }, { id: "c" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const trackId = resolvedParams.id.toLowerCase();
  const track = tracksInfo[trackId as keyof typeof tracksInfo];

  if (!track) {
    return {
      title: "Track Not Found",
    };
  }

  return {
    title: `${track.label}: ${track.title} | NOVA 2026`,
    description: track.description,
    keywords: [
      `NOVA ${track.label}`,
      track.title,
      "NOVA Hackathon Track",
      "Dubai Hackathon Qualifier",
      "Innovation Sprint",
    ],
    alternates: {
      canonical: `/tracks/${trackId}`,
    },
    openGraph: {
      title: `${track.label}: ${track.title} | NOVA 2026`,
      description: track.description,
      url: `https://nova.spherehive.in/tracks/${trackId}`,
    },
  };
}

export default async function TrackPage({ params }: PageProps) {
  const resolvedParams = await params;
  const trackId = resolvedParams.id.toLowerCase();
  const track = tracksInfo[trackId as keyof typeof tracksInfo];

  if (!track) {
    notFound();
  }

  return (
    <main className="relative w-full bg-[#010101] min-h-screen flex flex-col items-center overflow-hidden p-6 md:p-12">
      {/* Schema Microdata */}
      <JsonLd type="track" trackId={trackId} trackTitle={track.title} trackDescription={track.description} />

      {/* ── Starfield ─────────────────────────────────────── */}
      <div
        className="absolute inset-0 opacity-[0.15] pointer-events-none z-0"
        style={{
          backgroundImage: `
            radial-gradient(1px 1px at 20px 40px,#fff,transparent),
            radial-gradient(1px 1px at 80px 120px,#fff,transparent),
            radial-gradient(1px 1px at 150px 60px,#fff,transparent),
            radial-gradient(1px 1px at 220px 180px,#fff,transparent),
            radial-gradient(1.5px 1.5px at 60px 200px,#fff,transparent),
            radial-gradient(1px 1px at 300px 90px,#fff,transparent)
          `,
          backgroundRepeat: "repeat",
          backgroundSize: "340px 240px",
        }}
      />

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center mt-12 md:mt-24">
        <Link 
          href="/#tracks" 
          className="mb-12 font-mono text-[10px] md:text-xs tracking-widest text-stone-400 hover:text-white transition-colors uppercase flex items-center gap-2 self-start"
        >
          ← Back to Tracks
        </Link>
        
        <span className="font-mono text-xs md:text-sm tracking-[0.28em] text-white/50 uppercase mb-4">
          {track.label}
        </span>
        
        <h1 className="font-garamond text-4xl sm:text-5xl md:text-7xl font-normal text-white text-center mb-6">
          {track.title}
        </h1>
        
        <div className="w-16 h-[1px] bg-white/20 mb-10" />
        
        <p className="text-stone-300 text-sm md:text-base text-center max-w-2xl leading-relaxed mb-16">
          {track.description}
        </p>

        {/* Qualifier Events Grid */}
        <div className="w-full mt-4">
          <h2 className="font-garamond text-2xl md:text-3xl text-white font-normal uppercase tracking-wide mb-8 text-left border-b border-white/5 pb-4">
            Qualifier Events
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {track.events.map((event, idx) => {
              const isLocked = event.status === "locked";
              return (
                <div
                  key={event.id}
                  className={`w-full liquid-glass rounded-2xl p-6 flex flex-col justify-between min-h-[350px] transition-all duration-300 border border-white/[0.03] ${
                    isLocked ? "opacity-50" : "hover:border-white/15 hover:shadow-2xl hover:shadow-black/35"
                  } ${track.events.length === 1 ? "md:col-span-3 md:max-w-xl md:mx-auto" : ""}`}
                >
                  <div>
                    {/* Top Meta Bar */}
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-mono text-[9px] tracking-widest text-white/40 uppercase">
                        EVENT 0{idx + 1}
                      </span>
                      <span className="font-mono text-[9px] tracking-wider text-white/50">
                        {event.date}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-2xl text-white font-normal leading-tight mb-1 text-left">
                      {event.title}
                    </h3>
                    <span className="font-mono text-[10px] tracking-widest text-white/50 uppercase block mb-4 text-left">
                      {event.institution}
                    </span>

                    {/* Divider */}
                    <div className="w-8 h-[1px] bg-white/20 mb-4" />

                    {/* Details Bullet List */}
                    <ul className="space-y-2 text-left">
                      {event.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2 font-sans text-xs text-stone-300/80 leading-relaxed">
                          <span className="text-white/25 mt-0.5">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Register Button */}
                  {isLocked ? (
                    <div className="w-full mt-6 py-2.5 bg-white/[0.01] border border-white/5 text-center text-xs font-mono tracking-widest uppercase text-white/30 rounded-lg select-none">
                      Yet to Reveal
                    </div>
                  ) : (
                    <a
                      href={event.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full mt-6 py-2.5 bg-white/[0.03] hover:bg-white/[0.08] border border-white/25 hover:border-white/50 text-center text-xs font-mono tracking-widest uppercase text-white rounded-lg transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.05)] cursor-pointer"
                    >
                      Register Now
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
