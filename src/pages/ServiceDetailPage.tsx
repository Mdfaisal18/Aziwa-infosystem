import { Link, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { BusinessSystems } from '../components/BusinessSystems';
import { ContactCTA } from '../components/ContactCTA';
import { FaqList } from '../components/FaqList';
import { faqData, JsonLd } from '../components/JsonLd';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { Photo } from '../components/Photo';
import { SectionPhoto } from '../components/SectionPhoto';
import { ServiceObject } from '../components/ServiceObject';
import { Reveal } from '../components/Reveal';
import { INDUSTRY_LINKS } from '../data/industries';
import type { PhotoKey } from '../data/photos';
import { PROJECTS } from '../data/projects';
import { SERVICE_DETAILS } from '../data/serviceDetails';
import type { TextItem } from '../data/serviceDetails/types';
import { SERVICE_VISUALS } from '../data/serviceVisuals';
import { serviceBySlug } from '../data/services';
import { anchor } from '../utils/anchor';
import { COMPANY, enquiryLink } from '../data/siteData';

const cardClass =
  'card-lift zoom-parent group flex h-full items-center justify-between gap-4 rounded-lg bg-white py-4 pl-6 pr-4';

function CheckList({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** A heading with short titled paragraphs, divided by rules. */
function TextList({ title, items, photo }: { title: string; items: TextItem[]; photo: PhotoKey }) {
  return (
    <div>
      <Photo name={photo} className="mb-9 !aspect-[16/9]" />
      <h2 className="type-title !text-[clamp(1.6rem,2.4vw,2.2rem)]">{title}</h2>
      <ul className="mt-8">
        {items.map((item) => (
          <li key={item.title} className="border-t border-line py-5 last:border-b">
            <h3 className="type-heading">{item.title}</h3>
            <p className="mt-2 max-w-[60ch] text-ink-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = serviceBySlug(slug);
  const detail = service && SERVICE_DETAILS[service.slug];

  const visuals = service && SERVICE_VISUALS[service.slug];

  if (!service || !detail || !visuals) {
    return (
      <>
        <PageMeta title="Service not found" description="This service page does not exist." path={`/services/${slug || ''}`} noindex />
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
  const crumbs = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: service.label, to: `/services/${service.slug}` },
  ];
  const isSoftware = service.slug === 'software-development';

  return (
    <>
      <PageMeta title={detail.metaTitle} description={detail.metaDescription} path={`/services/${service.slug}`} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: service.name,
              description: detail.metaDescription,
              url: `${COMPANY.domain}/services/${service.slug}`,
              provider: { '@type': 'Organization', name: COMPANY.legalName, url: COMPANY.domain },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: crumbs.map((crumb, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: crumb.label,
                item: `${COMPANY.domain}${crumb.to}`,
              })),
            },
            faqData(detail.faqs),
          ],
        }}
      />
      <PageHero title={service.headline} lead={service.overview} visual={
          <div className="hero-framed">
            <Photo name={service.heroPhoto} eager />
          </div>
        } crumbs={crumbs}>
        <Link to={enquiry} className="btn btn-primary">
          Get a consultation
        </Link>
        {detail.experience && (
          <a href="#project-experience" className="btn btn-outline">
            See project experience
          </a>
        )}
      </PageHero>

      {/* Overview */}
      <section className="bg-white">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-7">
            <h2 className="type-title">{detail.introTitle}</h2>
            <div className="mt-6 max-w-[64ch] space-y-4 text-[1.0625rem] leading-relaxed text-ink-muted">
              {detail.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="planes-soft self-start rounded-xl p-7 lg:col-span-5 lg:p-9">
            <h2 className="type-heading">{service.name} at a glance</h2>
            <CheckList items={service.highlights} className="mt-5" />
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="ground">
        <div className="wrap py-20 lg:py-28">
          <div className="max-w-[760px]">
            <h2 className="type-title">{detail.challengesTitle}</h2>
            <p className="type-lead mt-5 text-ink-muted">{detail.challengesLead}</p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {detail.challenges.map((item, i) => {
              const Icon = visuals.challengeIcons[i];
              return (
                <li key={item.title} className="card-lift rounded-lg bg-white p-6 lg:p-7">
                  <span className="icon-chip">
                    <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <h3 className="type-heading mt-5">{item.title}</h3>
                  <p className="mt-2.5 text-ink-muted">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-white">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-14 lg:py-28">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 className="type-title">{detail.capabilitiesTitle}</h2>
              <p className="type-lead mt-5 text-ink-muted">
                Choose one of these services or combine several. We agree the scope with you before work begins.
              </p>
              <Link to={enquiry} className="btn btn-primary mt-8">
                Discuss your requirements
              </Link>
              <Photo name={visuals.side} sizes="(min-width: 1024px) 400px, 92vw" className="mt-10 lg:!aspect-[16/11]" />
            </div>
          </div>
          <ul className="lg:col-span-8">
            {detail.capabilities.map((item) => (
              <li key={item.title} id={anchor(item.title)} className="capability grid gap-x-10 gap-y-4 border-t border-line py-7 last:border-b md:grid-cols-[1.35fr_1fr]">
                <div>
                  <h3 className="type-heading">{item.title}</h3>
                  <p className="mt-2.5 text-ink-muted">{item.text}</p>
                </div>
                <CheckList items={item.points} className="md:pt-1" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {isSoftware && <BusinessSystems />}

      {/* Approach */}
      <section className={`ground ${isSoftware ? 'border-t border-line' : ''}`}>
        <div className="wrap py-20 lg:py-28">
          <div className="max-w-[760px]">
            <h2 className="type-title">{detail.approachTitle}</h2>
            <p className="type-lead mt-5 text-ink-muted">{detail.approachLead}</p>
          </div>
          <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {detail.approach.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={(i % 3) * 110} className="border-t-2 border-line pt-6">
                  <h3 className="type-heading flex items-baseline gap-3">
                    <span className="tabular-nums text-primary">{i + 1}</span>
                    {step.title}
                  </h3>
                  <p className="mt-3 text-ink-muted">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Technologies */}
      <section className="notch on-dark relative isolate bg-coal text-white">
        <SectionPhoto name={visuals.band} />
        <div className="wrap py-20 lg:py-28">
          <div className="max-w-[760px]">
            <h2 className="type-title">Technologies and platforms</h2>
            <p className="type-lead mt-5 text-white/85">{detail.technologyLead}</p>
          </div>
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {detail.technologies.map((group) => (
              <li key={group.area}>
                <h3 className="type-heading border-b border-white/25 pb-4">{group.area}</h3>
                <ul className="mt-4 space-y-2.5 text-white/85">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Benefits and use cases */}
      <section className="bg-white">
        <div className="wrap grid gap-14 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
          <TextList photo={visuals.work[0]} title={detail.benefitsTitle} items={detail.benefits} />
          <TextList photo={visuals.work[1]} title={detail.useCasesTitle} items={detail.useCases} />
        </div>
      </section>

      {/* Why us */}
      <section className="ground">
        <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="framed lg:order-2 lg:col-span-5">
            <Photo name={service.photo} className="lg:!aspect-[4/5]" />
          </div>
          <div className="lg:col-span-7">
            <h2 className="type-title">{detail.whyTitle}</h2>
            <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {detail.why.map((item) => (
                <li key={item.title}>
                  <h3 className="type-heading">{item.title}</h3>
                  <p className="mt-2.5 text-ink-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {detail.experience && (
        <section id="project-experience" className="border-b border-line bg-white">
          <div className="wrap grid items-center gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
            <div className="lg:col-span-5">
              <h2 className="type-title">Related project experience</h2>
              <p className="mt-5 max-w-[60ch] text-[1.0625rem] leading-relaxed text-ink-muted">{detail.experience}</p>
              <Link to="/#experience" className="text-link mt-6">
                See the services delivered
              </Link>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {PROJECTS.filter((project) => detail.experience!.includes(project.name)).map((project) => (
                <li key={project.file}>
                  <img
                    src={`/images/projects/${project.file}-desktop-800.webp`}
                    width={800}
                    height={500}
                    alt={`${project.name} website on a computer`}
                    loading="lazy"
                    decoding="async"
                    className="project-thumb"
                  />
                  <h3 className="type-heading mt-4" translate="no">{project.name}</h3>
                  <p className="mt-1 text-ink-muted">{project.field}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Questions */}
      <section className="bg-white">
        <div className="wrap grid gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-4">
            <h2 className="type-title">Frequently asked questions</h2>
            <p className="type-lead mt-5 text-ink-muted">
              Is yours missing?{' '}
              <Link to={enquiry} className="text-primary underline underline-offset-4">
                Ask us directly
              </Link>
              .
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={detail.faqs} />
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="wrap py-16 lg:py-20">
          <h2 className="type-heading">Often combined with</h2>
          <ul className="mt-6 grid gap-4 lg:grid-cols-3">
            {service.related.map((relatedSlug) => (
              <li key={relatedSlug}>
                <Link to={`/services/${relatedSlug}`} className={cardClass}>
                  <span className="text-xl font-semibold leading-tight tracking-[-0.015em] transition-colors group-hover:text-primary">
                    {serviceBySlug(relatedSlug)!.name}
                  </span>
                  <ServiceObject name={SERVICE_VISUALS[relatedSlug].object} sizes="104px" className="w-[104px] shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="type-heading mt-12">Applied in your industry</h2>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-1">
            {INDUSTRY_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCTA title="A good first step" description={service.firstStep} primaryLabel="Get a consultation" primaryTo={enquiry} />
    </>
  );
}
