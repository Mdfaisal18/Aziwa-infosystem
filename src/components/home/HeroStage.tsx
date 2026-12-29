import { CSSProperties, PointerEvent, useRef } from 'react';
import { Boxes, Check, Cloud, FileText, LayoutDashboard, ReceiptText, RefreshCw, Smartphone, Users } from 'lucide-react';
import { KOLAM_DOTS, KOLAM_PATH } from '../../data/kolam';

const vars = (v: Record<string, string | number>) => v as CSSProperties;
/** Position in stage units (800 x 740). */
const at = (left: number, top: number, width: number, height?: number): CSSProperties => ({
  left: `${left / 8}%`,
  top: `${top / 7.4}%`,
  width: `${width / 8}%`,
  height: height ? `${height / 7.4}%` : undefined,
});

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const CHART = 'M132 640C176 640 186 612 222 616S282 640 318 604S378 586 412 592S462 544 516 520';

/** Dots that stand for a kind of software, keyed by position. */
const MODULES: Partial<Record<string, typeof Boxes>> = {
  '440,16': Users,
  '440,176': LayoutDashboard,
  '120,336': ReceiptText,
  '280,336': Boxes,
  '600,336': Smartphone,
  '760,336': Cloud,
};

/**
 * Hero artwork. One unbroken kolam line gathers every dot (the records), leaves the
 * pattern and becomes the trend line of the dashboard. Figures are sample data.
 */
export function HeroStage() {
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
      aria-label="One continuous line loops around a grid of dots in the pattern of a Tamil kolam, then runs into a business dashboard and becomes its sales chart."
      className="stage select-none"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div aria-hidden="true" className="stage-inner text-white">
        {/* The drawing */}
        <div className="drift absolute inset-0">
          <svg viewBox="0 0 800 740" className="absolute inset-0 h-full w-full overflow-visible">
            {KOLAM_DOTS.map(([x, y], i) => {
              const Icon = MODULES[`${x},${y}`];
              return (
              <g key={i} className="knot">
                <circle cx={x} cy={y} r="36" fill="transparent" />
                <circle className="halo" cx={x} cy={y} r="25" fill="#fff" fillOpacity="0.2" />
                <circle
                  className="pop"
                  style={vars({ '--delay': `${100 + (Math.abs(x - 440) + Math.abs(y - 336)) * 1.4}ms` })}
                  cx={x}
                  cy={y}
                  r={Icon ? 20 : 5}
                  fill={Icon ? '#fff' : '#ff9dab'}
                />
                {Icon && <Icon x={x - 11} y={y - 11} width={22} height={22} color="#a60022" strokeWidth={2.2} />}
              </g>
              );
            })}
            <path
              className="draw pointer-events-none"
              style={vars({ '--time': '2600ms', '--delay': '350ms' })}
              d={KOLAM_PATH}
              pathLength={1}
              fill="none"
              stroke="#ffe3e7"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle className="bead" r="8" fill="#fff" stroke="#a60022" strokeWidth="5" style={{ offsetPath: `path('${KOLAM_PATH}')` }} />
          </svg>

          {/* Dashboard: the line arrives here */}
          <div className="rise absolute" style={{ ...at(130, 396, 430, 316), ...vars({ '--delay': '900ms' }) }}>
            <div className="flex h-full flex-col rounded-[1.8em] bg-[#160c0e] p-[2.2em] shadow-[0_0_0_1px_rgb(255_255_255/0.12),0_3em_6em_-1em_rgb(0_0_0/0.6)]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[1.5em] leading-tight text-white/75">Net sales this month</p>
                  <p className="mt-[0.1em] text-[3em] font-semibold leading-tight tracking-[-0.03em] tabular-nums">{inr.format(482600)}</p>
                </div>
                <p className="rounded-full bg-primary px-[0.9em] py-[0.35em] text-[1.4em] font-semibold text-white">All branches</p>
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
              style={vars({ '--time': '900ms', '--delay': '2750ms' })}
              d={CHART}
              pathLength={1}
              fill="none"
              stroke="#ffe3e7"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle className="pop" style={vars({ '--delay': '3450ms' })} cx="516" cy="520" r="9" fill="#fff" stroke="#a60022" strokeWidth="4.5" />
          </svg>
        </div>

        {/* Loose panels at different depths */}
        <div className="layer absolute hidden sm:block" style={{ ...at(548, 486, 236), ...vars({ '--depth': 12 }) }}>
          <div className="rise" style={vars({ '--delay': '1500ms' })}>
            <div className="float" style={vars({ '--delay': '-2s' })}>
              <div className="panel glass p-[2em]">
                <p className="text-[1.6em] font-semibold">Approvals</p>
                {[
                  ['Freight contract', 'Finance'],
                  ['Laptop order', 'Admin'],
                ].map(([title, team]) => (
                  <div key={title} className="mt-[1.4em] flex items-center gap-[1.2em]">
                    <span className="flex h-[2.8em] w-[2.8em] shrink-0 items-center justify-center rounded-full bg-white text-primary">
                      <Check className="h-[1.6em] w-[1.6em]" strokeWidth={3} />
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
                  <p className="text-[1.5em] font-semibold">Invoice 2048</p>
                </div>
                <div className="mt-[1.3em] flex items-baseline justify-between border-t border-white/20 pt-[1.2em]">
                  <span className="text-[1.6em] tabular-nums">{inr.format(64430)}</span>
                  <span className="text-[1.4em] font-semibold">Paid</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="layer absolute hidden sm:block" style={{ ...at(600, 92, 192), ...vars({ '--depth': 16 }) }}>
          <div className="rise" style={vars({ '--delay': '1750ms' })}>
            <div className="float" style={vars({ '--delay': '-4.5s' })}>
              <div className="panel glass flex items-center gap-[1.2em] px-[1.6em] py-[1.4em]">
                <RefreshCw className="h-[2.4em] w-[2.4em] shrink-0" strokeWidth={1.8} />
                <span className="leading-tight">
                  <span className="block text-[1.5em] font-semibold">Stock synced</span>
                  <span className="block text-[1.35em] text-white/80">4 branches</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
