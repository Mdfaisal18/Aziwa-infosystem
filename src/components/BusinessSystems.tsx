import { Check } from 'lucide-react';
import { BUSINESS_SYSTEMS } from '../data/homeData';
import { Photo } from './Photo';
import { Reveal } from './Reveal';

/** Enterprise systems we develop to order. Shown on the software development page. */
export function BusinessSystems() {
  return (
    <section id="enterprise-software" className="bg-surface">
      <div className="wrap py-20 lg:py-28">
        <div className="max-w-[760px]">
          <h2 className="type-title">Enterprise software, developed for your company</h2>
          <p className="type-lead mt-5 text-ink-muted">
            We do not sell a packaged system. We develop the parts your departments need, move your existing data and
            connect the result to the software you keep.
          </p>
        </div>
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
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
