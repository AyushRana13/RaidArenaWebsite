import React from 'react';

export const NftAmphora: React.FC = () => (
  <svg
    viewBox="0 0 340 255"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    style={{ width: '100%', height: '100%' }}
  >
    <title>NFT Amphora</title>

    {/* Background */}
    <rect x="0" y="0" width="340" height="255" fill="#e8d9b0" />

    {/* Top border stripe */}
    <defs>
      <pattern
        id="meander-nft"
        x="0"
        y="0"
        width="12"
        height="6"
        patternUnits="userSpaceOnUse"
      >
        <path d="M 0 3 L 3 0 L 6 3 L 9 0 L 12 3" stroke="#8B6914" fill="none" strokeWidth="1" />
      </pattern>
    </defs>
    <rect x="0" y="0" width="340" height="6" fill="url(#meander-nft)" />

    {/* Left column stub */}
    <rect x="40" y="140" width="16" height="50" fill="#c9b887" stroke="#8B6914" strokeWidth="1.5" />
    <rect x="36" y="135" width="24" height="6" fill="#b89040" stroke="#8B6914" strokeWidth="1" />

    {/* Central amphora */}
    <g transform="translate(170, 100)">
      {/* Amphora body */}
      <ellipse cx="0" cy="0" rx="28" ry="40" fill="#d4b96a" stroke="#8B6914" strokeWidth="2" />

      {/* Neck */}
      <rect x="-14" y="-40" width="28" height="14" fill="#c9a84c" stroke="#8B6914" strokeWidth="1.5" />

      {/* Mouth opening */}
      <ellipse cx="0" cy="-54" rx="16" ry="4" fill="#b8a070" stroke="#8B6914" strokeWidth="1.5" />

      {/* Handles */}
      <path
        d="M -14 -32 Q -30 -20 -28 0"
        fill="none"
        stroke="#8B6914"
        strokeWidth="2"
      />
      <path
        d="M 14 -32 Q 30 -20 28 0"
        fill="none"
        stroke="#8B6914"
        strokeWidth="2"
      />

      {/* Decorative band across belly */}
      <rect x="-28" y="-5" width="56" height="8" fill="#c9b887" stroke="#8B6914" strokeWidth="1" />

      {/* NFT text in band */}
      <text
        x="0"
        y="0"
        fontSize="10"
        fontWeight="bold"
        fill="#8B6914"
        textAnchor="middle"
        fontFamily="serif"
      >
        ◈ NFT ◈
      </text>

      {/* Wavy line below band */}
      <path
        d="M -28 5 Q -14 8 0 5 Q 14 2 28 5"
        fill="none"
        stroke="#8B6914"
        strokeWidth="1.5"
        opacity="0.7"
      />
    </g>

    {/* Right column stub */}
    <rect x="284" y="140" width="16" height="50" fill="#c9b887" stroke="#8B6914" strokeWidth="1.5" />
    <rect x="280" y="135" width="24" height="6" fill="#b89040" stroke="#8B6914" strokeWidth="1" />

    {/* Ground line */}
    <line x1="20" y1="200" x2="320" y2="200" stroke="#8B6914" strokeWidth="1.5" opacity="0.5" />

    {/* Stick figure humans at ground level */}

    {/* Left figure */}
    <g transform="translate(80, 185)">
      <circle cx="0" cy="-12" r="3" fill="#8B6914" />
      <line x1="0" y1="-9" x2="0" y2="2" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="-4" y1="-5" x2="4" y2="-5" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="0" y1="2" x2="-3" y2="8" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="0" y1="2" x2="3" y2="8" stroke="#8B6914" strokeWidth="1.5" />
    </g>

    {/* Right figure */}
    <g transform="translate(260, 185)">
      <circle cx="0" cy="-12" r="3" fill="#8B6914" />
      <line x1="0" y1="-9" x2="0" y2="2" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="-4" y1="-5" x2="4" y2="-5" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="0" y1="2" x2="-3" y2="8" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="0" y1="2" x2="3" y2="8" stroke="#8B6914" strokeWidth="1.5" />
    </g>

    {/* Bottom border stripe */}
    <rect x="0" y="249" width="340" height="6" fill="url(#meander-nft)" />

    {/* Footer meander text */}
    <text x="10" y="240" fontSize="8" fontFamily="monospace" fill="#8B6914" opacity="0.6">
      - | - | - | - | - | - | - | - | - | - | - |
    </text>
  </svg>
);
