'use client';

import { useState } from 'react';
import { Gem } from 'lucide-react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export function LuxuryImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition = 'center center',
  loading = 'lazy',
}: LuxuryImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F1DFD0] via-[#FFF8F1] to-[#EAD3BE] text-[#7A5B4C] p-6 text-center"
      >
        <Gem className="w-8 h-8 text-[#D8B878] mb-2 stroke-[1.5]" />
        <span className="font-serif text-base text-[#3B2117] font-medium max-w-[20ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={className}
      loading={loading}
    />
  );
}
