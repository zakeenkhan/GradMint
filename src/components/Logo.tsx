import React from 'react';

interface LogoProps {
  size?: number;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 28, className = '' }) => {
  const s = size;
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="GradMint logo"
      role="img"
    >
      <defs>
        <linearGradient id="gm-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
        <linearGradient id="gm-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>

      <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#gm-grad)" />

      <g transform="translate(8,10)">
        <path
          d="M36 8 L20 14 L36 20 L52 14 Z"
          fill="#0f172a"
          opacity="0.85"
        />
        <rect x="31" y="20" width="10" height="8" fill="#0f172a" opacity="0.85" />
      </g>

      <path
        d="M20 42c8-0.5 13.5-4.5 16-12c-7.5 1-12.5 6-16 12Z"
        fill="#064e3b"
        opacity="0.18"
      />

      <path
        d="M20 44c10-10 18-18 26-18c-2 8-10 16-26 18Z"
        fill="url(#gm-leaf)"
      />
      <path d="M20 44c8-6 14-12 22-14" stroke="#065f46" strokeWidth="2" strokeLinecap="round" />

      <circle cx="24" cy="24" r="1.6" fill="#ecfeff" opacity="0.9" />
      <circle cx="48" cy="16" r="1.2" fill="#ecfeff" opacity="0.8" />
    </svg>
  );
};

export default Logo;
