import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Bell, FileInput, Receipt, SlidersHorizontal } from 'lucide-react';
import { AUTOMATION } from '../../data/homeData';
import { useInView } from '../../hooks/useInView';
import { SectionPhoto } from '../SectionPhoto';
import { Reveal } from '../Reveal';

const ICONS = [FileInput, SlidersHorizontal, Bell, Receipt, BarChart3];

/** The same order-to-report process, by hand and automated. */
export function Automation() {
  const [automated, setAutomated] = useState(true);
  const { ref, shown } = useInView<HTMLOListElement>();
  const steps = automated ? AUTOMATION.automated : AUTOMATION.manual;

  return (
    <section className="notch on-dark relative isolate bg-coal text-white">
      <SectionPhoto name="mobileRobot" />
      <div className="wrap py-20 lg:py-28">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="type-title">Let the system do the chasing</h2>
            <p className="type-lead mt-5 max-w-[58ch] text-white/80">
              Much of office work is moving the same information from one place to another. Business
              automation removes those steps. Compare a typical order before and after.
            </p>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <div role="group" aria-label="Compare the process" className="inline-flex rounded-lg bg-white/10 p-1">
              {[false, true].map((value) => (
                <button
                  key={String(value)}
                  type="button"
                  aria-pressed={automated === value}
                  onClick={() => setAutomated(value)}
                  className={`min-h-11 rounded-md px-5 font-semibold transition-colors ${
                    automated === value ? 'bg-white text-ink' : 'text-white/85 hover:text-white'
                  }`}
                >
                  {value ? 'Automated' : 'By hand'}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <ol ref={ref} data-shown={shown} aria-live="polite" className="relative mt-14 grid gap-8 lg:mt-16 lg:grid-cols-5 lg:gap-6">
          <li aria-hidden="true" className="absolute left-7 right-[calc(20%-3rem)] top-7 hidden h-0.5 bg-white/15 lg:block">
            <span
              className={`flow-line block h-full bg-primary-bright transition-opacity duration-500 ${automated ? 'opacity-100' : 'opacity-0'}`}
            />
          </li>
          {steps.map((step, i) => {
            const Icon = ICONS[i];
            return (
              <li key={i} className="relative flex items-center gap-5 lg:block">
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-lg transition-colors duration-500 ${
                    automated ? 'bg-primary text-white' : 'bg-[#454142] text-white'
                  }`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <span key={String(automated)} className="swap-in block text-lg font-medium leading-snug lg:mt-6 lg:max-w-[20ch]">
                  {step}
                </span>
              </li>
            );
          })}
        </ol>
        <Link to="/services/business-process-automation" className="btn btn-light mt-12">
          See automation services
        </Link>
      </div>
    </section>
  );
}
