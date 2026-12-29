import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { BUSINESS_SYSTEMS } from '../data/homeData';
import { Photo } from './Photo';
import { Reveal } from './Reveal';

/** What ERP, CRM and billing each cover. Shown on the enterprise software page. */
export function BusinessSystems() {
  return (
    <section className="bg-surface">
      <div className="wrap py-20 lg:py-28">
        <h2 className="type-title">Three systems, one set of records</h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-7 lg:mt-14">
          {BUSINESS_SYSTEMS.map((system, i) => (
            <li key={system.name} className="flex flex-col">
              <Photo name={system.photo} delay={i * 130} sizes="(min-width: 768px) 30vw, 92vw" />
              <Reveal delay={i * 130} className="flex flex-1 flex-col pt-6">
                <h3 className="type-heading">{system.name}</h3>
                <p className="mt-3 text-ink-muted lg:min-h-[4.6em]">{system.summary}</p>
                <ul className="mt-5 grid gap-2 border-t border-line pt-5">
                  {system.modules.map((module) => (
                    <li key={module} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} />
                      {module}
                    </li>
                  ))}
                </ul>
                {system.to && (
                  <Link to={system.to} className="text-link mt-4 self-start">
                    See our billing product
                  </Link>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
