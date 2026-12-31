import { Compass, Eye, FileCheck2, Handshake, KeyRound, MonitorPlay, PackageCheck, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { ContactCTA } from '../components/ContactCTA';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { SectionPhoto } from '../components/SectionPhoto';
import { ServiceObject } from '../components/ServiceObject';
import { Reveal } from '../components/Reveal';
import { SERVICE_VISUALS } from '../data/serviceVisuals';
import { SERVICES } from '../data/services';
import { COMPANY, CORE_VALUES, ENGAGEMENTS, EXPECTATIONS } from '../data/siteData';

const VALUE_ICONS = [Eye, Compass, ShieldCheck, Handshake];
const EXPECTATION_ICONS = [FileCheck2, MonitorPlay, KeyRound, PackageCheck];

const FACTS = [
  ['Legal name', COMPANY.legalName],
  ['Incorporated', COMPANY.incorporationDate],
  ['Registered with', COMPANY.registrationAuthority],
  ['Location', 'T. Nagar, Chennai, India'],
];

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Our IT Services Company"
        description="AZIWA INFOSYSTEMS is an IT services and technology consulting company in Chennai, India, incorporated in 2011. Read about our mission, values and ways of working."
        path="/about"
      />
      <PageHero
        title="We make complex operations easy to read"
        lead="Aziwa Infosystems provides end-to-end IT services that help businesses build, modernise, secure and automate their digital operations, so people work with information they can act on."
        visual={
          <div className="framed">
            <Photo name="teamAtOffice" eager />
          </div>
        }
      />

      <section className="bg-white">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-7">
            <h2 className="type-title max-w-[20ch]">Practical engineering before short-term trends</h2>
            <p className="type-lead mt-6 max-w-[58ch] text-ink-muted">
              New technology is useful when it simplifies daily work, improves the quality of your
              data and stays maintainable years after rollout. We apply that test to an AI model or a
              cloud migration just as we do to a new application.
            </p>
            <div className="mt-6 max-w-[64ch] space-y-4 text-[1.0625rem] leading-relaxed text-ink-muted">
              <p>
                Aziwa Infosystems was incorporated in Chennai in 2011. Today our IT services cover six areas: AI and
                machine learning, cloud computing, cybersecurity, software development, automation, and IT consulting
                with digital transformation.
              </p>
              <p>
                Our tagline, “Delivering Actionable Information”, describes the purpose behind all of them. A system
                is only worth its cost if it helps people see what is happening, decide what to do and complete the
                next step with less effort.
              </p>
              <p>
                We work with business owners, department heads and IT managers. Some need one application or a second
                opinion, others want a long-term partner for their systems. In both cases we agree in writing what will
                be delivered and who is responsible for what.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/#experience" className="btn btn-primary">
                See our project experience
              </Link>
              {/* Hidden with the Team page: <Link to="/team" className="btn btn-outline">Meet the team</Link> */}
            </div>
          </div>
          <div className="lg:col-span-5">
            <dl>
            {FACTS.map(([term, value]) => (
              <div key={term} className="border-t border-line py-4 last:border-b">
                <dt className="text-[15px] text-ink-subtle">{term}</dt>
                <dd className="mt-1 text-lg font-semibold">{value}</dd>
              </div>
            ))}
            </dl>
            <Photo name="reportLaptop" className="mt-10 !aspect-[16/10]" />
          </div>
        </div>
      </section>

      <section className="ground">
        <div className="wrap py-20 lg:py-28">
          <div className="max-w-[760px]">
            <h2 className="type-title">What we do</h2>
            <p className="type-lead mt-5 text-ink-muted">
              Six service areas that can be used separately or combined into one project.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <li key={service.slug} className="card-lift zoom-parent flex flex-col items-start rounded-lg bg-white p-6 lg:p-7">
                <ServiceObject name={SERVICE_VISUALS[service.slug].object} sizes="132px" className="mb-5 w-[132px]" />
                <h3 className="type-heading">{service.name}</h3>
                <p className="mb-4 mt-2.5 text-ink-muted">{service.summary}</p>
                <Link to={`/services/${service.slug}`} aria-label={`Read more: ${service.name}`} className="text-link mt-auto">
                  Read more
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="notch on-dark relative isolate bg-coal text-white">
        <SectionPhoto name="officeAtrium" />
        <div className="wrap py-20 lg:py-28">
          <h2 className="type-title">What guides our work</h2>
          <ul className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {CORE_VALUES.map((value, i) => {
              const Icon = VALUE_ICONS[i];
              return (
              <li key={value.title}>
                <Reveal className="flex gap-5">
                  <span className="icon-chip icon-chip-solid">
                    <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <div>
                  <h3 className="type-heading">{value.title}</h3>
                  <p className="mt-3 max-w-[52ch] text-white/80">{value.description}</p>
                  </div>
                </Reveal>
              </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap py-20 lg:py-28">
          <div className="max-w-[760px]">
            <h2 className="type-title">What you can expect during a project</h2>
            <p className="type-lead mt-5 text-ink-muted">
              Good technical work can still disappoint if communication is poor. These commitments apply to small and
              large projects.
            </p>
          </div>
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {EXPECTATIONS.map((item, i) => {
              const Icon = EXPECTATION_ICONS[i];
              return (
                <li key={item.title} className="border-t-2 border-line pt-6">
                  <span className="icon-chip">
                    <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <h3 className="type-heading mt-5">{item.title}</h3>
                  <p className="mt-3 text-ink-muted">{item.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-surface">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="space-y-8 lg:col-span-5">
            <h2 className="type-title">Ways to work with us</h2>
            <div className="framed">
              <Photo name="aboutDesks" />
            </div>
          </div>
          <ul className="lg:col-span-7">
            {ENGAGEMENTS.map((item) => (
              <li key={item.title} className="border-t border-ink/15 py-6 last:border-b">
                <h3 className="type-heading">{item.title}</h3>
                <p className="mt-2 max-w-[62ch] text-ink-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
