import React from 'react';

/**
 * Vector wordmark extracted directly from official flik brand asset proportions (216x153 base).
 * Renders without any background container so "flik" breathes cleanly on pure white or spatial hubs.
 */
const FlikLogo = ({ variant = 'light', className = 'h-9 w-auto shrink-0' }) => {
  const letterColor = variant === 'light' ? '#16C64B' : '#22E55A';
  const signalColor = variant === 'light' ? '#0A0B0A' : '#FFFFFF';
  const dotColor = variant === 'light' ? '#16C64B' : '#FFFFFF';

  return (
    <svg
      viewBox="6 8 206 139"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Flik Explorer"
    >
      {/* Concentric broadcast waves above circular 'i' dot */}
      <path
        d="M84.5 26 C91 18 99 14 108.5 14 C118 14 126 18 132.5 26"
        stroke={signalColor}
        strokeWidth="6.2"
        strokeLinecap="round"
      />
      <path
        d="M93 34.5 C97.5 29 102.5 26.5 108.5 26.5 C114.5 26.5 119.5 29 124 34.5"
        stroke={signalColor}
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* 'f' */}
      <path
        d="M22 143 V96 H9 V76 H22 V59 C22 45 29 38 43 38 H59 V59 H46 C43.5 59 43 60.2 43 63 V76 H59 V96 H43 V143 H22 Z"
        fill={letterColor}
      />

      {/* 'l' */}
      <rect x="68" y="38" width="21" height="105" fill={letterColor} />

      {/* 'i' circular dot + stem */}
      <circle cx="108.5" cy="46.5" r="8.5" fill={dotColor} />
      <rect x="98" y="65" width="21" height="78" fill={letterColor} />

      {/* 'k' stem + full-width diagonal chevron wing */}
      <rect x="128" y="38" width="21" height="105" fill={letterColor} />
      <path
        d="M149 91 L175 65 H205 L173 97 L208 143 H178 L149 105 Z"
        fill={letterColor}
      />
    </svg>
  );
};

export default FlikLogo;
