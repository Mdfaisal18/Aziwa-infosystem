import { PHOTOS } from '../data/photos';
import type { BandPhoto } from '../data/serviceVisuals';

/**
 * Full-width photo behind a coal section, which needs `relative isolate`.
 * Uses <file>-band-800/-1600.webp: the photo toned from coal to the logo red.
 */
export function SectionPhoto({ name }: { name: BandPhoto }) {
  const { file } = PHOTOS[name];
  return (
    <div aria-hidden="true" className="section-photo">
      <img
        src={`/images/${file}-band-800.webp`}
        srcSet={`/images/${file}-band-800.webp 800w, /images/${file}-band-1600.webp 1600w`}
        sizes="100vw"
        width={1600}
        height={1200}
        alt=""
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
