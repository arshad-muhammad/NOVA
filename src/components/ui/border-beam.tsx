import { cn } from "@/src/lib/utils";
import React from "react";

export const BorderBeam = ({
  className,
  size = 200,
  duration = 8,
  borderWidth = 2,
  colorFrom = "#c0e8ec",
  colorTo = "#2a6c72",
  delay = 0,
}: any) => {
  return (
    <>
      <style>{`
        @keyframes border-beam {
          100% {
            offset-distance: 100%;
          }
        }
      `}</style>
      <div
        style={{
          "--size": size,
          "--duration": duration,
          "--border-width": borderWidth,
          "--color-from": colorFrom,
          "--color-to": colorTo,
          "--delay": `-${delay}s`,
        } as React.CSSProperties}
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[inherit] [border:calc(var(--border-width)*1px)_solid_transparent]",
          "![mask-clip:padding-box,border-box] ![mask-composite:intersect] [mask:linear-gradient(transparent,transparent),linear-gradient(white,white)]",
          "after:absolute after:aspect-square after:w-[calc(var(--size)*1px)] after:[animation:border-beam_calc(var(--duration)*1s)_infinite_linear] after:[animation-delay:var(--delay)] after:[background:linear-gradient(to_left,var(--color-from),var(--color-to),transparent)] after:[offset-anchor:90%_50%] after:[offset-path:rect(0_auto_auto_0_round_1000px)]",
          className
        )}
      />
    </>
  );
};
