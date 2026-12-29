import { Link, Navigate, useLocation } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { ContactCTA } from '../components/ContactCTA';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { OLD_SOLUTION_ANCHORS, SERVICES } from '../data/services';

export function ServicesPage() {
  return (
    <>
      <PageMeta
        title="IT Services"
        description="AI and machine learning, cloud computing, cybersecurity, software, web and mobile development, ERP, CRM, automation, IT consulting and data analytics."
        path="/services"
      />
      <PageHero
        title="IT services that work as one"
        lead="Bring us a single bottleneck or a complete programme. Software, data, cloud and security are planned together, so one decision does not undo another."
        visual={<Photo name="datacenterEngineer" eager />}
      />

      <div className="bg-white">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <nav aria-label="Services on this page" className="hidden lg:col-span-4 lg:block">
            <ul className="sticky top-28 space-y-0.5">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`#${service.slug}`}
                    className="inline-block py-1.5 text-lg font-medium underline-offset-4 hover:text-primary hover:underline"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-16 lg:col-span-8 lg:space-y-24">
            {SERVICES.map((service) => (
              <article key={service.slug} id={service.slug}>
                <Photo name={service.photo} sizes="(min-width: 1024px) 60vw, 92vw" className="mb-8 !aspect-[16/8]" />
                <h2 className="type-title no-mark !text-[clamp(1.75rem,2.9vw,2.6rem)]">{service.name}</h2>
                <p className="type-lead mt-5 max-w-[62ch] text-ink-muted">{service.summary}</p>
                <ul className="mt-7 grid gap-1.5 sm:grid-cols-2">
                  {service.highlights.map((item) => (
                    <li key={item} className="rounded-md bg-surface px-5 py-4 font-medium">
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/services/${service.slug}`}
                  aria-label={`See details: ${service.name}`}
                  className="btn btn-primary mt-7"
                >
                  See details
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>

      <ContactCTA title="Not sure which of these you need?" description="Describe the problem in your own words. We will suggest where to start." />
    </>
  );
}

/** Sends visitors with a link to the former /solutions page to the matching service. */
export function OldSolutionsRedirect() {
  const { hash } = useLocation();
  const slug = OLD_SOLUTION_ANCHORS[hash.slice(1)];
  return <Navigate to={slug ? `/services/${slug}` : '/services'} replace />;
}
