import { CASE_STUDIES, TESTIMONIALS } from '../../data/homeData';
import { Reveal } from '../Reveal';

/** Verified projects and approved quotes. Renders nothing until homeData.ts has entries. */
export function ClientProof() {
  if (!CASE_STUDIES.length && !TESTIMONIALS.length) return null;
  return (
    <section className="bg-surface">
      <div className="wrap space-y-16 py-20 lg:py-28">
        {CASE_STUDIES.length > 0 && (
          <div>
            <h2 className="type-title">Selected projects</h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {CASE_STUDIES.map((item) => (
                <li key={item.title}>
                  <Reveal className="h-full rounded-lg bg-white p-8">
                    <p className="text-ink-subtle">{item.client}</p>
                    <h3 className="type-heading mt-2">{item.title}</h3>
                    <p className="mt-4 text-ink-muted">{item.summary}</p>
                    <p className="mt-4 font-medium">{item.result}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        )}
        {TESTIMONIALS.length > 0 && (
          <div>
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
        )}
      </div>
    </section>
  );
}
