import React from 'react';

interface DelishioLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Transparent-background Delishio wordmark SVG matching the uploaded brand logo:
 * lowercase geometric "delishio" with Electric Coral 4-point star over the "d" ascender.
 */
export const DelishioLogo: React.FC<DelishioLogoProps> = ({
  variant = 'dark',
  className = 'h-8 w-auto',
}) => {
  const wordColor = variant === 'light' ? '#FFFFFF' : '#230C33';
  const starColor = '#FF4D3D';

  return (
    <svg
      viewBox="0 0 272 78"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="delishio"
    >
      {/* Letter "d" — Scooped top-right notch aligned around star without touching */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M32.5 14 H36.0 C37.2 19.6 39.8 23.0 43.0 25.4 V73.5 H32.5 V68.2 C29.7 72 25.4 74.2 20.1 74.2 C10 74.2 2.2 65.8 2.2 53.7 C2.2 41.6 10 33.2 20.1 33.2 C25.4 33.2 29.7 35.4 32.5 39.2 V14 Z M22.6 43.3 C16.9 43.3 12.9 47.6 12.9 53.7 C12.9 59.8 16.9 64.1 22.6 64.1 C28.4 64.1 32.5 59.8 32.5 53.7 C32.5 47.6 28.4 43.3 22.6 43.3 Z"
        fill={wordColor}
      />

      {/* Signature Electric Coral 4-point star aligned concentrically with "d" pocket */}
      <path
        d="M45.0 0.5 C46.2 9.4 47.9 11.1 56.5 12.2 C47.9 13.3 46.2 15.0 45.0 23.9 C43.8 15.0 42.1 13.3 33.5 12.2 C42.1 11.1 43.8 9.4 45.0 0.5 Z"
        fill={starColor}
      />

      {/* Letter "e" */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M88.8 56.5 H58.2 C59.1 62 63 65.1 68.8 65.1 C73.2 65.1 76.2 63.3 77.9 60.5 L87.7 63.2 C84.5 70.1 77.7 74.2 68.5 74.2 C56 74.2 47.5 65.8 47.5 53.7 C47.5 41.7 56.1 33.2 68.3 33.2 C80.9 33.2 89 41.5 89 53.5 C89 54.6 88.9 55.6 88.8 56.5 Z M78.4 49.4 C77.6 44.3 73.7 41.4 68.3 41.4 C63.1 41.4 59.3 44.3 58.3 49.4 H78.4 Z"
        fill={wordColor}
      />

      {/* Letter "l" */}
      <rect x="94" y="14" width="10.6" height="59.5" fill={wordColor} />

      {/* Letter "i" */}
      <circle cx="116.8" cy="20.6" r="6" fill={wordColor} />
      <rect x="111.5" y="34.2" width="10.6" height="39.3" fill={wordColor} />

      {/* Letter "s" */}
      <path
        d="M144.8 74.2 C133.4 74.2 126.4 68.5 126.1 59.8 H136.4 C136.8 63.6 139.9 65.6 144.9 65.6 C149.4 65.6 151.9 64.1 151.9 61.7 C151.9 59.2 149.3 58.2 142.3 57 C132.4 55.3 127.1 51.9 127.1 44.8 C127.1 37.5 133.9 33.2 144.1 33.2 C154.5 33.2 161 37.9 161.4 45.8 H151.2 C150.7 42.6 148.1 41.1 143.9 41.1 C139.9 41.1 137.4 42.4 137.4 44.5 C137.4 46.8 140 47.7 146.7 48.9 C156.9 50.6 162.3 53.9 162.3 61.3 C162.3 69.2 155.3 74.2 144.8 74.2 Z"
        fill={wordColor}
      />

      {/* Letter "h" */}
      <path
        d="M167.2 14 H177.8 V39.4 C180.5 35.4 184.9 33.2 190.4 33.2 C199.7 33.2 205.5 39.4 205.5 49.4 V73.5 H194.9 V51.6 C194.9 45.9 191.8 42.6 186.6 42.6 C181.2 42.6 177.8 46.2 177.8 52.3 V73.5 H167.2 V14 Z"
        fill={wordColor}
      />

      {/* Letter "i" */}
      <circle cx="217.5" cy="20.6" r="6" fill={wordColor} />
      <rect x="212.2" y="34.2" width="10.6" height="39.3" fill={wordColor} />

      {/* Letter "o" */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M248.5 33.2 C236.6 33.2 227.7 41.8 227.7 53.7 C227.7 65.6 236.6 74.2 248.5 74.2 C260.4 74.2 269.3 65.6 269.3 53.7 C269.3 41.8 260.4 33.2 248.5 33.2 Z M248.5 43.3 C242.6 43.3 238.5 47.6 238.5 53.7 C238.5 59.8 242.6 64.1 248.5 64.1 C254.4 64.1 258.5 59.8 258.5 53.7 C258.5 47.6 254.4 43.3 248.5 43.3 Z"
        fill={wordColor}
      />
    </svg>
  );
};

/**
 * Compact transparent Delishio squircle app icon ("d" + Electric Lime star).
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
        d="M32.0 18.0H34.6C35.5 21.6 37.4 24.2 40.2 26.0V49.5H32.6V45.8C30.5 48.5 27.5 49.9 23.9 49.9C17.1 49.9 12.8 44.6 12.8 37.7C12.8 30.8 17.1 25.5 23.9 25.5C27.5 25.5 30.2 26.9 32.0 29.4V18.0ZM26.1 31.5C22.3 31.5 19.7 34.1 19.7 37.7C19.7 41.3 22.3 43.9 26.1 43.9C29.9 43.9 32.5 41.3 32.5 37.7C32.5 34.1 29.9 31.5 26.1 31.5Z"
        fill={dColor}
      />
      <path
        d="M41.2 7.2C42.1 13.5 43.4 14.9 49.8 15.8C43.4 16.7 42.1 18.1 41.2 24.2C40.3 18.1 39.0 16.7 32.6 15.8C39.0 14.9 40.3 13.5 41.2 7.2Z"
        fill={starColor}
      />
    </svg>
  );
};
