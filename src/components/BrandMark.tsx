/**
 * Official AZIWA INFOSYSTEMS logo on a transparent background.
 * Its dark lettering needs a light ground, so `inverted` adds a white plate for dark sections.
 */
export function BrandMark({ inverted = false }: { inverted?: boolean }) {
  const logo = (
    <img
      src="/images/aziwa-logo-400.webp"
      alt="AZIWA INFOSYSTEMS, delivering actionable information"
      width={400}
      height={95}
      decoding="async"
      className="block h-[42px] w-auto max-w-none shrink-0 select-none sm:h-[46px]"
    />
  );

  if (inverted) {
    return <span className="inline-flex shrink-0 items-center rounded-[6px] bg-white px-4 py-3">{logo}</span>;
  }

  return logo;
}
