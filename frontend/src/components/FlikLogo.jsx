import React from 'react';

/**
 * Vector wordmark matching the official "flik" geometric emblem.
 * - variant="light": transparent background on white headers/footers (green letters + dark crisp signal wave)
 * - variant="dark": dark spatial core hub (Flik green letters + luminous white signal waves)
 */
const FlikLogo = ({ variant = 'light', className = 'h-7 w-auto' }) => {
  const letterColor = variant === 'light' ? '#16C64B' : '#22E55A';
  const signalColor = variant === 'light' ? '#0A0B0A' : '#FFFFFF';
  const dotColor = variant === 'light' ? '#16C64B' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 98 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Flik Explorer"
    >
      {/* Broadcast signal waves above 'i' */}
      <path
        d="M41.5 11.5 C46.8 6.8 54.2 6.8 59.5 11.5"
        stroke={signalColor}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M36.5 7 C44.5 0.5 56.5 0.5 64.5 7"
        stroke={signalColor}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.88"
      />

      {/* 'f' */}
      <path
        d="M11 52 V32.5 H4 V25.5 H11 V22 C11 14.8 15.6 11.2 22.8 11.2 H26.8 V18 H23.2 C20.6 18 19.8 19.3 19.8 22 V25.5 H25.6 V32.5 H19.8 V52 H11 Z"
        fill={letterColor}
      />

      {/* 'l' */}
      <rect x="31" y="11.2" width="8.8" height="40.8" fill={letterColor} />

      {/* 'i' stem & dot */}
      <rect x="46" y="25.5" width="9" height="26.5" fill={letterColor} />
      <rect x="46" y="14.5" width="9" height="7" rx="1.2" fill={dotColor} />

      {/* 'k' */}
      <rect x="61.5" y="11.2" width="8.8" height="40.8" fill={letterColor} />
      <path
        d="M70.3 37.8 L82.6 25.5 H93.4 L79.4 38.6 L94.2 52 H82.8 L70.3 39.2 Z"
        fill={letterColor}
      />
    </svg>
  );
};

export default FlikLogo;
