import React, { ReactNode, useId } from "react";

interface ParchmentScrollProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

export function ParchmentScroll({ children, className = "", contentClassName = "" }: ParchmentScrollProps) {
  const scrollId = useId().replace(/:/g, "");

  return (
    <div className={`relative ${className}`}>
      {/* Absolute SVG for flat 2D vector scroll geometry */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-xl overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Subtle Grain Filter - Kept minimal for texture but doesn't ruin the vector look */}
          <filter id={`paper-grain-${scrollId}`} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" result="noise" />
            <feColorMatrix type="matrix" values="
              0 0 0 0 0.4
              0 0 0 0 0.2
              0 0 0 0 0.1
              0.08 0.08 0.08 0 0
            " in="noise" result="coloredNoise" />
            <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="maskedNoise" />
            <feBlend mode="multiply" in="maskedNoise" in2="SourceGraphic" />
          </filter>

          {/* Wooden Knob (Finial) Definition */}
          <clipPath id={`knob-clip-${scrollId}`}>
            <rect x="0" y="0" width="18" height="36" rx="6" />
          </clipPath>
          <g id={`scroll-knob-${scrollId}`}>
            <rect x="0" y="0" width="18" height="36" rx="6" fill="#C48E44" />
            <rect x="0" y="24" width="18" height="12" fill="#8A5A19" stroke="none" clipPath={`url(#knob-clip-${scrollId})`} />
            <rect x="0" y="0" width="18" height="8" fill="#F5C07A" stroke="none" clipPath={`url(#knob-clip-${scrollId})`} />
            {/* Stroke over top to hide clipped edges */}
            <rect x="0" y="0" width="18" height="36" rx="6" fill="none" stroke="#3B2205" strokeWidth="3" />
            {/* Single inner vertical notch */}
            <line x1="8" y1="0" x2="8" y2="36" stroke="#3B2205" strokeWidth="2" />
          </g>
        </defs>

        {/* --- Paper (Middle Section) --- */}
        <g filter={`url(#paper-grain-${scrollId})`}>
          {/* Main Paper Body with strong vector outline */}
          <rect x="5%" y="14" width="90%" height="calc(100% - 28px)" fill="#FFDEA4" stroke="#3B2205" strokeWidth="3" />
          
          {/* Hard 2D Cel-Shaded dropshadow exactly under the top roll */}
          <rect x="5%" y="28" width="90%" height="16" fill="#DDA052" stroke="none" />
        </g>

        {/* --- Top Roll (Vector Art Style) --- */}
        <g>
          {/* Base Spool Vector */}
          <rect x="1%" y="0" width="98%" height="28" fill="#C48E44" stroke="#3B2205" strokeWidth="3" />
          {/* Cel-shaded shadow (bottom portion of the roll) */}
          <rect x="1%" y="18" width="98%" height="10" fill="#8A5A19" stroke="none" />
          {/* Cel-shaded highlight (top portion of the roll) */}
          <rect x="1%" y="0" width="98%" height="6" fill="#F5C07A" stroke="none" />

          {/* Opening Knobs (Finials) */}
          <use href={`#scroll-knob-${scrollId}`} x="0" y="-4" /> {/* Left */}
          <svg x="100%" overflow="visible">
            <use href={`#scroll-knob-${scrollId}`} x="-18" y="-4" /> {/* Right */}
          </svg>
        </g>

        {/* --- Bottom Roll (Vector Art Style) --- */}
        <svg y="100%" height="40" style={{ overflow: 'visible' }}>
          <g>
            {/* Hard 2D Cel-Shaded shadow on the paper right above the bottom roll */}
            <rect x="5%" y="-44" width="90%" height="16" fill="#DDA052" stroke="none" />
            <rect x="5%" y="-44" width="90%" height="3" fill="#3B2205" stroke="none" />

            {/* Base Spool Vector */}
            <rect x="1%" y="-28" width="98%" height="28" fill="#C48E44" stroke="#3B2205" strokeWidth="3" />
            {/* Cel-shaded shadow */}
            <rect x="1%" y="-10" width="98%" height="10" fill="#8A5A19" stroke="none" />
            {/* Cel-shaded highlight */}
            <rect x="1%" y="-28" width="98%" height="6" fill="#F5C07A" stroke="none" />

            {/* Opening Knobs (Finials) */}
            <use href={`#scroll-knob-${scrollId}`} x="0" y="-32" /> {/* Bottom Left */}
            <svg x="100%" overflow="visible">
              <use href={`#scroll-knob-${scrollId}`} x="-18" y="-32" /> {/* Bottom Right */}
            </svg>
          </g>
        </svg>
      </svg>

      {/* Content wrapper */}
      {/* We add padding top and bottom to clear the "rolls" (28px each + breathing room) */}
      <div className={`relative z-10 w-full h-full pt-10 pb-8 px-[10%] ${contentClassName}`}>
        {children}
      </div>
    </div>
  );
}
