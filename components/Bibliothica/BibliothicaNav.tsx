'use client';

import React from 'react';

interface BibliothicaNavProps {
  currentIndex: number;
  totalCards: number;
  onPrev: () => void;
  onNext: () => void;
  onDotClick: (index: number) => void;
}

export const BibliothicaNav: React.FC<BibliothicaNavProps> = ({
  currentIndex,
  totalCards,
  onPrev,
  onNext,
  onDotClick,
}) => {
  return (
    <div className="flex flex-col items-center gap-4 py-6 md:py-8">
      {/* Desktop navigation - Prev/Next buttons + dots */}
      <div className="hidden md:flex items-center gap-6 justify-center">
        {/* Prev button */}
        <button
          onClick={onPrev}
          aria-label="Previous post"
          className="px-4 py-1.5 border-[1.5px] border-[#8B6914]"
          style={{
            fontFamily: 'Cinzel, serif',
            fontSize: '10px',
            letterSpacing: '0.18em',
            backgroundColor: 'transparent',
            color: '#8B6914',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#8B6914';
            e.currentTarget.style.color = '#fdf6e3';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = '#8B6914';
          }}
        >
          PREV
        </button>

        {/* Dot indicators */}
        <div className="flex gap-3">
          {Array.from({ length: totalCards }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => onDotClick(idx)}
              aria-current={idx === currentIndex}
              className="w-[7px] h-[7px]"
              style={{
                border: '1.5px solid #8B6914',
                rotate: '45deg',
                backgroundColor: idx === currentIndex ? '#8B6914' : 'transparent',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            />
          ))}
        </div>

        {/* Next button */}
        <button
          onClick={onNext}
          aria-label="Next post"
          className="px-4 py-1.5 border-[1.5px] border-[#8B6914]"
          style={{
            fontFamily: 'Cinzel, serif',
            fontSize: '10px',
            letterSpacing: '0.18em',
            backgroundColor: 'transparent',
            color: '#8B6914',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#8B6914';
            e.currentTarget.style.color = '#fdf6e3';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = '#8B6914';
          }}
        >
          NEXT
        </button>
      </div>

      {/* Mobile navigation - Dots only */}
      <div className="flex md:hidden gap-3">
        {Array.from({ length: totalCards }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => onDotClick(idx)}
            aria-current={idx === currentIndex}
            className="w-[7px] h-[7px]"
            style={{
              border: '1.5px solid #8B6914',
              rotate: '45deg',
              backgroundColor: idx === currentIndex ? '#8B6914' : 'transparent',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          />
        ))}
      </div>
    </div>
  );
};
