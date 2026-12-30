import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs, type Crumb } from './Breadcrumbs';

/** Shared opening for inner pages: wide headline, one lead paragraph, optional visual. */
export function PageHero({
  title,
  lead,
  children,
  visual,
  back,
  crumbs,
}: {
  title: string;
  lead: string;
  children?: ReactNode;
  visual?: ReactNode;
  /** Link to the parent page, shown above the headline. */
  back?: { label: string; to: string };
  /** Full path to this page, used in place of `back`. */
  crumbs?: Crumb[];
}) {
  return (
    <section className="bg-surface">
      <div className={`wrap grid gap-10 py-14 lg:py-20 ${visual ? 'lg:grid-cols-12 lg:items-center' : ''}`}>
        <div className={visual ? 'lg:col-span-6' : 'grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end'}>
          {crumbs && <Breadcrumbs items={crumbs} />}
          {back && (
            <Link to={back.to} className="mb-4 inline-block py-2 underline underline-offset-4">
              {back.label}
            </Link>
          )}
          <h1 className={`rise type-hero !text-[clamp(2.2rem,3.9vw,3.6rem)] ${visual ? '' : 'lg:col-span-8'}`}>{title}</h1>
          <div className={`rise ${visual ? 'mt-6' : 'lg:col-span-4'}`} style={{ animationDelay: '120ms' }}>
            <p className="type-lead max-w-[52ch] text-ink-muted">{lead}</p>
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </div>
        </div>
        {visual && <div className="lg:col-span-6">{visual}</div>}
      </div>
    </section>
  );
}
