import { Link, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { BusinessSystems } from '../components/BusinessSystems';
import { ContactCTA } from '../components/ContactCTA';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { Photo } from '../components/Photo';
import { serviceBySlug } from '../data/services';
import { enquiryLink, PRODUCTS } from '../data/siteData';

const cardClass =
  'flex h-full min-h-32 flex-col justify-between gap-6 rounded-lg bg-white p-6 transition-colors hover:bg-primary hover:text-white';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = serviceBySlug(slug);

  if (!service) {
    return (
      <>
        <PageMeta title="Service not found" description="This service page does not exist." path={`/services/${slug || ''}`} />
        <section className="wrap py-28">
          <h1 className="type-title">We could not find that service</h1>
          <p className="type-lead mt-4 text-ink-muted">The link may be out of date.</p>
          <Link to="/services" className="btn btn-primary mt-8">
            View all services
          </Link>
        </section>
      </>
    );
  }

  const enquiry = enquiryLink(service.name);
  const next = [
    ...PRODUCTS.filter((product) => service.products.includes(product.slug)).map((product) => ({
      kind: 'Our product',
      name: product.name,
      to: `/products/${product.slug}`,
    })),
    ...service.related.map((relatedSlug) => ({
      kind: 'Service',
      name: serviceBySlug(relatedSlug)!.name,
      to: `/services/${relatedSlug}`,
    })),
  ].slice(0, 3);

  return (
    <>
      <PageMeta title={service.name} description={service.summary} path={`/services/${service.slug}`} />
      <PageHero title={service.headline} lead={service.overview} visual={<Photo name={service.heroPhoto} eager />} back={{ label: 'All services', to: '/services' }}>
        <Link to={enquiry} className="btn btn-primary">
          Discuss your project
        </Link>
      </PageHero>

      <section className="bg-white">
        <div className="wrap grid gap-14 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-7">
            <h2 className="type-title">{service.name}</h2>
            <dl className="mt-10">
              {service.deliverables.map((item) => (
                <div key={item.title} className="border-t border-line py-6 last:border-b">
                  <dt className="type-heading">{item.title}</dt>
                  <dd className="mt-2 max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink-muted">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="space-y-6 lg:col-span-5">
            {[
              { title: 'How it helps your business', items: service.outcomes },
              { title: 'Where it fits', items: service.useCases },
            ].map((block) => (
              <div key={block.title} className="rounded-xl bg-surface p-7 lg:p-9">
                <h2 className="type-heading">{block.title}</h2>
                <ul className="mt-5 space-y-3">
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {service.slug === 'enterprise-software' && <BusinessSystems />}

      <section className={service.slug === 'enterprise-software' ? 'border-t border-line bg-surface' : 'bg-surface'}>
        <div className="wrap py-16 lg:py-20">
          <h2 className="type-heading">Often combined with</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {next.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={cardClass}>
                  <span className="text-[15px]">{item.kind}</span>
                  <span className="text-xl font-semibold leading-tight tracking-[-0.015em]">{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCTA title="A good first step" description={service.firstStep} primaryTo={enquiry} />
    </>
  );
}
