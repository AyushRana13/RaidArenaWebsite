'use client';

import React from 'react';

export const BibliothicaHeader: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-4 py-8 md:py-12">
      {/* Title section with flanking rules */}
      <div className="flex items-center gap-6 md:gap-8 justify-center w-full px-4">
        {/* Left flanking rule */}
        <div
          className="hidden sm:flex flex-1 max-w-[120px]"
          style={{
            height: '2px',
            background: `repeating-linear-gradient(
              90deg,
              #8B6914 0px,
              #8B6914 3px,
              transparent 3px,
              transparent 6px
            )`,
          }}
        />

        {/* Main title */}
        <h1
          className="text-2xl md:text-4xl text-center"
          style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 'clamp(1.5rem, 5vw, 2.25rem)',
            letterSpacing: '0.28em',
            color: '#8B6914',
            fontWeight: 600,
          }}
        >
          BIBLIOTHICA
        </h1>

        {/* Right flanking rule */}
        <div
          className="hidden sm:flex flex-1 max-w-[120px]"
          style={{
            height: '2px',
            background: `repeating-linear-gradient(
              90deg,
              #8B6914 0px,
              #8B6914 3px,
              transparent 3px,
              transparent 6px
            )`,
          }}
        />
      </div>

      {/* Subtitle */}
      <p
        className="text-[10px] text-center"
        style={{
          fontFamily: 'Cinzel, serif',
          fontSize: '10px',
          letterSpacing: '0.3em',
          color: '#8B6914',
          opacity: 0.7,
        }}
      >
        Scrolls of the Digital Agora
      </p>

      {/* Ornament line */}
      <div
        className="text-center text-[#8B6914] text-sm"
        style={{
          fontFamily: 'Cinzel, serif',
          letterSpacing: '0.2em',
        }}
      >
        ▲ - ▼ - ▲
      </div>
    </div>
  );
};
