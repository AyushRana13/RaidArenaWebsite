import React from 'react';

export const EthereumShip: React.FC = () => (
  <svg
    viewBox="0 0 340 255"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    style={{ width: '100%', height: '100%' }}
  >
    <title>Ethereum Ship</title>

    {/* Sky background */}
    <rect x="0" y="0" width="340" height="140" fill="#e8d9b0" />

    {/* Top border stripe */}
    <defs>
      <pattern
        id="meander-eth"
        x="0"
        y="0"
        width="12"
        height="6"
        patternUnits="userSpaceOnUse"
      >
        <path d="M 0 3 L 3 0 L 6 3 L 9 0 L 12 3" stroke="#8B6914" fill="none" strokeWidth="1" />
      </pattern>
    </defs>
    <rect x="0" y="0" width="340" height="6" fill="url(#meander-eth)" />

    {/* Stars in sky */}
    {[80, 150, 250, 120, 290].map((x, i) => (
      <circle key={`star-${i}`} cx={x} cy={20 + i * 15} r="1.5" fill="#8B6914" opacity="0.8" />
    ))}

    {/* Crescent moon */}
    <g transform="translate(300, 40)">
      <circle cx="0" cy="0" r="12" fill="#e8d9b0" stroke="#8B6914" strokeWidth="1.5" />
      <circle cx="3" cy="0" r="12" fill="#8B6914" opacity="0.2" />
    </g>

    {/* Wavy sea background */}
    <defs>
      <pattern id="waves" x="0" y="0" width="40" height="30" patternUnits="userSpaceOnUse">
        <path
          d="M 0 15 Q 10 10 20 15 T 40 15"
          fill="none"
          stroke="#b8a070"
          strokeWidth="1"
          opacity="0.4"
        />
      </pattern>
    </defs>
    <rect x="0" y="140" width="340" height="115" fill="#c9b887" />
    <rect x="0" y="140" width="340" height="115" fill="url(#waves)" />

    {/* Main sea wave path */}
    <path
      d="M 0 160 Q 85 150 170 160 T 340 160"
      fill="none"
      stroke="#8B6914"
      strokeWidth="2"
      opacity="0.5"
    />
    <path
      d="M 0 185 Q 85 175 170 185 T 340 185"
      fill="none"
      stroke="#8B6914"
      strokeWidth="2"
      opacity="0.5"
    />

    {/* Ship body - Trireme silhouette */}
    <path
      d="M 80 165 L 260 165 Q 270 165 275 175 L 280 185 Q 275 190 260 190 L 80 190 Q 65 190 60 185 L 55 175 Q 65 165 80 165"
      fill="#b89040"
      stroke="#8B6914"
      strokeWidth="2"
    />

    {/* Ship deck */}
    <rect x="85" y="158" width="170" height="7" fill="#d4b96a" stroke="#8B6914" strokeWidth="1" />

    {/* Mast */}
    <rect x="168" y="120" width="4" height="40" fill="#b8a070" stroke="#8B6914" strokeWidth="1" />

    {/* Main sail */}
    <path
      d="M 172 130 L 240 140 L 235 165 L 172 160 Z"
      fill="#c9b887"
      stroke="#8B6914"
      strokeWidth="1.5"
      opacity="0.85"
    />

    {/* Front sail */}
    <path
      d="M 168 135 L 120 145 L 125 165 L 168 160 Z"
      fill="#d4b96a"
      stroke="#8B6914"
      strokeWidth="1.5"
      opacity="0.8"
    />

    {/* Ethereum symbol on main sail */}
    <text
      x="205"
      y="150"
      fontSize="20"
      fontWeight="bold"
      fill="#8B6914"
      textAnchor="middle"
      fontFamily="serif"
    >
      Ξ
    </text>

    {/* Wave details */}
    <circle cx="50" cy="195" r="2" fill="#8B6914" opacity="0.3" />
    <circle cx="120" cy="205" r="1.5" fill="#8B6914" opacity="0.3" />
    <circle cx="280" cy="200" r="2" fill="#8B6914" opacity="0.3" />

    {/* Bottom border stripe */}
    <rect x="0" y="249" width="340" height="6" fill="url(#meander-eth)" />

    {/* Footer meander text */}
    <text x="10" y="240" fontSize="8" fontFamily="monospace" fill="#8B6914" opacity="0.6">
      - | - | - | - | - | - | - | - | - | - | - |
    </text>
  </svg>
);
