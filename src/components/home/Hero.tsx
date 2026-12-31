import { CSSProperties, FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrainCircuit, Cloud, Code2, Compass, KeyRound, Link2, MonitorSmartphone, Pause, Play, ShieldCheck, Workflow, Wrench } from 'lucide-react';
import { SERVICES } from '../../data/services';
import { COMPANY } from '../../data/siteData';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { HeroStage } from './HeroStage';

/** The closing words carry the lighter tint. */
const HEADLINE: [string, boolean][] = [
  ['IT', false],
  ['services', false],
  ['that', false],
  ['build,', false],
  ['secure', false],
  ['and', false],
  ['automate', false],
  ['your', true],
  ['business', true],
];

const TOOLS = [
  { label: 'AI', icon: BrainCircuit, to: '/services/artificial-intelligence' },
  { label: 'Cloud', icon: Cloud, to: '/services/cloud-computing' },
  { label: 'Security', icon: ShieldCheck, to: '/services/cybersecurity' },
  { label: 'Software', icon: Code2, to: '/services/software-development' },
  { label: 'Automation', icon: Workflow, to: '/services/business-process-automation' },
  { label: 'Consulting', icon: Compass, to: '/services/it-consulting-digital-transformation' },
];

const STRENGTHS = [
  { label: 'Built to fit', icon: Wrench },
  { label: 'Access by role', icon: KeyRound },
  { label: 'Links to your tools', icon: Link2 },
  { label: 'Web and mobile', icon: MonitorSmartphone },
];

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties;

export function Hero() {
  const [paused, setPaused] = useState(false);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const navigate = useNavigate();

  const start = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get('email') ?? '').trim();
    // Passed in memory, not in the address, so it does not end up in histories and logs.
    navigate('/contact', { state: { email } });
  };

  return (
    <section className={`on-dark hero-ground relative overflow-hidden text-white ${paused ? 'is-paused' : ''}`}>
      <div className="wrap pb-20 pt-12 sm:pt-16 lg:pb-16 lg:pt-10">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-2 lg:gap-8">
          <div className="max-w-[600px]">
            <h1 className="type-hero">
              {HEADLINE.map(([word, tint], i) => (
                <span key={word}>
                  <span className="word" style={delay(100 + i * 70)}>
                    <span className={tint ? 'hero-tint' : undefined}>{word}</span>
                  </span>{' '}
                </span>
              ))}
            </h1>
            <p className="type-lead rise mt-6 max-w-[48ch] text-white/90" style={delay(600)}>
              <span translate="no">{COMPANY.brandName}</span> provides end-to-end IT services that
              help businesses build, modernise, secure and automate their digital operations.
            </p>

            <form onSubmit={start} className="rise mt-8 max-w-[480px]" style={delay(740)}>
              <label htmlFor="hero-email" className="block font-semibold">
                Tell us about your project
              </label>
              <div className="mt-2.5 flex flex-col gap-2.5 min-[420px]:flex-row">
                <input
                  id="hero-email"
                  name="email"
                  type="email"
                  required
                  maxLength={160}
                  autoComplete="email"
                  spellCheck={false}
                  placeholder="name@company.com…"
                  aria-describedby="hero-email-note"
                  className="field min-w-0 flex-1"
                />
                <button type="submit" className="btn btn-light">
                  Get started
                </button>
              </div>
              <p id="hero-email-note" className="mt-2.5 text-[15px] text-white/80">
                Opens our enquiry form with your email filled in.
              </p>
            </form>
          </div>

          <HeroStage />
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-8 lg:grid-cols-3">
          <div className="rise" style={delay(900)}>
            <div className="hero-card flex h-full flex-col items-start bg-[#160c0e] p-6">
              <p className="text-[2.4rem] font-bold leading-none tracking-[-0.03em] tabular-nums">2011</p>
              <p className="mt-4 text-white/85">
                The year we were incorporated in Chennai, India. Today our IT services cover {SERVICES.length} areas, from AI
                to consulting.
              </p>
              <Link to="/services" className="mt-auto pt-5 font-semibold underline decoration-white/50 underline-offset-[6px] transition-colors hover:decoration-white">
                Explore our services
              </Link>
            </div>
          </div>

          <div className="rise" style={delay(1020)}>
            <div className="hero-card flex h-full flex-col bg-[linear-gradient(215deg,#c90029,#a60022_35%,#4a0a16)] p-6 lg:max-xl:p-4">
              <h2 className="text-lg font-semibold">What we do</h2>
              <ul className="mt-4 grid flex-1 auto-rows-fr grid-cols-1 gap-2.5 min-[360px]:grid-cols-2">
                {TOOLS.map(({ label, icon: Icon, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="flex h-full min-h-12 items-center gap-2.5 rounded-2xl bg-black/30 px-3.5 py-2 text-[15px] lg:max-xl:gap-2 lg:max-xl:px-2.5 font-medium leading-tight transition-colors hover:bg-white hover:text-primary"
                    >
                      <Icon aria-hidden="true" className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rise grid gap-3 md:col-span-2 lg:col-span-1" style={delay(1140)}>
            <div className="hero-card bg-white/[0.09] p-5">
              <h2 className="text-lg font-semibold">Not sure where to start?</h2>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
                <p className="flex-1 basis-44 text-[15px] leading-snug text-white/90">
                  Describe the task that takes too long. We will suggest a practical first step.
                </p>
                <Link to="/contact" className="btn btn-light">
                  Contact us
                </Link>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-3 px-1 py-2 md:grid-cols-4 lg:grid-cols-2">
              {STRENGTHS.map(({ label, icon: Icon }) => (
                <li key={label} className="flex items-center gap-2.5 text-[15px] leading-tight text-white/90">
                  <Icon aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#ffb3be]" strokeWidth={1.8} />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {!reducedMotion && (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? 'Play hero animation' : 'Pause hero animation'}
          className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-black/40 text-white transition-colors hover:bg-white hover:text-primary"
        >
          {paused ? <Play aria-hidden="true" className="h-[18px] w-[18px]" /> : <Pause aria-hidden="true" className="h-[18px] w-[18px]" />}
        </button>
      )}
    </section>
  );
}
