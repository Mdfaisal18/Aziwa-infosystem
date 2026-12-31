import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, CircleCheckBig, Hourglass } from 'lucide-react';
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
import { serviceBySlug } from '../data/services';
import { COMPANY, enquiryLink } from '../data/siteData';
import { SOLUTION_DETAILS } from '../data/solutionDetails';
import { SOLUTION_ICONS, SOLUTIONS, solutionPath } from '../data/solutions';
import { anchor } from '../utils/anchor';

const MAP_COLUMNS = [
  { key: 'have', title: 'What you have today' },
  { key: 'add', title: 'What we add' },
  { key: 'get', title: 'What people get' },
] as const;

export function SolutionDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const solution = SOLUTIONS.find((entry) => entry.id === slug);
  const detail = solution && SOLUTION_DETAILS[solution.id];

  if (!solution || !detail) {
    return (
      <>
        <PageMeta title="Solution not found" description="This solution page does not exist." path={solutionPath(slug)} noindex />
        <section className="wrap py-28">
          <h1 className="type-title">We could not find that solution</h1>
          <p className="type-lead mt-4 text-ink-muted">The link may be out of date.</p>
          <Link to="/solutions" className="btn btn-primary mt-8">
            View all solutions
          </Link>
        </section>
      </>
    );
  }

  const path = solutionPath(solution.id);
  const enquiry = enquiryLink(solution.title);
  const mainService = serviceBySlug(detail.mainService)!;
  const crumbs = [
    { label: 'Home', to: '/' },
    { label: 'Solutions', to: '/solutions' },
    { label: solution.title, to: path },
  ];

  return (
    <>
      <PageMeta title={detail.metaTitle} description={detail.metaDescription} path={path} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: solution.title,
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
      <PageHero
        title={detail.headline}
        lead={detail.lead}
        crumbs={crumbs}
        visual={
          <div className="hero-framed solution-stage">
            <Photo name={detail.photos.hero} eager />
            <dl className="solution-change rise" style={{ animationDelay: '320ms' }}>
              <div>
                <dt>
                  <Hourglass aria-hidden="true" className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
                  Today
                </dt>
                <dd>{detail.change.before}</dd>
              </div>
              <div className="solution-change-after">
                <dt>
                  <CircleCheckBig aria-hidden="true" className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
                  Afterwards
                </dt>
                <dd>{detail.change.after}</dd>
              </div>
            </dl>
          </div>
        }
      >
        <Link to={enquiry} className="btn btn-primary">
          Get a consultation
        </Link>
        <a href="#how-it-works" className="btn btn-outline">
          See how it works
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
            <h2 className="type-heading">Does this sound familiar?</h2>
            <ul className="mt-5 space-y-3">
              {detail.fits.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="ground">
        <div className="wrap grid gap-12 pb-24 pt-20 lg:grid-cols-12 lg:items-center lg:gap-20 lg:pb-36 lg:pt-28">
          <div className="lg:col-span-5">
            <h2 className="type-title">{detail.challengesTitle}</h2>
            <div className="framed mb-4 mr-4 mt-10 lg:mr-0">
              <Photo name={detail.photos.side} />
            </div>
          </div>
          <ul className="space-y-9 lg:col-span-7">
            {detail.challenges.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-5">
                <span className="icon-chip">
                  <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="type-heading">{title}</h3>
                  <p className="mt-2 max-w-[58ch] text-ink-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The parts of the solution */}
      <section id="how-it-works" className="notch on-dark relative isolate bg-coal text-white">
        <SectionPhoto name={detail.photos.band} />
        <div className="wrap py-20 lg:py-28">
          <div className="max-w-[760px]">
            <h2 className="type-title">{detail.mapTitle}</h2>
            <p className="type-lead mt-5 text-white/85">{detail.mapLead}</p>
          </div>
          <Reveal className="mt-12 lg:mt-14">
            <ol className="solution-map">
              {MAP_COLUMNS.map(({ key, title }) => (
                <li key={key} className={key === 'add' ? 'solution-map-core' : undefined}>
                  <h3 className="type-heading">{title}</h3>
                  <ul className="mt-5 space-y-4">
                    {detail.map[key].map(({ icon: Icon, label }) => (
                      <li key={label} className="flex items-center gap-3.5">
                        <span className="solution-map-icon">
                          <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.7} />
                        </span>
                        <span className="min-w-0 leading-snug">{label}</span>
                      </li>
                    ))}
                  </ul>
                  {key !== 'get' && (
                    <span aria-hidden="true" className="solution-map-arrow">
                      <ArrowRight className="h-5 w-5" strokeWidth={2} />
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-white">
        <div className="wrap py-20 lg:py-28">
          <div className="grid gap-x-16 gap-y-5 lg:grid-cols-12">
            <h2 className="type-title lg:col-span-6">{detail.capabilitiesTitle}</h2>
            <p className="type-lead text-ink-muted lg:col-span-6 lg:self-end">{detail.capabilitiesLead}</p>
          </div>
          <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {detail.capabilities.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t border-line pt-6">
                <Icon aria-hidden="true" className="h-8 w-8 text-primary" strokeWidth={1.5} />
                <h3 className="type-heading mt-4">{title}</h3>
                <p className="mt-2.5 text-ink-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features and benefits */}
      <section className="ground">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-14 lg:py-28">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 className="type-title">{detail.featuresTitle}</h2>
              <p className="type-lead mt-5 text-ink-muted">Each function comes with a reason: what you gain from it in daily work.</p>
              <Link to={enquiry} className="btn btn-primary mt-8">
                Discuss your requirements
              </Link>
            </div>
          </div>
          <ul className="overflow-hidden rounded-xl bg-white lg:col-span-8">
            {detail.features.map((feature) => (
              <li key={feature.title} className="grid border-b border-line last:border-b-0 md:grid-cols-2">
                <div className="p-6 lg:p-7">
                  <h3 className="type-heading">{feature.title}</h3>
                  <p className="mt-2 text-ink-muted">{feature.text}</p>
                </div>
                <p className="flex gap-3 bg-primary-soft/60 p-6 lg:p-7">
                  <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} />
                  {feature.benefit}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Use cases */}
      <section className="bg-white">
        <div className="wrap py-20 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="type-title">{detail.useCasesTitle}</h2>
              <p className="type-lead mt-5 text-ink-muted">These examples describe typical applications. They are not client references.</p>
            </div>
            <Photo name={detail.photos.work} sizes="(min-width: 1024px) 55vw, 92vw" className="!aspect-[16/8] lg:col-span-7" />
          </div>
          <ul className="mt-14 grid gap-x-10 gap-y-12 lg:grid-cols-3">
            {detail.useCases.map((item) => {
              const industry = INDUSTRIES.find((entry) => entry.id === item.industry)!;
              const Icon = INDUSTRY_ICONS[industry.id];
              return (
                <li key={item.title} className="flex flex-col border-t-2 border-primary pt-6">
                  <h3 className="type-heading">{item.title}</h3>
                  <p className="mb-5 mt-2.5 text-ink-muted">{item.text}</p>
                  <p className="mt-auto flex items-center gap-2.5">
                    <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.7} />
                    <Link to={industryPath(industry.id)} className="text-link">
                      {industry.title}
                    </Link>
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Approach */}
      <section className="ground">
        <div className="wrap py-20 lg:py-28">
          <div className="max-w-[760px]">
            <h2 className="type-title">{detail.approachTitle}</h2>
            <p className="type-lead mt-5 text-ink-muted">{detail.approachLead}</p>
          </div>
          <ol className="mt-12">
            {detail.approach.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-y-4 border-t-2 border-line py-7 lg:grid-cols-[4rem_minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-x-10">
                <span aria-hidden="true" className="type-heading tabular-nums text-primary">
                  {i + 1}
                </span>
                <div>
                  <h3 className="type-heading">{step.title}</h3>
                  <p className="mt-2 max-w-[60ch] text-ink-muted">{step.text}</p>
                </div>
                <p className="col-start-2 lg:col-start-3">
                  <span className="block text-ink-subtle">You receive</span>
                  <span className="mt-1 block font-semibold">{step.result}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white">
        <div className="wrap py-20 lg:py-28">
          <div className="grid gap-x-16 gap-y-5 lg:grid-cols-12">
            <h2 className="type-title lg:col-span-6">{detail.servicesTitle}</h2>
            <p className="type-lead text-ink-muted lg:col-span-6 lg:self-end">
              The largest part of the work falls under{' '}
              <Link to={`/services/${mainService.slug}`} className="text-primary underline underline-offset-4">
                {mainService.name}
              </Link>
              . These capabilities are the ones involved most often.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {detail.services.map((service) => (
              <li key={service.slug} className="zoom-parent planes-soft flex flex-col rounded-lg p-6">
                <ServiceObject name={service.object} sizes="112px" className="-ml-2 w-[112px]" />
                <h3 className="type-heading mt-4">{serviceBySlug(service.slug)!.name}</h3>
                <p className="mb-4 mt-2.5 text-ink-muted">{service.text}</p>
                <Link to={`/services/${service.slug}#${anchor(service.capability)}`} className="text-link mt-auto self-start">
                  {service.capability}
                </Link>
              </li>
            ))}
          </ul>
          {detail.experience && (
            <div className="mt-12 border-l-2 border-primary pl-6">
              <h3 className="type-heading">From our project experience</h3>
              <p className="mt-2 max-w-[70ch] text-ink-muted">{detail.experience}</p>
              <Link to="/#experience" className="text-link mt-3">
                See the services delivered
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Questions */}
      <section className="ground">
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

      <section className="bg-white">
        <div className="wrap py-16 lg:py-20">
          <h2 className="type-heading">Other solutions</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS.filter((entry) => entry.id !== solution.id).map((entry) => {
              const Icon = SOLUTION_ICONS[entry.id];
              return (
                <li key={entry.id}>
                  <Link to={solutionPath(entry.id)} className="flex items-center gap-3 py-2 font-semibold underline-offset-4 transition-colors hover:text-primary hover:underline">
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
