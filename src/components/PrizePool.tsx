import React from "react";

export default function PrizePool() {
  return (
    <section id="prizes" className="relative w-full bg-[#010101] z-20 overflow-hidden">
      <div className="relative w-full">
        {/* Top Gradient Fade */}
        <div className="absolute top-0 inset-x-0 h-24 md:h-48 bg-gradient-to-b from-[#010101] to-transparent z-10" />
        
        <img
          src="https://res.cloudinary.com/dimxynois/image/upload/v1784856200/ChatGPT_Image_Jul_24_2026_06_52_11_AM_dy6t7p.png"
          alt="Prize Pool"
          className="w-full h-auto object-cover relative z-0"
        />
        
        {/* Bottom Gradient Fade */}
        <div className="absolute bottom-0 inset-x-0 h-24 md:h-48 bg-gradient-to-t from-[#010101] to-transparent z-10" />
      </div>
    </section>
  );
}
