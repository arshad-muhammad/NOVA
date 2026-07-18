import { useState, useEffect } from "react";

export function useIsMobile(breakpoint = 1024) { // Using 1024 to match the lg: breakpoint used in the navbar
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < breakpoint);
    };
    
    // Check initially
    checkMobile();

    // Add event listener
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [breakpoint]);

  return isMobile;
}
