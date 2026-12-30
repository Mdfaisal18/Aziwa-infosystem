import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface Crumb {
  label: string;
  to: string;
}

/** Path from the home page. The last entry is the current page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-x-2 text-[15px] text-ink-muted">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.to} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="py-2 font-medium text-ink">
                  {item.label}
                </span>
              ) : (
                <>
                  <Link to={item.to} className="py-2 underline decoration-line underline-offset-4 transition-colors hover:text-primary hover:decoration-current">
                    {item.label}
                  </Link>
                  <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
