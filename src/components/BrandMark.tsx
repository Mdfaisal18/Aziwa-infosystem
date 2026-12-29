interface BrandMarkProps {
  inverted?: boolean;
  showTagline?: boolean;
}

const LOGO_SRC = '/assets/aistudio/Aziwa_logo_cbd565af.png';

/**
 * Official AZIWA INFOSYSTEMS logo lockup.
 * Crops excessive top/bottom whitespace from the 500x250 source PNG without altering the original file.
 */
export function BrandMark({ inverted = false }: BrandMarkProps) {
  const logoGraphic = (
    <span className="relative block h-[52px] w-[168px] shrink-0 overflow-hidden bg-white">
      <img
        src={LOGO_SRC}
        alt="AZIWA INFOSYSTEMS — delivering actionable information"
        width={500}
        height={250}
        loading="eager"
        decoding="async"
        className="absolute -left-[4px] -top-[22px] h-[89px] w-[178px] max-w-none select-none"
      />
    </span>
  );

  if (inverted) {
    return (
      <span className="inline-flex items-center rounded-[4px] bg-white px-3.5 py-2 shrink-0">
        {logoGraphic}
      </span>
    );
  }

  return logoGraphic;
}
