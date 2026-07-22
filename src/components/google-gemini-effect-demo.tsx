"use client";
import { motion, useScroll, useTransform } from "motion/react";
import React from "react";
import { GoogleGeminiEffect } from "./ui/google-gemini-effect";

export default function GoogleGeminiEffectDemo() {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const pathLengthFirst = useTransform(scrollYProgress, [0.05, 0.65], [0, 1]);
  const pathLengthSecond = useTransform(scrollYProgress, [0.10, 0.70], [0, 1]);
  const pathLengthThird = useTransform(scrollYProgress, [0.15, 0.75], [0, 1]);
  const pathLengthFourth = useTransform(scrollYProgress, [0.20, 0.80], [0, 1]);
  const pathLengthFifth = useTransform(scrollYProgress, [0.25, 0.85], [0, 1]);

  return (
    <div
      className="relative w-full h-[150vh] md:h-[250vh] bg-[#010101] z-20"
      ref={ref}
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="w-full h-full flex flex-col items-center justify-center">
          <GoogleGeminiEffect
            title="Presented in Partnership"
            description="Sphere Hive x Microsoft Club, BITS Pilani Dubai Campus"
            pathLengths={[
              pathLengthFirst,
              pathLengthSecond,
              pathLengthThird,
              pathLengthFourth,
              pathLengthFifth,
            ]}
          />
        </div>
      </div>
    </div>
  );
}
