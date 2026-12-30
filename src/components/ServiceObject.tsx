import type { ObjectName } from '../data/serviceVisuals';

/** Decorative 3D object. The text beside it always names the service. */
export function ServiceObject({ name, sizes = '200px', eager, className = '' }: { name: ObjectName; sizes?: string; eager?: boolean; className?: string }) {
  return (
    <img
      src={`/images/3d/${name}-480.webp`}
      srcSet={`/images/3d/${name}-480.webp 480w, /images/3d/${name}-960.webp 960w`}
      sizes={sizes}
      width={960}
      height={960}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`object-3d ${className}`}
    />
  );
}
