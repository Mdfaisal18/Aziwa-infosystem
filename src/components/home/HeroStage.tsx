import { CSSProperties, PointerEvent, useRef } from 'react';
import { Check, Cloud, FileText, ShieldCheck } from 'lucide-react';
import { PHOTOS } from '../../data/photos';

const vars = (v: Record<string, string | number>) => v as CSSProperties;
/** Position in stage units (800 x 740). */
const at = (left: number, top: number, width: number, height?: number): CSSProperties => ({
  left: `${left / 8}%`,
  top: `${top / 7.4}%`,
  width: `${width / 8}%`,
  height: height ? `${height / 7.4}%` : undefined,
});

const CHART = 'M132 640C176 640 186 612 222 616S282 640 318 604S378 586 412 592S462 544 516 520';

/**
 * Hero artwork: an engineer in a data centre, toned to the hero's red, with an operations
 * dashboard and three system messages in front. Figures are sample data.
 */
export function HeroStage() {
  const { file } = PHOTOS.datacenterEngineer;
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      el.style.setProperty('--px', (((clientX - box.left) / box.width) * 2 - 1).toFixed(3));
      el.style.setProperty('--py', (((clientY - box.top) / box.height) * 2 - 1).toFixed(3));
    });
  };
  const onLeave = () => {
    cancelAnimationFrame(frame.current);
    ref.current?.style.setProperty('--px', '0');
    ref.current?.style.setProperty('--py', '0');
  };

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Engineer with a laptop beside server cabinets, with a sample operations dashboard and notices about document capture, sign-in protection and cloud backup."
      className="stage select-none"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div aria-hidden="true" className="stage-inner text-white">
        <div className="drift absolute inset-0">
          <div className="rise absolute" style={{ ...at(96, 24, 690, 520), ...vars({ '--delay': '200ms' }) }}>
            <div className="relative h-full overflow-hidden rounded-[2.4em] shadow-[0_0_0_1px_rgb(255_255_255/0.14),0_3em_6em_-1em_rgb(0_0_0/0.6)]">
              <img
                src={`/images/${file}-800.webp`}
                srcSet={`/images/${file}-800.webp 800w, /images/${file}-1600.webp 1600w`}
                sizes="(min-width: 1024px) 580px, 120vw"
                width={1600}
                height={1200}
                alt=""
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover grayscale"
              />
              <div className="absolute inset-0 bg-[#c4002a] mix-blend-multiply opacity-70" />
              <div className="absolute inset-0 bg-[linear-gradient(20deg,rgb(28_12_15/0.75),transparent_65%)]" />
            </div>
          </div>

          {/* Operations dashboard */}
          <div className="rise absolute" style={{ ...at(130, 396, 430, 316), ...vars({ '--delay': '900ms' }) }}>
            <div className="flex h-full flex-col rounded-[1.8em] bg-[#160c0e] p-[2.2em] shadow-[0_0_0_1px_rgb(255_255_255/0.12),0_3em_6em_-1em_rgb(0_0_0/0.6)]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[1.5em] leading-tight text-white/75">Requests completed this month</p>
                  <p className="mt-[0.1em] text-[3em] font-semibold leading-tight tracking-[-0.03em] tabular-nums">6,214</p>
                </div>
                <p className="rounded-full bg-primary px-[0.9em] py-[0.35em] text-[1.4em] font-semibold text-white">All teams</p>
              </div>
              <div className="mt-auto flex justify-between text-[1.3em] tabular-nums text-white/70">
                {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((week) => (
                  <span key={week}>{week}</span>
                ))}
              </div>
            </div>
          </div>
          <svg viewBox="0 0 800 740" className="pointer-events-none absolute inset-0 h-full w-full">
            <g className="pop" style={vars({ '--delay': '1500ms' })} stroke="#fff" strokeOpacity="0.13">
              {[520, 560, 600, 640].map((y) => (
                <path key={y} d={`M152 ${y}H538`} />
              ))}
            </g>
            <defs>
              <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#d3002b" stopOpacity="0.85" />
                <stop offset="1" stopColor="#d3002b" stopOpacity="0.08" />
              </linearGradient>
            </defs>
            <path className="fade-late" d={`${CHART}V666H132Z`} fill="url(#hero-area)" />
            <path
              className="draw"
              style={vars({ '--time': '900ms', '--delay': '1500ms' })}
              d={CHART}
              pathLength={1}
              fill="none"
              stroke="#ffe3e7"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle className="pop" style={vars({ '--delay': '2300ms' })} cx="516" cy="520" r="9" fill="#fff" stroke="#a60022" strokeWidth="4.5" />
          </svg>
        </div>

        {/* Loose panels at different depths */}
        <div className="layer absolute hidden sm:block" style={{ ...at(548, 486, 236), ...vars({ '--depth': 12 }) }}>
          <div className="rise" style={vars({ '--delay': '1500ms' })}>
            <div className="float" style={vars({ '--delay': '-2s' })}>
              <div className="panel glass p-[2em]">
                <p className="text-[1.6em] font-semibold">Sign-in protection</p>
                {[
                  ['Identity confirmed', 'Finance user'],
                  ['Unknown device blocked', 'Security notice'],
                ].map(([title, team]) => (
                  <div key={title} className="mt-[1.4em] flex items-center gap-[1.2em]">
                    <span className="flex h-[2.8em] w-[2.8em] shrink-0 items-center justify-center rounded-full bg-white text-primary">
                      {title.startsWith('Identity') ? <Check className="h-[1.6em] w-[1.6em]" strokeWidth={3} /> : <ShieldCheck className="h-[1.6em] w-[1.6em]" strokeWidth={2.4} />}
                    </span>
                    <span className="min-w-0 leading-tight">
                      <span className="block text-[1.5em] font-medium">{title}</span>
                      <span className="block text-[1.35em] text-white/80">{team}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="layer absolute" style={{ ...at(64, 74, 226), ...vars({ '--depth': -9 }) }}>
          <div className="rise" style={vars({ '--delay': '1250ms' })}>
            <div className="float">
              <div className="panel glass p-[1.8em]">
                <div className="flex items-center gap-[1.2em]">
                  <FileText className="h-[2.6em] w-[2.6em] shrink-0" strokeWidth={1.7} />
                  <p className="text-[1.5em] font-semibold">Invoice read by AI</p>
                </div>
                <div className="mt-[1.3em] flex items-baseline justify-between border-t border-white/20 pt-[1.2em]">
                  <span className="text-[1.4em]">8 fields found</span>
                  <span className="text-[1.4em] font-semibold">Checked</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="layer absolute hidden sm:block" style={{ ...at(600, 92, 192), ...vars({ '--depth': 16 }) }}>
          <div className="rise" style={vars({ '--delay': '1750ms' })}>
            <div className="float" style={vars({ '--delay': '-4.5s' })}>
              <div className="panel glass flex items-center gap-[1.2em] px-[1.6em] py-[1.4em]">
                <Cloud className="h-[2.4em] w-[2.4em] shrink-0" strokeWidth={1.8} />
                <span className="leading-tight">
                  <span className="block text-[1.5em] font-semibold">Cloud backup</span>
                  <span className="block text-[1.35em] text-white/80">Completed 02:00</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
