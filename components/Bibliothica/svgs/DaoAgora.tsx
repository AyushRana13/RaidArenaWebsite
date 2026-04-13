import React from 'react';

export const DaoAgora: React.FC = () => (
  <svg
    viewBox="0 0 340 255"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    style={{ width: '100%', height: '100%' }}
  >
    <title>DAO Agora</title>

    {/* Background */}
    <rect x="0" y="0" width="340" height="255" fill="#e8d9b0" />

    {/* Top border stripe */}
    <defs>
      <pattern
        id="meander-dao"
        x="0"
        y="0"
        width="12"
        height="6"
        patternUnits="userSpaceOnUse"
      >
        <path d="M 0 3 L 3 0 L 6 3 L 9 0 L 12 3" stroke="#8B6914" fill="none" strokeWidth="1" />
      </pattern>
    </defs>
    <rect x="0" y="0" width="340" height="6" fill="url(#meander-dao)" />

    {/* Sun with 8 spokes */}
    <g transform="translate(50, 40)">
      <circle cx="0" cy="0" r="14" fill="#d4b96a" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 14 * Math.cos(rad);
        const y1 = 14 * Math.sin(rad);
        const x2 = 24 * Math.cos(rad);
        const y2 = 24 * Math.sin(rad);
        return (
          <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8B6914" strokeWidth="1.5" />
        );
      })}
    </g>

    {/* Colonnaded building - wide structure */}
    {/* Base/foundation */}
    <rect x="30" y="180" width="280" height="16" fill="#b8a070" stroke="#8B6914" strokeWidth="1.5" />

    {/* Building body - main rectangle */}
    <rect x="40" y="110" width="260" height="70" fill="#c9b887" stroke="#8B6914" strokeWidth="2" />

    {/* Entablature */}
    <rect x="35" y="105" width="270" height="8" fill="#b89040" stroke="#8B6914" strokeWidth="1.5" />

    {/* 8 Columns supporting the structure */}
    {[65, 100, 135, 170, 205, 240, 275, 310].map((x) => (
      <g key={`col-dao-${x}`}>
        {/* Column shaft */}
        <rect x={x - 6} y="65" width="12" height="45" fill="#d4b96a" stroke="#8B6914" strokeWidth="1" />
        {/* Capital (top) */}
        <rect x={x - 8} y="60" width="16" height="5" fill="#b89040" stroke="#8B6914" strokeWidth="1" />
      </g>
    ))}

    {/* Central circle - DAO symbol */}
    <g transform="translate(170, 145)">
      {/* Outer circle */}
      <circle cx="0" cy="0" r="20" fill="none" stroke="#8B6914" strokeWidth="2" />
      {/* Inner circle */}
      <circle cx="0" cy="0" r="12" fill="none" stroke="#8B6914" strokeWidth="1.5" />
      {/* DAO text */}
      <text
        x="0"
        y="4"
        fontSize="12"
        fontWeight="bold"
        fill="#8B6914"
        textAnchor="middle"
        fontFamily="serif"
      >
        DAO
      </text>
    </g>

    {/* Ground line */}
    <line x1="20" y1="200" x2="320" y2="200" stroke="#8B6914" strokeWidth="1.5" opacity="0.5" />

    {/* Four stick-figure citizens at ground level */}

    {/* Left pair - first figure */}
    <g transform="translate(60, 185)">
      <circle cx="0" cy="-12" r="3" fill="#8B6914" />
      <line x1="0" y1="-9" x2="0" y2="2" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="-4" y1="-5" x2="4" y2="-5" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="0" y1="2" x2="-3" y2="8" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="0" y1="2" x2="3" y2="8" stroke="#8B6914" strokeWidth="1.5" />
    </g>

    {/* Left pair - second figure */}
    <g transform="translate(100, 185)">
      <circle cx="0" cy="-12" r="3" fill="#8B6914" />
      <line x1="0" y1="-9" x2="0" y2="2" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="-4" y1="-5" x2="4" y2="-5" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="0" y1="2" x2="-3" y2="8" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="0" y1="2" x2="3" y2="8" stroke="#8B6914" strokeWidth="1.5" />
    </g>

    {/* Right pair - first figure */}
    <g transform="translate(240, 185)">
      <circle cx="0" cy="-12" r="3" fill="#8B6914" />
      <line x1="0" y1="-9" x2="0" y2="2" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="-4" y1="-5" x2="4" y2="-5" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="0" y1="2" x2="-3" y2="8" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="0" y1="2" x2="3" y2="8" stroke="#8B6914" strokeWidth="1.5" />
    </g>

    {/* Right pair - second figure */}
    <g transform="translate(280, 185)">
      <circle cx="0" cy="-12" r="3" fill="#8B6914" />
      <line x1="0" y1="-9" x2="0" y2="2" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="-4" y1="-5" x2="4" y2="-5" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="0" y1="2" x2="-3" y2="8" stroke="#8B6914" strokeWidth="1.5" />
      <line x1="0" y1="2" x2="3" y2="8" stroke="#8B6914" strokeWidth="1.5" />
    </g>

    {/* Bottom border stripe */}
    <rect x="0" y="249" width="340" height="6" fill="url(#meander-dao)" />

    {/* Footer meander text */}
    <text x="10" y="240" fontSize="8" fontFamily="monospace" fill="#8B6914" opacity="0.6">
      - | - | - | - | - | - | - | - | - | - | - |
    </text>
  </svg>
);
