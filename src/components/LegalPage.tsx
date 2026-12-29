import { ReactNode } from 'react';
import { PageHero } from './PageHero';
import { PageMeta } from './PageMeta';

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

interface LegalPageProps {
  title: string;
  lead: string;
  description: string;
  path: string;
  /** ISO date, for example 2026-12-29. */
  updated: string;
  sections: LegalSection[];
}

/** Marks a legal detail the company still has to supply. */
export function ToConfirm({ children }: { children: string }) {
  return (
    <mark className="box-decoration-clone bg-primary-soft px-1.5 py-0.5 text-[0.95em] font-medium text-primary-deep">
      [To be added: {children}]
    </mark>
  );
}

/** Renders a value, or a clearly marked placeholder while it is empty. */
export function ValueOr({ value, missing, href }: { value: string; missing: string; href?: string }) {
  if (!value) return <ToConfirm>{missing}</ToConfirm>;
  return href ? <a href={href}>{value}</a> : <>{value}</>;
}

export function LegalPage({ title, lead, description, path, updated, sections }: LegalPageProps) {
  const contents = (
    <ul>
      {sections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className="inline-block py-1.5 text-ink underline-offset-4 hover:text-primary hover:underline"
          >
            {section.title}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <PageMeta title={title} description={description} path={path} />
      <PageHero title={title} lead={lead} />
      <div className="bg-white">
        <div className="wrap grid gap-10 py-12 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-ink-muted">
                Last updated{' '}
                <time dateTime={updated}>
                  {new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(updated))}
                </time>
              </p>
              <nav aria-label="On this page" className="mt-6 hidden lg:block">
                {contents}
              </nav>
              <details className="mt-4 bg-surface lg:hidden">
                <summary className="cursor-pointer px-4 py-3.5 font-semibold">On this page</summary>
                <nav aria-label="On this page" className="px-4 pb-4">
                  {contents}
                </nav>
              </details>
            </div>
          </div>
          <div className="prose-legal min-w-0 break-words lg:col-span-8">
            {sections.map((section) => (
              <section key={section.id} aria-labelledby={section.id}>
                <h2 id={section.id}>{section.title}</h2>
                {section.body}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
