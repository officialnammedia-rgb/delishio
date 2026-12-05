import React from 'react';

interface DelishioLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Transparent-background Delishio wordmark using the exact brand logo asset:
 * Deep Plum letters for light surfaces (`dark`) and crisp white for dark surfaces (`light`),
 * both keeping the Electric Coral 4-point star aligned over the right shoulder of "d".
 */
export const DelishioLogo: React.FC<DelishioLogoProps> = ({
  variant = 'dark',
  className = 'h-8 w-auto',
}) => {
  const src =
    variant === 'light'
      ? '/images/delishio-logo-white.png'
      : '/images/delishio-logo-plum.png';

  return (
    <img
      src={src}
      alt="delishio"
      width={915}
      height={245}
      decoding="async"
      draggable={false}
      className={`select-none object-contain ${className}`}
    />
  );
};

/**
 * Compact transparent Delishio squircle app icon ("d" cut from wordmark + right-shoulder star).
 * Supports plum-coral (for light surfaces) and coral-plum (for dark surfaces).
 */
export const DelishioMark: React.FC<{ variant?: 'dark' | 'light'; className?: string }> = ({
  variant = 'light',
  className = 'w-6 h-6',
}) => {
  const bg = variant === 'light' ? '#FF4D3D' : '#230C33';
  const dColor = variant === 'light' ? '#230C33' : '#FF4D3D';
  const starColor = '#B9F527';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="delishio mark"
    >
      <rect x="2" y="2" width="60" height="60" rx="15" fill={bg} />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M32.8 17.5H39.2V50.2H32.8V46.8C30.6 49.4 27.6 50.8 24.0 50.8C17.2 50.8 12.8 45.4 12.8 38.6C12.8 31.8 17.2 26.4 24.0 26.4C27.6 26.4 30.6 27.8 32.8 30.4V17.5ZM25.9 32.3C22.1 32.3 19.5 34.9 19.5 38.6C19.5 42.3 22.1 44.9 25.9 44.9C29.7 44.9 32.5 42.3 32.5 38.6C32.5 34.9 29.7 32.3 25.9 32.3Z"
        fill={dColor}
      />
      <path
        d="M41.8 10.2C42.6 18.8 44.8 21.0 53.2 21.8C44.8 22.6 42.6 24.8 41.8 33.4C41.0 24.8 38.8 22.6 30.4 21.8C38.8 21.0 41.0 18.8 41.8 10.2Z"
        fill={starColor}
      />
    </svg>
  );
};
