'use client';

import React from 'react';
import { BlogPost } from '@/data/blogPosts';
import { BitcoinTemple } from './svgs/BitcoinTemple';
import { EthereumShip } from './svgs/EthereumShip';
import { NftAmphora } from './svgs/NftAmphora';
import { DaoAgora } from './svgs/DaoAgora';

interface BibliothicaCardProps {
  post: BlogPost;
  isHighlighted?: boolean;
}

const SVG_COMPONENTS = {
  bitcoin: BitcoinTemple,
  ethereum: EthereumShip,
  nft: NftAmphora,
  dao: DaoAgora,
};

export const BibliothicaCard: React.FC<BibliothicaCardProps> = ({
  post,
}) => {
  const SvgComponent = SVG_COMPONENTS[post.svgKey];

  return (
    <div
      className="relative flex flex-col w-full md:w-[340px] bg-[#fdf6e3] border-[3px] border-[#8B6914]"
      style={{
        borderTop: '3px solid #8B6914',
        borderBottom: '3px solid #8B6914',
        borderLeft: '3px solid #8B6914',
        borderRight: '3px solid #8B6914',
        outline: '6px solid rgba(201,168,76,0.2)',
        outlineOffset: '-9px',
      }}
    >
      {/* Corner ornaments */}
      <div
        className="absolute top-[10px] left-[10px] w-4 h-4 pointer-events-none"
        style={{
          borderTop: '2px solid #8B6914',
          borderLeft: '2px solid #8B6914',
          opacity: 0.55,
        }}
      />
      <div
        className="absolute top-[10px] right-[10px] w-4 h-4 pointer-events-none"
        style={{
          borderTop: '2px solid #8B6914',
          borderRight: '2px solid #8B6914',
          opacity: 0.55,
        }}
      />
      <div
        className="absolute bottom-[10px] left-[10px] w-4 h-4 pointer-events-none"
        style={{
          borderBottom: '2px solid #8B6914',
          borderLeft: '2px solid #8B6914',
          opacity: 0.55,
        }}
      />
      <div
        className="absolute bottom-[10px] right-[10px] w-4 h-4 pointer-events-none"
        style={{
          borderBottom: '2px solid #8B6914',
          borderRight: '2px solid #8B6914',
          opacity: 0.55,
        }}
      />

      {/* Image panel - top 52% */}
      <div
        className="relative w-full border-b-[3px] border-[#8B6914] overflow-hidden"
        style={{ height: '52%', backgroundColor: '#e8d9b0' }}
      >
        {/* Top meander stripe */}
        <div
          className="absolute top-0 left-0 right-0 h-[6px]"
          style={{
            background: `repeating-linear-gradient(
              90deg,
              #8B6914 0px,
              #8B6914 3px,
              transparent 3px,
              transparent 6px
            )`,
          }}
        />

        {/* SVG content */}
        <div className="w-full h-full flex items-center justify-center">
          <SvgComponent />
        </div>

        {/* Bottom meander stripe */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[6px]"
          style={{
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

      {/* Content panel - remaining 48% */}
      <div
        className="flex flex-col justify-between p-[14px_18px_18px]"
        style={{ height: '48%', padding: '14px 18px 18px' }}
      >
        {/* Scroll label */}
        <div
          className="text-[9px] tracking-[0.32em] text-[#8B6914]"
          style={{
            fontFamily: 'Cinzel, serif',
            opacity: 0.8,
            letterSpacing: '0.32em',
          }}
        >
          {post.scrollLabel}
        </div>

        {/* Title */}
        <h3
          className="text-[13px] font-semibold text-[#4a3200] leading-snug mt-1"
          style={{
            fontFamily: 'Cinzel, serif',
            fontSize: '13px',
            fontWeight: 600,
          }}
        >
          {post.title}
        </h3>

        {/* Divider */}
        <div
          className="w-[50px] h-[2px] mt-2"
          style={{
            background: `repeating-linear-gradient(
              90deg,
              #8B6914 0px,
              #8B6914 3px,
              transparent 3px,
              transparent 6px
            )`,
          }}
        />

        {/* Gist text */}
        <p
          className="text-[12px] text-[#5a4020] leading-relaxed mt-2"
          style={{
            fontFamily: 'IM Fell English, serif',
            fontSize: '12px',
            lineHeight: '1.5',
          }}
        >
          {post.gist}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-3">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-[8px] border border-[#8B6914] text-[#8B6914]"
              style={{
                fontFamily: 'Cinzel, serif',
                fontSize: '8px',
                border: '1px solid #8B6914',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
