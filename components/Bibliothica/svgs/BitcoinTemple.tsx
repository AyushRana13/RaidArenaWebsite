import React from 'react';

export const BitcoinTemple: React.FC = () => (
  <svg
    viewBox="0 0 340 255"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    style={{ width: '100%', height: '100%' }}
  >
    <title>Bitcoin Temple</title>

    {/* Sky background */}
    <rect x="0" y="0" width="340" height="150" fill="#e8d9b0" />

    {/* Top border stripe */}
    <defs>
      <pattern
        id="meander-top"
        x="0"
        y="0"
        width="12"
        height="6"
        patternUnits="userSpaceOnUse"
      >
        <path d="M 0 3 L 3 0 L 6 3 L 9 0 L 12 3" stroke="#8B6914" fill="none" strokeWidth="1" />
      </pattern>
    </defs>
    <rect x="0" y="0" width="340" height="6" fill="url(#meander-top)" />

    {/* Sun with radiating lines */}
    <circle cx="290" cy="30" r="18" fill="#d4b96a" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
      const rad = (angle * Math.PI) / 180;
      const x1 = 290 + 18 * Math.cos(rad);
      const y1 = 30 + 18 * Math.sin(rad);
      const x2 = 290 + 28 * Math.cos(rad);
      const y2 = 30 + 28 * Math.sin(rad);
      return (
        <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8B6914" strokeWidth="1.5" />
      );
    })}

    {/* Temple structure */}
    {/* Base steps */}
    <rect x="50" y="165" width="240" height="12" fill="#b8a070" stroke="#8B6914" strokeWidth="1" />
    <rect x="55" y="155" width="230" height="10" fill="#c9b887" stroke="#8B6914" strokeWidth="1" />
    <rect x="60" y="145" width="220" height="10" fill="#d4b96a" stroke="#8B6914" strokeWidth="1" />

    {/* Columns (6 columns) */}
    {[70, 110, 150, 190, 230, 270].map((x) => (
      <g key={`col-${x}`}>
        <rect x={x - 8} y="95" width="16" height="50" fill="#c9b887" stroke="#8B6914" strokeWidth="1" />
        <rect x={x - 10} y="90" width="20" height="6" fill="#b89040" stroke="#8B6914" strokeWidth="1" />
      </g>
    ))}

    {/* Entablature main beam */}
    <rect x="50" y="85" width="240" height="8" fill="#b89040" stroke="#8B6914" strokeWidth="1" />

    {/* Pediment (triangle roof) */}
    <polygon
      points="50,85 170,20 290,85"
      fill="#c9a84c"
      stroke="#8B6914"
      strokeWidth="2"
    />

    {/* Bitcoin symbol (₿) - simplified */}
    <text
      x="170"
      y="110"
      fontSize="48"
      fontWeight="bold"
      fill="#8B6914"
      textAnchor="middle"
      fontFamily="serif"
    >
      ₿
    </text>

    {/* Amphora vase on the right */}
    <g transform="translate(290, 130)">
      {/* Vase body */}
      <ellipse cx="0" cy="0" rx="12" ry="16" fill="#d4b96a" stroke="#8B6914" strokeWidth="1.5" />
      {/* Neck */}
      <rect x="-6" y="-16" width="12" height="8" fill="#c9a84c" stroke="#8B6914" strokeWidth="1.5" />
      {/* Mouth */}
      <ellipse cx="0" cy="-24" rx="8" ry="3" fill="#b8a070" stroke="#8B6914" strokeWidth="1.5" />
      {/* Handles */}
      <path d="M -6 -15 Q -14 -10 -12 0" fill="none" stroke="#8B6914" strokeWidth="1.5" />
      <path d="M 6 -15 Q 14 -10 12 0" fill="none" stroke="#8B6914" strokeWidth="1.5" />
    </g>

    {/* Bottom border stripe */}
    <rect x="0" y="249" width="340" height="6" fill="url(#meander-top)" />

    {/* Footer meander text */}
    <text x="10" y="240" fontSize="8" fontFamily="monospace" fill="#8B6914" opacity="0.6">
      - | - | - | - | - | - | - | - | - | - | - |
    </text>
  </svg>
);
