import React, { useId } from 'react';
import { INSTAGRAM_URL } from '../data/templeContent';

interface InstagramLogoLinkProps {
  size?: 'sm' | 'md' | 'lg';
  ariaLabel?: string;
  className?: string;
}

export const InstagramLogoLink: React.FC<InstagramLogoLinkProps> = ({
  size = 'md',
  ariaLabel = 'Visit Shree Bal Hanuman Mandir IIT Indore on Instagram',
  className = '',
}) => {
  const gradId = useId();

  const dimensions =
    size === 'sm'
      ? { box: 'min-w-[36px] min-h-[36px] p-1.5', svg: 'w-5 h-5' }
      : size === 'lg'
      ? { box: 'min-w-[48px] min-h-[48px] p-2', svg: 'w-8 h-8' }
      : { box: 'min-w-[44px] min-h-[44px] p-2', svg: 'w-6 h-6' };

  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      title={ariaLabel}
      className={`inline-flex items-center justify-center rounded-xl transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] shrink-0 ${dimensions.box} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={dimensions.svg}
      >
        <defs>
          <radialGradient
            id={gradId}
            cx="30%"
            cy="107%"
            r="150%"
            fx="30%"
            fy="107%"
          >
            <stop offset="0%" stopColor="#fdf497" />
            <stop offset="5%" stopColor="#fdf497" />
            <stop offset="45%" stopColor="#fd5949" />
            <stop offset="60%" stopColor="#d6249f" />
            <stop offset="90%" stopColor="#285AEB" />
          </radialGradient>
        </defs>
        <rect
          x="1.5"
          y="1.5"
          width="21"
          height="21"
          rx="5.5"
          fill={`url(#${gradId})`}
        />
        <rect
          x="5.25"
          y="5.25"
          width="13.5"
          height="13.5"
          rx="3.75"
          stroke="#FFFFFF"
          strokeWidth="1.6"
        />
        <circle
          cx="12"
          cy="12"
          r="3.25"
          stroke="#FFFFFF"
          strokeWidth="1.6"
        />
        <circle cx="16.1" cy="7.9" r="0.95" fill="#FFFFFF" />
      </svg>
    </a>
  );
};
