import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  containerClassName?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-[#EBE6DF]',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={containerClassName}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      ) : (
        <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F7F4EE] via-[#EBE6DF] to-[#D6CEBE] text-[#1C1917]">
          <Sparkles className="w-8 h-8 text-[#9A3412] mb-3 opacity-80" />
          <p className="font-serif-display text-xl font-semibold text-[#1C1917]">
            {fallbackTitle}
          </p>
          {fallbackSubtitle && (
            <p className="text-xs text-[#57534E] mt-1 max-w-xs">
              {fallbackSubtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
