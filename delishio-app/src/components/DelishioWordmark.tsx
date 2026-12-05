import React from 'react';

interface DelishioWordmarkProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const DelishioWordmark: React.FC<DelishioWordmarkProps> = ({
  variant = 'light',
  className = 'h-7 w-auto',
}) => {
  return (
    <img
      src={
        variant === 'light'
          ? '/images/delishio-logo-white.png'
          : '/images/delishio-logo-plum.png'
      }
      alt="delishio"
      width={915}
      height={245}
      draggable={false}
      className={`select-none object-contain ${className}`}
    />
  );
};
