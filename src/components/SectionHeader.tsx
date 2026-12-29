interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'split';
  action?: React.ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
}: SectionHeaderProps) {
  if (align === 'split') {
    return (
      <div className="flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-3">
          {eyebrow && (
            <p className="text-[13px] font-medium text-burgundy tracking-[0.02em]">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-charcoal">
            {title}
          </h2>
          {description && (
            <p className="text-[16px] leading-relaxed text-charcoal-muted max-w-[65ch]">
              {description}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-3">
      {eyebrow && (
        <p className="text-[13px] font-medium text-burgundy tracking-[0.02em]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-charcoal">
        {title}
      </h2>
      {description && (
        <p className="text-[16px] leading-relaxed text-charcoal-muted max-w-[65ch]">
          {description}
        </p>
      )}
    </div>
  );
}
