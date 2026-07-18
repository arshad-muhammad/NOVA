import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface StaggeredFadeProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function StaggeredFade({ text, className = "", delay = 0 }: StaggeredFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const words = text.split(" ");
  let charGlobalIndex = 0;

  return (
    <div
      ref={ref}
      className={`inline-flex flex-wrap justify-center ${className}`}
    >
      {words.map((word, wordIndex) => {
        return (
          <span key={wordIndex} className="inline-block whitespace-nowrap">
            {Array.from(word).map((char) => {
              const currentIndex = charGlobalIndex++;
              return (
                <motion.span
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1] as const,
                    delay: delay + (currentIndex * 0.05),
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              );
            })}
            {wordIndex < words.length - 1 && (
              <span className="inline-block">&nbsp;</span>
            )}
          </span>
        );
      })}
    </div>
  );
}
