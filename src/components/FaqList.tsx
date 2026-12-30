import { Plus } from 'lucide-react';

/** Questions that open in place. Works without JavaScript. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <>
      {items.map((item) => (
        <details key={item.q} className="faq border-t border-line last:border-b">
          <summary className="flex items-center justify-between gap-6 py-5 text-lg font-semibold tracking-[-0.01em] transition-colors hover:text-primary">
            <h3>{item.q}</h3>
            <Plus aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
          </summary>
          <div className="max-w-[64ch] pb-6 text-[1.0625rem] leading-relaxed text-ink-muted">{item.a}</div>
        </details>
      ))}
    </>
  );
}
