import { useState } from 'react';
import { Sun } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'RajSolarBox.info Solar Energy Visual',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[220px] flex flex-col items-center justify-center gap-3 p-8 text-center bg-gradient-to-br from-[#14532D] via-[#059669] to-[#112218] text-white"
      >
        <span className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
          <Sun className="w-6 h-6 text-[#EAB308]" aria-hidden="true" />
        </span>
        <p className="font-display text-sm font-semibold tracking-tight max-w-xs">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
