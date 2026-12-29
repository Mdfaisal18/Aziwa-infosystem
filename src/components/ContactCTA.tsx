import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ContactCTAProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
}

export function ContactCTA({
  title = 'Discuss your enterprise software or data requirements',
  description = 'Reach out to AZIWA INFOSYSTEMS to arrange a discovery conversation on products, custom development, process engineering, or system integration.',
  primaryLabel = 'Start a Conversation',
  primaryTo = '/contact',
}: ContactCTAProps) {
  return (
    <section className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <p className="text-[13px] font-medium text-burgundy">
              Business Enquiries
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-charcoal">
              {title}
            </h2>
            <p className="text-[16px] leading-relaxed text-charcoal-muted max-w-[60ch]">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to={primaryTo}
              className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-burgundy px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-burgundy-deep whitespace-nowrap"
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-[4px] border border-charcoal/20 bg-white px-6 py-3 text-[15px] font-medium text-charcoal transition-colors hover:border-charcoal whitespace-nowrap"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
