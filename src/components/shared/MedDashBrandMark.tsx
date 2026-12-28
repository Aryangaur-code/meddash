'use client';

import React from 'react';

interface BrandMarkProps {
  size?: number;
  variant?: 'light' | 'forest';
}

export default function MedDashBrandMark({ size = 28, variant = 'light' }: BrandMarkProps) {
  const petalOuter = variant === 'light' ? 'rgba(255, 255, 255, 0.45)' : 'rgba(34, 83, 57, 0.35)';
  const petalMid = variant === 'light' ? 'rgba(255, 255, 255, 0.72)' : 'rgba(31, 122, 76, 0.7)';
  const petalCenter = variant === 'light' ? '#ffffff' : '#1f7a4c';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Left outer botanical petal */}
      <path
        d="M17.2 28C10.8 27.6 5.2 22.8 4 15.6C9.6 15.8 14.5 19.6 17.2 28Z"
        fill={petalOuter}
      />
      {/* Right outer botanical petal */}
      <path
        d="M18.8 28C25.2 27.6 30.8 22.8 32 15.6C26.4 15.8 21.5 19.6 18.8 28Z"
        fill={petalOuter}
      />
      {/* Left inner petal */}
      <path
        d="M17.4 27.6C12.8 23.4 10.6 17.2 12.2 10.2C16.2 13.4 18.2 19.4 17.4 27.6Z"
        fill={petalMid}
      />
      {/* Right inner petal */}
      <path
        d="M18.6 27.6C23.2 23.4 25.4 17.2 23.8 10.2C19.8 13.4 17.8 19.4 18.6 27.6Z"
        fill={petalMid}
      />
      {/* Center botanical leaf */}
      <path
        d="M18 6C21.2 11.4 21.2 21.6 18 28C14.8 21.6 14.8 11.4 18 6Z"
        fill={petalCenter}
      />
    </svg>
  );
}
