import { useState } from 'react';
import { Layers } from 'lucide-react';

interface CorporateImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  fallbackLabel?: string;
  eager?: boolean;
}

/**
 * Resilient image container with zero-broken-image CSS fallback.
 */
export function CorporateImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  fallbackLabel,
  eager = false,
}: CorporateImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-surface border border-line flex flex-col items-center justify-center p-6 text-center ${aspectClass} ${className}`}
      >
        <div className="w-10 h-10 rounded-md bg-white border border-line flex items-center justify-center text-burgundy mb-3">
          <Layers className="w-5 h-5" strokeWidth={1.6} />
        </div>
        <span className="text-xs font-medium text-charcoal-muted max-w-[220px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-surface ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
