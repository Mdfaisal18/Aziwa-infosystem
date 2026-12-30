import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import type { Topic } from '../data/topics';
import { Photo } from './Photo';

/** Body of the Solutions and Industries pages: a list of links on the left, one section per topic. */
export function TopicSections({
  topics,
  label,
  pointsTitle,
  pageLink,
}: {
  topics: Topic[];
  label: string;
  pointsTitle: string;
  /** Link to the topic's own page, where one exists. */
  pageLink?: (topic: Topic) => { label: string; to: string };
}) {
  return (
    <div className="bg-white">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <nav aria-label={label} className="hidden lg:col-span-4 lg:block">
          <ul className="sticky top-28 space-y-0.5">
            {topics.map((topic) => (
              <li key={topic.id}>
                <a href={`#${topic.id}`} className="inline-block py-1.5 text-lg font-medium underline-offset-4 hover:text-primary hover:underline">
                  {topic.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-16 lg:col-span-8 lg:space-y-24">
          {topics.map((topic) => (
            <article key={topic.id} id={topic.id}>
              <Photo name={topic.photo} sizes="(min-width: 1024px) 60vw, 92vw" className="mb-8 !aspect-[16/8]" />
              <h2 className="type-title no-mark !text-[clamp(1.75rem,2.9vw,2.6rem)]">{topic.title}</h2>
              <p className="type-lead mt-5 max-w-[62ch] text-ink-muted">{topic.problem}</p>
              <p className="mt-4 max-w-[64ch] text-[1.0625rem] leading-relaxed text-ink-muted">{topic.approach}</p>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-lg font-semibold">{pointsTitle}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {topic.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="planes-soft self-start rounded-xl p-6 lg:p-7">
                  <h3 className="text-lg font-semibold">Practical example</h3>
                  <p className="mt-3 text-ink-muted">{topic.example}</p>
                </div>
              </div>
              {pageLink && (
                <Link to={pageLink(topic).to} className="btn btn-primary mt-8">
                  {pageLink(topic).label}
                </Link>
              )}
              <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-1" aria-label={`Services for ${topic.title}`}>
                {topic.services.map((service) => (
                  <li key={service.to}>
                    <Link to={service.to} className="text-link">
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
