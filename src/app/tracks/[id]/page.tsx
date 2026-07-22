import Link from "next/link";
import { notFound } from "next/navigation";
import { tracksInfo } from "@/src/constants/tracks";

export default async function TrackPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const trackId = resolvedParams.id.toLowerCase();
  const track = tracksInfo[trackId as keyof typeof tracksInfo];

  if (!track) {
    notFound();
  }

  return (
    <main className="relative w-full bg-[#010101] min-h-screen flex flex-col items-center overflow-hidden p-6 md:p-12">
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

        <div className="w-full bg-white/[0.02] border border-white/[0.08] rounded-2xl p-6 md:p-12 backdrop-blur-sm flex flex-col gap-6">
          <h2 className="font-serif text-xl md:text-2xl text-white">Additional Details</h2>
          <div className="w-full h-[1px] bg-white/10" />
          <ul className="space-y-4">
            {track.details.map((detail, idx) => (
              <li key={idx} className="flex items-start gap-4 text-stone-300 text-sm md:text-base leading-relaxed">
                <span className="text-emerald-500/70 mt-0.5 text-xs">✦</span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
