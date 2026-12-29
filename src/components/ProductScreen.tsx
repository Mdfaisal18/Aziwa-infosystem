import { ReactNode } from 'react';

/** Illustrative product screens drawn in markup. All figures are sample data. */
const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

function Window({ title, children, side }: { title: string; children: ReactNode; side?: string[] }) {
  return (
    <div className="w-full overflow-hidden rounded-md bg-white text-ink shadow-[0_24px_48px_-24px_rgb(35_31_32/0.4)]">
      <div className="flex">
        {side && (
          <div className="hidden w-36 shrink-0 bg-coal p-4 text-[13px] text-white/70 sm:block">
            <div className="mb-6 h-5 w-5 rounded-full border-[5px] border-primary bg-white" />
            {side.map((item, i) => (
              <p key={item} className={`mb-1 rounded-md px-2 py-1.5 ${i === 0 ? 'bg-white/15 text-white' : ''}`}>
                {item}
              </p>
            ))}
          </div>
        )}
        <div className="min-w-0 flex-1 p-5 sm:p-6">
          <p className="mb-5 text-lg font-semibold tracking-[-0.01em]">{title}</p>
          {children}
        </div>
      </div>
    </div>
  );
}

function Analytics() {
  const bars = [42, 48, 45, 58, 54, 66, 61, 72, 69, 84, 78, 92];
  const branches: [string, number][] = [['T. Nagar', 92], ['Adyar', 74], ['Velachery', 61], ['Tambaram', 38]];
  return (
    <Window title="Sales overview" side={['Overview', 'Branches', 'Surveys', 'Reports']}>
      <div className="grid grid-cols-3 gap-3">
        {[['Net sales', inr.format(482600)], ['Orders', '6,214'], ['Survey score', '4.4 of 5']].map(([k, v]) => (
          <div key={k}>
            <p className="text-[13px] text-ink-subtle">{k}</p>
            <p className="text-[clamp(1rem,1.6vw,1.35rem)] font-semibold tabular-nums tracking-[-0.02em]">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex h-32 items-end gap-1.5 border-b border-line sm:h-36">
        {bars.map((h, i) => (
          <div key={i} style={{ height: `${h}%` }} className={`flex-1 ${i > 9 ? 'bg-primary' : 'bg-primary/20'}`} />
        ))}
      </div>
      <div className="mt-5 space-y-2.5">
        {branches.map(([name, value]) => (
          <div key={name} className="flex items-center gap-3 text-[13px]">
            <span className="w-20 shrink-0">{name}</span>
            <span className="h-2 flex-1 bg-surface-alt">
              <span className="block h-full bg-primary" style={{ width: `${value}%` }} />
            </span>
            <span className="w-9 text-right tabular-nums text-ink-subtle">{value}%</span>
          </div>
        ))}
      </div>
    </Window>
  );
}

function Billing() {
  const lines: [string, number, number][] = [['Cotton shirt, M', 2, 1299], ['Linen trousers, 32', 1, 1899], ['Leather belt', 1, 899], ['Canvas tote', 3, 349]];
  const total = lines.reduce((sum, [, qty, price]) => sum + qty * price, 0);
  return (
    <Window title="Counter 2, new bill" side={['Billing', 'Stock', 'Returns', 'Day close']}>
      <table className="w-full text-[14px] tabular-nums">
        <thead>
          <tr className="text-left text-[13px] text-ink-subtle">
            <th className="pb-2 font-normal">Item</th>
            <th className="pb-2 text-right font-normal">Qty</th>
            <th className="pb-2 text-right font-normal">Amount</th>
          </tr>
        </thead>
        <tbody>
          {lines.map(([name, qty, price]) => (
            <tr key={name} className="border-t border-line">
              <td className="py-2.5">{name}</td>
              <td className="py-2.5 text-right">{qty}</td>
              <td className="py-2.5 text-right">{inr.format(qty * price)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-3 flex items-end justify-between bg-surface p-4">
        <span className="text-[14px]">Total to pay</span>
        <span className="text-2xl font-semibold tabular-nums tracking-[-0.02em]">{inr.format(total)}</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[14px] font-semibold">
        <span className="bg-primary py-3 text-white">UPI</span>
        <span className="bg-surface-alt py-3">Card</span>
        <span className="bg-surface-alt py-3">Cash</span>
      </div>
    </Window>
  );
}

function Workflow() {
  const columns: [string, [string, string, boolean?][]][] = [
    ['Requested', [['Laptop order', 'Finance'], ['Vendor onboarding', 'Stores']]],
    ['In review', [['Freight contract', 'Due today', true], ['Office lease', 'Legal']]],
    ['Approved', [['Printer service', 'Admin'], ['Travel advance', 'HR'], ['Storage racks', 'Stores']]],
  ];
  return (
    <Window title="Purchase approvals">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {columns.map(([name, cards]) => (
          <div key={name} className="min-h-[250px] min-w-0 bg-surface p-2 sm:p-3">
            <p className="mb-3 text-[13px] font-semibold">{name}</p>
            <div className="space-y-2">
              {cards.map(([title, meta, flag]) => (
                <div key={title} className={`p-2.5 text-[13px] leading-snug ${flag ? 'bg-primary text-white' : 'bg-white'}`}>
                  <p className="break-words font-semibold">{title}</p>
                  <p className={flag ? '' : 'text-ink-subtle'}>{meta}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Window>
  );
}

function Field() {
  return (
    <div className="mx-auto w-[min(270px,80%)] rounded-[30px] bg-ink p-2.5 shadow-[0_24px_48px_-24px_rgb(35_31_32/0.4)]">
      <div className="overflow-hidden rounded-[22px] bg-white text-ink">
        <div className="bg-coal px-5 pb-4 pt-6 text-white">
          <p className="text-[13px] text-white/75">Store audit</p>
          <p className="text-lg font-semibold">Adyar branch</p>
        </div>
        <div className="space-y-4 p-5 text-[14px]">
          <div>
            <p className="mb-2">Is the shelf fully stocked?</p>
            <div className="grid grid-cols-2 gap-2 text-center font-semibold">
              <span className="bg-primary py-2 text-white">Yes</span>
              <span className="bg-surface-alt py-2">No</span>
            </div>
          </div>
          <div>
            <p className="mb-2">Display condition</p>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <span key={n} className={`h-7 flex-1 ${n < 5 ? 'bg-primary' : 'bg-surface-alt'}`} />
              ))}
            </div>
          </div>
          <div>
            <div className="mb-1.5 flex justify-between text-[13px]">
              <span>Progress</span>
              <span className="tabular-nums">8 of 12</span>
            </div>
            <div className="h-1.5 bg-surface-alt">
              <div className="h-full w-2/3 bg-primary" />
            </div>
          </div>
          <div className="bg-primary py-3 text-center font-semibold text-white">Save and sync</div>
        </div>
      </div>
    </div>
  );
}

const SCREENS: Record<string, () => ReactNode> = {
  'analytics-reporting-platform': Analytics,
  'retail-operations-suite': Billing,
  'business-process-workflow-suite': Workflow,
  'mobile-field-operations-app': Field,
};

export function ProductScreen({ slug, name }: { slug: string; name: string }) {
  const Screen = SCREENS[slug];
  if (!Screen) return null;
  return (
    <div role="img" aria-label={`Illustration of a ${name} screen with sample data`} className="w-full select-none">
      <div aria-hidden="true">
        <Screen />
      </div>
    </div>
  );
}
