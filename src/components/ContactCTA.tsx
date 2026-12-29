import { Link } from 'react-router-dom';

interface ContactCTAProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
}

export function ContactCTA({
  title = 'Tell us what your team needs to see',
  description = 'Describe the process, the data or the product you have in mind. We will come back with a practical first step.',
  primaryLabel = 'Start a conversation',
  primaryTo = '/contact',
}: ContactCTAProps) {
  return (
    <section className="border-t border-line bg-surface">
      <div className="wrap grid gap-8 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
        <div className="space-y-5 lg:col-span-8">
          <h2 className="type-title max-w-[18ch]">{title}</h2>
          <p className="type-lead max-w-[56ch] text-ink-muted">{description}</p>
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <Link to={primaryTo} className="btn btn-primary">
            {primaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
