import { TESTIMONIALS } from '../../data/homeData';

/** Approved client quotes. Renders nothing until homeData.ts has entries. */
export function ClientProof() {
  if (!TESTIMONIALS.length) return null;
  return (
    <section className="bg-surface">
      <div className="wrap py-20 lg:py-28">
        <h2 className="type-title">What clients say</h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <li key={item.name}>
              <figure>
                <blockquote className="type-heading !font-medium">“{item.quote}”</blockquote>
                <figcaption className="mt-5 text-ink-muted">
                  <strong className="font-semibold text-ink">{item.name}</strong>, {item.role}, {item.company}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
