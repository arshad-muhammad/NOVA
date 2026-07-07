import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface StaggeredFadeProps {
  text: string;
  className?: string;
}

export default function StaggeredFade({ text, className = "" }: StaggeredFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const characters = Array.from(text);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.07,
      },
    },
  };

  const charVariants = {
    hidden: { 
      opacity: 0, 
      y: 20 
    },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "show" : "hidden"}
      className={`inline-flex flex-wrap justify-center ${className}`}
    >
      {characters.map((char, index) => (
        <motion.span
          key={index}
          variants={charVariants}
          style={{ 
            display: char === " " ? "inline-block" : "block", 
            width: char === " " ? "0.25em" : "auto" 
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.div>
  );
}
