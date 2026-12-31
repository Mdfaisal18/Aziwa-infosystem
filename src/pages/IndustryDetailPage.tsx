import { Link, useParams } from 'react-router-dom';
import { Bot, Check, Cloud, Workflow } from 'lucide-react';
import { ContactCTA } from '../components/ContactCTA';
import { FaqList } from '../components/FaqList';
import { faqData, JsonLd } from '../components/JsonLd';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { SectionPhoto } from '../components/SectionPhoto';
import { ServiceObject } from '../components/ServiceObject';
import { INDUSTRIES, INDUSTRY_ICONS, industryPath } from '../data/industries';
import { INDUSTRY_DETAILS, type IndustryDetail } from '../data/industryDetails';
import { PROJECTS } from '../data/projects';
import { COMPANY, enquiryLink } from '../data/siteData';
import { anchor } from '../utils/anchor';

const OUTLOOK = [
  { key: 'ai', title: 'Artificial intelligence', icon: Bot },
  { key: 'cloud', title: 'Cloud', icon: Cloud },
  { key: 'automation', title: 'Automation', icon: Workflow },
] as const;

function CheckList({ items, className = '', tone = 'text-primary' }: { items: string[]; className?: string; tone?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check aria-hidden="true" className={`mt-1 h-4 w-4 shrink-0 ${tone}`} strokeWidth={2.4} />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Two photos and a sample status list on the slanted planes. The list is decoration, so it is hidden from screen readers. */
function HeroVisual({ photos, sample }: Pick<IndustryDetail, 'photos' | 'sample'>) {
  return (
    <div className="hero-framed industry-stage">
      <Photo name={photos.hero} eager />
      <div className="industry-inset">
        <Photo name={photos.inset} sizes="(min-width: 1024px) 18vw, 36vw" delay={200} />
      </div>
      <div aria-hidden="true" className="industry-sample rise" style={{ animationDelay: '420ms' }}>
        <p className="font-semibold">{sample.title}</p>
        <ul className="mt-2.5 space-y-2.5">
          {sample.rows.map(({ icon: Icon, label, state }) => (
            <li key={label} className="flex items-center gap-3">
              <span className="industry-sample-icon">
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block font-medium">{label}</span>
                <span className="block text-ink-muted">{state}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function IndustryDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const industry = INDUSTRIES.find((entry) => entry.id === slug);
  const detail = industry && INDUSTRY_DETAILS[industry.id];

  if (!industry || !detail) {
    return (
      <>
        <PageMeta title="Industry not found" description="This industry page does not exist." path={industryPath(slug)} noindex />
        <section className="wrap py-28">
          <h1 className="type-title">We could not find that industry</h1>
          <p className="type-lead mt-4 text-ink-muted">The link may be out of date.</p>
          <Link to="/industries" className="btn btn-primary mt-8">
            View all industries
          </Link>
        </section>
      </>
    );
  }

  const path = industryPath(industry.id);
  const enquiry = enquiryLink(`IT services for ${industry.title}`);
  const crumbs = [
    { label: 'Home', to: '/' },
    { label: 'Industries', to: '/industries' },
    { label: industry.title, to: path },
  ];
  const { experience } = detail;

  return (
    <>
      <PageMeta title={detail.metaTitle} description={detail.metaDescription} path={path} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: `IT services for ${industry.title}`,
              description: detail.metaDescription,
              url: `${COMPANY.domain}${path}`,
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
      <PageHero title={detail.headline} lead={detail.lead} crumbs={crumbs} visual={<HeroVisual photos={detail.photos} sample={detail.sample} />}>
        <Link to={enquiry} className="btn btn-primary">
          Get a consultation
        </Link>
        <a href="#solutions" className="btn btn-outline">
          See the solutions
        </a>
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
            <h2 className="type-heading">What we cover</h2>
            <CheckList items={detail.glance} className="mt-5" />
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="ground">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-14 lg:py-28">
          <div className="lg:col-span-4">
            <h2 className="type-title">{detail.challengesTitle}</h2>
            <p className="type-lead mt-5 text-ink-muted">{detail.challengesLead}</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {detail.challenges.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card-lift rounded-lg bg-white p-6 lg:p-7">
                <span className="icon-chip">
                  <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <h3 className="type-heading mt-5">{title}</h3>
                <p className="mt-2.5 text-ink-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we help: one case from start to finish */}
      <section className="bg-white">
        <div className="wrap py-20 lg:py-28">
          <div className="max-w-[760px]">
            <h2 className="type-title">{detail.journeyTitle}</h2>
            <p className="type-lead mt-5 text-ink-muted">{detail.journeyLead}</p>
          </div>
          <Reveal className="mt-14">
            <ol className="journey">
              {detail.journey.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <span className="icon-chip icon-chip-solid">
                    <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="type-heading">{title}</h3>
                    <p className="mt-2 text-ink-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="ground">
        <div className="wrap py-20 lg:py-28">
          <h2 className="type-title max-w-[760px]">{detail.servicesTitle}</h2>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {detail.services.map((service) => (
              <li key={service.slug} className="card-lift zoom-parent flex flex-col rounded-lg bg-white p-6 lg:p-7">
                <ServiceObject name={service.object} sizes="112px" className="-ml-2 w-[112px]" />
                <h3 className="type-heading mt-4">{service.title}</h3>
                <p className="mb-4 mt-2.5 text-ink-muted">{service.text}</p>
                <Link to={`/services/${service.slug}#${anchor(service.capability)}`} className="text-link mt-auto self-start">
                  {service.capability}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="bg-white">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-14 lg:py-28">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 className="type-title">{detail.solutionsTitle}</h2>
              <p className="type-lead mt-5 text-ink-muted">{detail.solutionsLead}</p>
              <Link to={enquiry} className="btn btn-primary mt-8">
                Discuss your requirements
              </Link>
              <Photo name={detail.photos.side} sizes="(min-width: 1024px) 400px, 92vw" className="mt-10 lg:!aspect-[16/11]" />
            </div>
          </div>
          <ul className="lg:col-span-8">
            {detail.solutions.map((item) => (
              <li key={item.title} className="grid gap-x-10 gap-y-4 border-t border-line py-7 last:border-b md:grid-cols-[1.35fr_1fr]">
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

      {/* AI, cloud and automation */}
      <section className="notch on-dark relative isolate bg-coal text-white">
        <SectionPhoto name={detail.photos.band} />
        <div className="wrap py-20 lg:py-28">
          <h2 className="type-title max-w-[760px]">{detail.outlookTitle}</h2>
          <ul className="mt-12 grid gap-x-10 gap-y-12 lg:grid-cols-3">
            {OUTLOOK.map(({ key, title, icon: Icon }) => (
              <li key={key}>
                <h3 className="type-heading flex items-center gap-3 border-b border-white/25 pb-4">
                  <Icon aria-hidden="true" className="h-6 w-6 shrink-0 text-primary-bright" strokeWidth={1.7} />
                  {title}
                </h3>
                <p className="mt-5 text-white/85">{detail.outlook[key].text}</p>
                <CheckList items={detail.outlook[key].points} className="mt-5" tone="text-primary-bright" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Security */}
      <section className="ground">
        <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-8">
            <h2 className="type-title">{detail.securityTitle}</h2>
            <p className="type-lead mt-5 max-w-[62ch] text-ink-muted">{detail.securityLead}</p>
            <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {detail.security.map((item) => (
                <li key={item.title}>
                  <h3 className="type-heading">{item.title}</h3>
                  <p className="mt-2.5 text-ink-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="zoom-parent max-lg:hidden lg:col-span-4">
            <ServiceObject name="security" sizes="400px" className="w-full" />
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="bg-white">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 className="type-title">{detail.useCasesTitle}</h2>
              <p className="mt-5 max-w-[56ch] text-ink-muted">These examples describe typical applications. They are not client references.</p>
              <div className="framed mb-4 mr-4 mt-10 lg:mr-6">
                <Photo name={detail.photos.work} />
              </div>
            </div>
          </div>
          <ul className="lg:col-span-7">
            {detail.useCases.map((item) => (
              <li key={item.title} className="border-t border-line py-7 last:border-b">
                <h3 className="type-heading">{item.title}</h3>
                <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold text-ink-subtle">Today</dt>
                    <dd className="mt-1 text-ink-muted">{item.before}</dd>
                  </div>
                  <div className="border-l-2 border-primary pl-5">
                    <dt className="font-semibold text-primary">With the right system</dt>
                    <dd className="mt-1">{item.after}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Approach */}
      <section className="ground">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-5">
            <h2 className="type-title">{detail.approachTitle}</h2>
            <p className="type-lead mt-5 text-ink-muted">{detail.approachLead}</p>
          </div>
          <ol className="space-y-8 lg:col-span-7">
            {detail.approach.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_1fr] border-t-2 border-line pt-5">
                <span aria-hidden="true" className="type-heading tabular-nums text-primary">{i + 1}</span>
                <div>
                  <h3 className="type-heading">{step.title}</h3>
                  <p className="mt-2 max-w-[60ch] text-ink-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {experience && (
        <section id="project-experience" className="border-b border-line bg-white">
          <div className="wrap grid items-center gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
            <div className={experience.projects.length > 1 ? 'lg:col-span-5' : 'lg:col-span-6'}>
              <h2 className="type-title">{experience.title}</h2>
              <p className="mt-5 max-w-[60ch] text-[1.0625rem] leading-relaxed text-ink-muted">{experience.text}</p>
              <Link to="/#experience" className="text-link mt-6">
                See the services delivered
              </Link>
            </div>
            <ul className={`grid gap-6 ${experience.projects.length > 1 ? 'sm:grid-cols-2 lg:col-span-7' : 'lg:col-span-6'}`}>
              {experience.projects.map((name) => PROJECTS.find((project) => project.name === name)!).map((project) => (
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
          <h2 className="type-heading">Other industries we support</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.filter((entry) => entry.id !== industry.id).map((entry) => {
              const Icon = INDUSTRY_ICONS[entry.id];
              return (
                <li key={entry.id}>
                  <Link to={industryPath(entry.id)} className="flex items-center gap-3 py-2 font-semibold underline-offset-4 transition-colors hover:text-primary hover:underline">
                    <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.7} />
                    {entry.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <ContactCTA title={detail.cta.title} description={detail.cta.text} primaryLabel="Get a consultation" primaryTo={enquiry} />
    </>
  );
}
