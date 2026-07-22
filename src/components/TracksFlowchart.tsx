"use client"

import { forwardRef, useRef, type ReactNode } from "react"
import { cn } from "../lib/utils"
import { AnimatedBeam } from "./magicui/animated-beam"
import { MapPin, Globe, Trophy, Users, MonitorPlay } from "lucide-react"
import { useTransform, MotionValue, useMotionValue } from "framer-motion"

const IconNode = forwardRef<
  HTMLDivElement,
  { className?: string; title: string; subtitle?: string; icon: ReactNode }
>(({ className, title, subtitle, icon }, ref) => {
  return (
    <div className="flex flex-col items-center justify-center gap-2 z-10 w-16 md:w-20 text-center">
      <div
        ref={ref}
        className={cn(
          "flex size-10 md:size-12 items-center justify-center rounded-full border border-white/20 bg-black shadow-md",
          className
        )}
      >
        {icon}
      </div>
      <div>
        <h4 className="font-serif text-[10px] md:text-xs text-white leading-tight">{title}</h4>
        {subtitle && <p className="font-mono text-[7px] md:text-[8px] text-stone-500 mt-0.5 tracking-wider uppercase">{subtitle}</p>}
      </div>
    </div>
  )
})
IconNode.displayName = "IconNode"

IconNode.displayName = "IconNode"

export function TracksFlowchart({
  className,
  progress,
}: {
  className?: string
  progress?: MotionValue<number>
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const trackARef = useRef<HTMLDivElement>(null)
  const trackBRef = useRef<HTMLDivElement>(null)
  const trackCRef = useRef<HTMLDivElement>(null)
  
  const indiaRef = useRef<HTMLDivElement>(null)
  const onlineRef = useRef<HTMLDivElement>(null)
  
  const finaleRef = useRef<HTMLDivElement>(null)

  // ALWAYS call hooks unconditionally to satisfy React's Rules of Hooks
  const fallbackProgress = useMotionValue(0)
  const pVal = progress !== undefined ? progress : fallbackProgress

  // Split the progress into two stages for sequential beam lighting
  const stage1Progress = useTransform(pVal, [0, 0.4], [0, 1])
  const stage2Progress = useTransform(pVal, [0.4, 0.8], [0, 1])

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center p-2",
        className
      )}
      ref={containerRef}
    >
      <div className="flex w-full flex-col items-stretch justify-between gap-6 md:gap-8 xl:gap-5 max-w-md mx-auto relative z-10">
        {/* Row 1 */}
        <div className="flex flex-row justify-between gap-2">
          <div className="flex-1 flex justify-center">
            <IconNode 
              ref={trackARef} 
              title="Track A" 
              subtitle="Hackathon at IIT's"
              icon={<span className="font-serif text-lg md:text-xl text-white/90">A</span>}
            />
          </div>
          <div className="flex-1 flex justify-center">
            <IconNode 
              ref={trackBRef} 
              title="Track B" 
              subtitle="Hackathon at other collages"
              icon={<span className="font-serif text-lg md:text-xl text-white/90">B</span>}
            />
          </div>
          <div className="flex-1 flex justify-center">
            <IconNode 
              ref={trackCRef} 
              title="Track C" 
              subtitle="Online"
              icon={<span className="font-serif text-lg md:text-xl text-white/90">C</span>}
            />
          </div>
        </div>

        {/* Row 3 */}
        <div className="flex flex-row justify-around gap-2 px-8">
          <IconNode 
            ref={indiaRef} 
            title="India Selection" 
            subtitle="18 → 8 Teams"
            icon={<MapPin className="size-4 md:size-5 text-white/80" />}
          />
          <IconNode 
            ref={onlineRef} 
            title="Online Eval" 
            subtitle="Global Finalists"
            icon={<MonitorPlay className="size-4 md:size-5 text-white/80" />}
          />
        </div>

        {/* Row 4 */}
        <div className="flex justify-center">
          <IconNode 
            ref={finaleRef} 
            title="Grand Finale" 
            subtitle="Dubai"
            icon={<Trophy className="size-4 md:size-5 text-white/80" />}
            className="size-12 md:size-14 bg-[#0a0a0a] border-white/30"
          />
        </div>
      </div>

      {/* Beams Stage 1 */}
      <AnimatedBeam progress={progress ? stage1Progress : undefined} containerRef={containerRef} orientation="vertical" fromRef={trackARef} toRef={indiaRef} pathColor="rgba(255,255,255,0.15)" pathOpacity={1} gradientStartColor="rgba(255,255,255,0)" gradientStopColor="rgba(255,255,255,0.8)" />
      <AnimatedBeam progress={progress ? stage1Progress : undefined} containerRef={containerRef} orientation="vertical" fromRef={trackBRef} toRef={indiaRef} pathColor="rgba(255,255,255,0.15)" pathOpacity={1} gradientStartColor="rgba(255,255,255,0)" gradientStopColor="rgba(255,255,255,0.8)" />
      <AnimatedBeam progress={progress ? stage1Progress : undefined} containerRef={containerRef} orientation="vertical" fromRef={trackCRef} toRef={onlineRef} pathColor="rgba(255,255,255,0.15)" pathOpacity={1} gradientStartColor="rgba(255,255,255,0)" gradientStopColor="rgba(255,255,255,0.8)" />

      {/* Beams Stage 2 */}
      <AnimatedBeam progress={progress ? stage2Progress : undefined} containerRef={containerRef} orientation="vertical" fromRef={indiaRef} toRef={finaleRef} pathColor="rgba(255,255,255,0.15)" pathOpacity={1} gradientStartColor="rgba(255,255,255,0)" gradientStopColor="rgba(255,255,255,0.8)" />
      <AnimatedBeam progress={progress ? stage2Progress : undefined} containerRef={containerRef} orientation="vertical" fromRef={onlineRef} toRef={finaleRef} pathColor="rgba(255,255,255,0.15)" pathOpacity={1} gradientStartColor="rgba(255,255,255,0)" gradientStopColor="rgba(255,255,255,0.8)" />
    </div>
  )
}
