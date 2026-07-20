"use client";
import { cn } from "../../lib/utils";
import { motion, MotionValue } from "motion/react";
import React from "react";

const transition = {
  duration: 0,
  ease: "linear" as const,
};

export const GoogleGeminiEffect = ({
  pathLengths,
  title,
  description,
  className,
}: {
  pathLengths: MotionValue[];
  title?: string;
  description?: string;
  className?: string;
}) => {
  return (
    <div className={cn("w-full h-full flex flex-col items-center justify-start pt-20 sm:pt-24 md:pt-28 relative px-0", className)}>
      {/* Header Text */}
      <div className="z-30 text-center flex flex-col items-center mb-1 sm:mb-2 px-4">
        <p className="font-garamond text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal pb-1 text-center text-white drop-shadow-2xl">
          {title || `Build with Aceternity UI`}
        </p>
        <p className="font-geist font-light text-xs sm:text-base md:text-lg lg:text-xl tracking-wide text-center text-white/75 mt-1 max-w-xs sm:max-w-md md:max-w-xl mx-auto leading-relaxed">
          {description || `Scroll to view collaboration`}
        </p>
      </div>

      {/* Laser streams container with logo pill centered on laser convergence point */}
      <div className="relative w-full h-[320px] sm:h-[440px] md:h-[560px] flex items-center justify-center mt-1 sm:mt-3">
        
        {/* Animated SVG Laser Paths */}
        <svg
          width="1440"
          height="890"
          viewBox="0 0 1440 890"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {/* LEFT SIDE LASER PATHS */}
          <motion.path
            d="M0 663C145.5 663 191 666.265 269 647C326.5 630 339.5 621 397.5 566C439 531.5 455 529.5 490 523C509.664 519.348 521 503.736 538 504.236C553.591 504.236 562.429 514.739 584.66 522.749C592.042 525.408 600.2 526.237 607.356 523.019C624.755 515.195 641.446 496.324 657 496.735C673.408 496.735 693.545 519.572 712.903 526.769C718.727 528.934 725.184 528.395 730.902 525.965"
            stroke="#A841F7"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            style={{ pathLength: pathLengths[0] }}
            transition={transition}
          />
          <motion.path
            d="M0 587.5C147 587.5 277 587.5 310 573.5C348 563 392.5 543.5 408 535C434 523.5 426 526.235 479 515.235C494 512.729 523 510.435 534.5 512.735C554.5 516.735 555.5 523.235 576 523.735C592 523.735 616 496.735 633 497.235C648.671 497.235 661.31 515.052 684.774 524.942C692.004 527.989 700.2 528.738 707.349 525.505"
            stroke="#BB5CF9"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            style={{ pathLength: pathLengths[1] }}
            transition={transition}
          />
          <motion.path
            d="M0 514C147.5 514.333 294.5 513.735 380.5 513.735C405.976 514.94 422.849 515.228 436.37 515.123C477.503 514.803 518.631 506.605 559.508 511.197C564.04 511.706 569.162 512.524 575 513.735C588 516.433 616 521.702 627.5 519.402C647.5 515.402 659 499.235 680.5 499.235C700.5 499.235 725 529.235 742 528.735"
            stroke="#D17BFB"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            style={{ pathLength: pathLengths[2] }}
            transition={transition}
          />
          <motion.path
            d="M0 438.5C150.5 438.5 261 438.318 323.5 456.5C351 464.5 387.517 484.001 423.5 494.5C447.371 501.465 472 503.735 487 507.735C503.786 512.212 504.5 516.808 523 518.735C547 521.235 564.814 501.235 584.5 501.235C604.5 501.235 626 529.069 643 528.569C658.676 528.569 672.076 511.63 695.751 501.972C703.017 499.008 711.231 498.208 718.298 501.617"
            stroke="#E69AFB"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            style={{ pathLength: pathLengths[3] }}
            transition={transition}
          />
          <motion.path
            d="M0.5 364C145.288 362.349 195 361.5 265.5 378C322 391.223 399.182 457.5 411 467.5C424.176 478.649 456.916 491.677 496.259 502.699C498.746 503.396 501.16 504.304 503.511 505.374C517.104 511.558 541.149 520.911 551.5 521.236C571.5 521.236 590 498.736 611.5 498.736C631.5 498.736 652.5 529.236 669.5 528.736C685.171 528.736 697.81 510.924 721.274 501.036C728.505 497.988 736.716 497.231 743.812 500.579"
            stroke="#F6ACFD"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            style={{ pathLength: pathLengths[4] }}
            transition={transition}
          />

          {/* RIGHT SIDE LASER PATHS */}
          <motion.path
            d="M1440 662.5C1328.5 662.5 1206 670 1140 629C1082.5 594.5 1082.5 573.359 1034 549C1007.42 534.118 996.012 530.611 972.199 524.954C963.095 522.792 954.234 519.76 945.817 515.673C935.293 510.562 922.677 505.171 903.5 503.736C889.748 502.706 875.952 513.049 862.827 520.069C850.214 526.815 835.13 525.171 822.469 518.515C804.103 508.859 794.831 496.47 782 496.735C764.085 497.106 751.726 517.115 730.902 525.965"
            stroke="#A841F7"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            style={{ pathLength: pathLengths[0] }}
            transition={transition}
          />
          <motion.path
            d="M1440 588C1279 587 1257.5 589.5 1180.5 579.235C1116.5 570.704 1102.24 556.627 1056.5 537C1037.5 530.797 1020.91 520.686 982.951 520.063C957.139 519.639 930.879 521.707 907.429 510.911C896.865 506.047 886.47 501.597 879.5 501.742C861.599 502.112 849.246 518.893 828.451 526.991C822.661 529.246 816.218 529.841 810.403 527.654C791.711 520.623 773.864 498.742 757.5 498.742C741.932 498.33 724.886 517.575 707.349 525.505"
            stroke="#BB5CF9"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            style={{ pathLength: pathLengths[1] }}
            transition={transition}
          />
          <motion.path
            d="M1440 513.235C1274.5 512.568 1317.5 514.402 1241 514.402C1178.99 514.402 1177.5 513.235 1124 513.235C1090.5 513.235 1114.5 513.235 1055.5 513.235C1036.5 513.235 1006.3 515.083 989.5 514.735C970.679 514.346 966.993 511.248 937.176 505.631C932.097 504.674 926.856 504.255 921.814 505.392C902.316 509.786 882.791 524.235 866 524.235C850.418 524.648 832.335 507.064 814.423 499.745C807.16 496.777 798.991 497.465 791.793 500.59C768.77 510.583 757.654 528.735 742 528.735"
            stroke="#D17BFB"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            style={{ pathLength: pathLengths[2] }}
            transition={transition}
          />
          <motion.path
            d="M1439.5 439C1294 439 1255.5 436 1185 446.5C1142.23 452.871 1122.5 457 1071 481.5C1047.5 492.68 1034.5 506.735 963 506.735C923 504.235 907.8 524.083 891 523.735C873.089 523.365 859.178 508.764 837.992 501.194C832.141 499.104 825.718 498.469 819.903 500.657C801.211 507.687 783.364 529.569 767 529.569C751.454 529.98 735.448 509.889 718.298 501.617"
            stroke="#E69AFB"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            style={{ pathLength: pathLengths[3] }}
            transition={transition}
          />
          <motion.path
            d="M1439 364C1275 360.374 1180.5 369.5 1128.5 403.5C1072 440.442 1069.5 453.5 1029.5 480C1007.5 493.5 1011.5 491 967.5 501.736C934.5 510.236 932.8 520.583 916 520.236C898.141 519.866 886.961 509.338 866.535 502.718C860.624 500.802 854.243 500.169 848.364 502.179C829.35 508.68 810.375 528.736 794 528.736C778.421 529.148 761.362 508.857 743.812 500.579"
            stroke="#F6ACFD"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            style={{ pathLength: pathLengths[4] }}
            transition={transition}
          />

          {/* Gaussian blur background glow paths */}
          <path
            d="M0 663C145.5 663 191 666.265 269 647C326.5 630 339.5 621 397.5 566C439 531.5 455 529.5 490 523C509.664 519.348 521 503.736 538 504.236C553.591 504.236 562.429 514.739 584.66 522.749C592.042 525.408 600.2 526.237 607.356 523.019C624.755 515.195 641.446 496.324 657 496.735C673.408 496.735 693.545 519.572 712.903 526.769C718.727 528.934 725.184 528.395 730.902 525.965 M1440 662.5C1328.5 662.5 1206 670 1140 629C1082.5 594.5 1082.5 573.359 1034 549C1007.42 534.118 996.012 530.611 972.199 524.954C963.095 522.792 954.234 519.76 945.817 515.673C935.293 510.562 922.677 505.171 903.5 503.736C889.748 502.706 875.952 513.049 862.827 520.069C850.214 526.815 835.13 525.171 822.469 518.515C804.103 508.859 794.831 496.47 782 496.735C764.085 497.106 751.726 517.115 730.902 525.965"
            stroke="#A841F7"
            strokeWidth="3"
            fill="none"
            filter="url(#blurMe)"
          />
          <path
            d="M0 587.5C147 587.5 277 587.5 310 573.5C348 563 392.5 543.5 408 535C434 523.5 426 526.235 479 515.235C494 512.729 523 510.435 534.5 512.735C554.5 516.735 555.5 523.235 576 523.735C592 523.735 616 496.735 633 497.235C648.671 497.235 661.31 515.052 684.774 524.942C692.004 527.989 700.2 528.738 707.349 525.505 M1440 588C1279 587 1257.5 589.5 1180.5 579.235C1116.5 570.704 1102.24 556.627 1056.5 537C1037.5 530.797 1020.91 520.686 982.951 520.063C957.139 519.639 930.879 521.707 907.429 510.911C896.865 506.047 886.47 501.597 879.5 501.742C861.599 502.112 849.246 518.893 828.451 526.991C822.661 529.246 816.218 529.841 810.403 527.654C791.711 520.623 773.864 498.742 757.5 498.742C741.932 498.33 724.886 517.575 707.349 525.505"
            stroke="#BB5CF9"
            strokeWidth="3"
            fill="none"
            filter="url(#blurMe)"
          />

          <defs>
            <filter id="blurMe">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
            </filter>
          </defs>
        </svg>

        {/* Logo Pill directly centered on the laser meeting point */}
        <div className="absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-auto">
          <div className="bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/20 rounded-full px-5 py-2.5 sm:px-8 sm:py-3.5 md:px-11 md:py-4.5 flex items-center justify-center gap-4 sm:gap-7 md:gap-9 shadow-[0_0_65px_rgba(168,65,247,0.55)]">
            <img src="/SH_LOGO.PNG" alt="Sphere Hive" className="w-9 h-9 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain scale-[1.7]" />
            <span className="text-white/40 font-geist text-xs sm:text-base md:text-lg font-light">x</span>
            <img src="/BITS_logo.jpeg" alt="Microsoft Club, BITS" className="w-9 h-9 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain rounded-lg" />
          </div>
        </div>

      </div>
    </div>
  );
};
