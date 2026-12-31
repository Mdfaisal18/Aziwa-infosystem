import { CSSProperties } from 'react';
import { PHOTOS, PhotoKey } from '../data/photos';
import { useInView } from '../hooks/useInView';

const PHOTO_WIDTHS = [480, 800, 1200, 1600];

interface PhotoProps {
  name: PhotoKey;
  /** Rendered width hint so browsers pick the right file. */
  sizes?: string;
  delay?: number;
  /** Above-the-fold photos load immediately. */
  eager?: boolean;
  className?: string;
}

/** Responsive photo with a one-time wipe reveal and a gentle hover zoom. */
export function Photo({ name, sizes = '(min-width: 1024px) 45vw, 92vw', delay = 0, eager, className = '' }: PhotoProps) {
  const { file, ratio, alt } = PHOTOS[name];
  const { ref, shown } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-shown={shown}
      className={`photo ${className}`}
      style={{ aspectRatio: `${ratio[0]} / ${ratio[1]}`, '--delay': `${delay}ms` } as CSSProperties}
    >
      <div className="photo-mask">
        <img
          src={`/images/${file}-800.webp`}
          srcSet={PHOTO_WIDTHS.map((width) => `/images/${file}-${width}.webp ${width}w`).join(', ')}
          sizes={sizes}
          width={1600}
          height={Math.round((1600 * ratio[1]) / ratio[0])}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          decoding="async"
        />
      </div>
    </div>
  );
}
