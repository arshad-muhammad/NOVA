import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface StaggeredFadeProps {
  text: string;
  className?: string;
  delay?: number;
  trigger?: boolean;
}

export default function StaggeredFade({ text, className = "", delay = 0, trigger }: StaggeredFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  const shouldAnimate = trigger !== undefined ? trigger : isInView;

  const words = text.split(" ");

  return (
    <div
      ref={ref}
      className={`inline-flex flex-wrap justify-center ${className}`}
    >
      {words.map((word, wordIndex) => {
        return (
          <span key={wordIndex} className="inline-block whitespace-nowrap">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1] as const,
                delay: delay + (wordIndex * 0.05),
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
            {wordIndex < words.length - 1 && (
              <span className="inline-block">&nbsp;</span>
            )}
          </span>
        );
      })}
    </div>
  );
}
