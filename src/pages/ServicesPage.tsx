import { Link, Navigate, useLocation } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { ContactCTA } from '../components/ContactCTA';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { SERVICE_DETAILS } from '../data/serviceDetails';
import { REDIRECTS, SERVICES } from '../data/services';

export function ServicesPage() {
  return (
    <>
      <PageMeta
        title="IT Services & Technology Solutions"
        description="End-to-end IT services: AI and machine learning, cloud computing, cybersecurity, software development, automation, IT consulting and digital transformation."
        path="/services"
      />
      <PageHero
        title="IT services that work as one"
        lead="We help businesses build, modernise, secure and automate their digital operations. Bring us a single bottleneck or a complete programme."
        visual={
          <div className="hero-framed">
            <Photo name="datacenterEngineer" eager />
          </div>
        }
      />

      <section className="bg-white">
        <div className="wrap grid gap-x-16 gap-y-6 pt-16 lg:grid-cols-12 lg:pt-28">
          <h2 className="type-title lg:col-span-5">One company for the full life of a system</h2>
          <div className="space-y-4 text-[1.0625rem] leading-relaxed text-ink-muted lg:col-span-7">
            <p>
              Business systems rarely belong to one discipline. A new customer portal needs software development, a
              place to run, secure sign-in and often a link to accounting. Our six service areas are organised so that
              these parts can be planned together or ordered separately.
            </p>
            <p>
              Below you will find what each service is for, what it includes and two practical examples. The detail
              pages describe the methods, technologies and typical questions in more depth.
            </p>
          </div>
        </div>
      </section>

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
              <article key={service.slug} id={service.slug} className="zoom-parent">
                <Photo name={service.photo} sizes="(min-width: 1024px) 60vw, 92vw" className="mb-8 !aspect-[16/8]" />
                <h2 className="type-title no-mark !text-[clamp(1.75rem,2.9vw,2.6rem)]">{service.name}</h2>
                <p className="type-lead mt-5 max-w-[62ch] text-ink-muted">{service.summary}</p>
                <p className="mt-4 max-w-[64ch] text-[1.0625rem] leading-relaxed text-ink-muted">{service.context}</p>
                <h3 className="mt-8 text-lg font-semibold">What this service includes</h3>
                <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                  {service.highlights.map((item) => (
                    <li key={item} className="rounded-md bg-surface px-5 py-4 font-medium">
                      {item}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-8 text-lg font-semibold">Practical examples</h3>
                <ul className="mt-4">
                  {SERVICE_DETAILS[service.slug].useCases.slice(0, 2).map((item) => (
                    <li key={item.title} className="border-t border-line py-4 last:border-b">
                      <strong className="font-semibold">{item.title}</strong>
                      <p className="mt-1 max-w-[64ch] text-ink-muted">{item.text}</p>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/services/${service.slug}`}
                  aria-label={`Explore this service: ${service.name}`}
                  className="btn btn-primary mt-7"
                >
                  Explore this service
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

/** Sends visitors from a former product or service address to the page that covers it now. */
export function OldPageRedirect() {
  const { pathname } = useLocation();
  return <Navigate to={REDIRECTS[pathname.replace(/\/$/, '')] ?? '/services'} replace />;
}
