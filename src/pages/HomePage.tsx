import { Link } from 'react-router-dom';
import { ArrowUpRight, Boxes, BrainCircuit, Check, Cloud, Code2, Compass, Hourglass, Layers, LayoutDashboard, Lightbulb, LifeBuoy, MessagesSquare, ShieldCheck, Target, TrendingUp, Unplug, Users, Workflow } from 'lucide-react';
import { FaqList } from '../components/FaqList';
import { faqData, JsonLd } from '../components/JsonLd';
import { PageMeta } from '../components/PageMeta';
import { Photo } from '../components/Photo';
import { SectionPhoto } from '../components/SectionPhoto';
import { Reveal } from '../components/Reveal';
import { Automation } from '../components/home/Automation';
import { ClientProof } from '../components/home/ClientProof';
import { Experience } from '../components/home/Experience';
import { Hero } from '../components/home/Hero';
import { CHALLENGES, EXPERTISE, FAQS, PROCESS } from '../data/homeData';
import { SERVICES, serviceBySlug, type ServiceItem } from '../data/services';
import { COMPANY, enquiryLink, WHY_CHOOSE_ITEMS } from '../data/siteData';

const CAPABILITIES = [
  { label: 'AI', icon: BrainCircuit, to: '/services/artificial-intelligence' },
  { label: 'Cloud', icon: Cloud, to: '/services/cloud-computing' },
  { label: 'Security', icon: ShieldCheck, to: '/services/cybersecurity' },
  { label: 'Software', icon: Code2, to: '/services/software-development' },
  { label: 'Automation', icon: Workflow, to: '/services/business-process-automation' },
  { label: 'Consulting', icon: Compass, to: '/services/it-consulting-digital-transformation' },
];

const pick = (...slugs: string[]) => slugs.map((slug) => serviceBySlug(slug)).filter((s): s is ServiceItem => Boolean(s));
/** The first three get large cards, the others follow as a list. */
const LEAD_SERVICES = pick('artificial-intelligence', 'cloud-computing', 'cybersecurity');
const BUILD_SERVICES = pick('software-development', 'business-process-automation', 'it-consulting-digital-transformation');

const CHALLENGE_ICONS = [Unplug, Hourglass, Layers, ShieldCheck, Lightbulb, TrendingUp];
const WHY_ICONS = [Target, LayoutDashboard, LifeBuoy, MessagesSquare, Boxes, Users];

function CapabilityBar() {
  return (
    <nav aria-label="Main services" className="border-b border-line bg-white">
      <ul className="wrap grid grid-cols-2 gap-x-6 py-4 sm:grid-cols-3 lg:flex lg:justify-between lg:py-6">
        {CAPABILITIES.map(({ label, icon: Icon, to }) => (
          <li key={label}>
            <Link to={to} className="group flex items-center gap-2.5 py-2.5 font-medium transition-colors hover:text-primary">
              <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.7} />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Introduction() {
  return (
    <section className="bg-white">
      <div className="wrap grid items-center gap-14 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div className="relative pb-12 pr-10 sm:pr-20 lg:col-span-6 lg:pb-16 lg:pr-24">
          <Photo name="developersAtDesk" />
          <Photo name="codeLaptop" delay={250} sizes="240px" className="!absolute bottom-0 right-0 w-[42%] border-[6px] border-white" />
        </div>
        <Reveal className="lg:col-span-6">
          <h2 className="type-title">One IT partner, from the first idea to daily support</h2>
          <div className="mt-6 max-w-[60ch] space-y-4 text-[1.0625rem] leading-relaxed text-ink-muted">
            <p>
              {COMPANY.legalName} is an IT services and technology consulting company,
              incorporated in 2011 and based in Chennai, India. We help businesses build new applications,
              modernise older ones, secure their data and automate routine work.
            </p>
            <p>
              Our work starts with the process, not the technology. We learn how an order, a bill or a
              request moves through your company, then choose the tools that remove the
              re-typing, the waiting and the guesswork.
            </p>
            <p>
              Our services cover the full life of a system: advice and planning, design and development,
              cloud hosting, security, and maintenance once people rely on it every day. You can use one
              service on its own or have us look after the whole chain.
            </p>
            <p>
              We work with owners, department heads and IT teams, and we explain technical choices in terms
              of cost, risk and daily work. The result is simple to describe: records go in once, and clear
              information comes out.
            </p>
          </div>
          <dl className="mt-9 flex gap-x-12">
            {[
              ['2011', 'Year incorporated'],
              [String(SERVICES.length), 'Service areas'],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="text-ink-muted">{label}</dt>
                <dd className="text-[2rem] font-semibold tabular-nums tracking-[-0.02em] text-primary">{value}</dd>
              </div>
            ))}
          </dl>
          <Link to="/about" className="text-link mt-7">
            More about the company
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Challenges() {
  return (
    <section className="ground">
      <div className="wrap py-20 lg:py-28">
        <Reveal className="max-w-[760px]">
          <h2 className="type-title">Technology problems we help businesses solve</h2>
          <p className="type-lead mt-5 text-ink-muted">
            Few companies wake up needing “cloud” or “AI”. They need fewer delays, fewer errors and systems they
            can trust. These are the situations our services are made for.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {CHALLENGES.map((item, i) => {
            const Icon = CHALLENGE_ICONS[i];
            return (
              <li key={item.title} className="card-lift flex flex-col items-start rounded-lg bg-white p-6 lg:p-7">
                <span className="icon-chip">
                  <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <h3 className="type-heading mt-5">{item.title}</h3>
                <p className="mb-4 mt-2.5 text-ink-muted">{item.text}</p>
                <Link to={item.to} className="text-link mt-auto">
                  {item.link}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function LeadServices() {
  return (
    <section className="bg-white">
      <div className="wrap py-20 lg:py-28">
        <Reveal className="max-w-[760px]">
          <h2 className="type-title">AI, cloud and security, planned together</h2>
          <p className="type-lead mt-5 text-ink-muted">
            An AI tool needs good data, the data needs a dependable home, and both need protection. We
            treat them as one piece of work, so a decision in one area does not cause a problem in another.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-7 lg:mt-14">
          {LEAD_SERVICES.map((service, i) => (
            <li key={service.slug} className="zoom-parent group relative flex flex-col">
              <Photo name={service.photo} delay={i * 130} sizes="(min-width: 768px) 30vw, 92vw" />
              <Reveal delay={i * 130} className="flex flex-1 flex-col pt-6">
                <h3 className="type-heading">
                  <Link to={`/services/${service.slug}`} className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-primary">
                    {service.label}
                    <ArrowUpRight aria-hidden="true" className="ml-1.5 inline h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </h3>
                <p className="mt-3 text-ink-muted">{service.summary}</p>
                <p className="mb-5 mt-3 text-ink-muted">{service.context}</p>
                <ul className="mt-auto grid gap-2 border-t border-line pt-5">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="bg-surface">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-14 lg:py-28">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-32">
            <h2 className="type-title">Build, automate and modernise</h2>
            <p className="type-lead mt-5 text-ink-muted">
              Bring us an idea, an ageing application or a process that no longer scales. We design it,
              build it, connect it and look after it. Each service has its own page with capabilities, methods,
              examples and answers to common questions.
            </p>
            <Link to="/services" className="btn btn-primary mt-8">
              See all services
            </Link>
          </Reveal>
        </div>
        <ul className="space-y-5 lg:col-span-8">
          {BUILD_SERVICES.map((service) => (
            <li key={service.slug}>
              <Reveal className="zoom-parent group relative grid gap-6 rounded-xl border border-line bg-white p-4 transition-[box-shadow,border-color] duration-300 hover:border-primary/50 hover:shadow-[0_24px_48px_-32px_rgb(35_31_32/0.5)] sm:grid-cols-[minmax(0,240px)_1fr] sm:items-center sm:gap-8">
                <Photo name={service.photo} sizes="(min-width: 640px) 240px, 88vw" />
                <div className="px-2 pb-4 sm:px-0 sm:py-3 sm:pr-6">
                  <h3 className="type-heading">
                    <Link to={`/services/${service.slug}`} className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-primary">
                      {service.name}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-ink-muted">{service.summary}</p>
                  <p className="mt-2.5 text-ink-muted">{service.context}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[15px] font-medium">
                    {service.highlights.slice(0, 4).map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="bg-white">
      <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div className="framed lg:order-2 lg:col-span-5">
          <Photo name="whyTeam" className="lg:!aspect-[4/5]" />
        </div>
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="type-title">Why choose AZIWA INFOSYSTEMS?</h2>
            <p className="type-lead mt-5 max-w-[56ch] text-ink-muted">
              Good business software is judged on an ordinary Tuesday, by the people who have to use it.
              These six principles guide how we advise, build and support.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {WHY_CHOOSE_ITEMS.map((item, i) => {
              const Icon = WHY_ICONS[i % WHY_ICONS.length];
              return (
                <li key={item.title}>
                  <Reveal delay={i * 90}>
                    <span className="icon-chip">
                      <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
                    </span>
                    <h3 className="type-heading mt-4">{item.title}</h3>
                    <p className="mt-2.5 text-ink-muted">{item.description}</p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="ground">
      <div className="wrap py-20 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h2 className="type-title">How we take a project from idea to daily use</h2>
            <p className="type-lead mt-5 max-w-[56ch] text-ink-muted">
              Six stages, each ending with something you can see and check. You always know what is being
              built, why, and what comes next. The same structure works for a new application, a cloud migration
              or an automation project, and smaller projects simply move through it faster.
            </p>
          </Reveal>
          <div className="framed lg:col-span-5">
            <Photo name="processWhiteboard" className="lg:!aspect-[16/9]" />
          </div>
        </div>
        <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS.map((step, i) => (
            <li key={step.name}>
              <Reveal delay={(i % 3) * 110} className="border-t-2 border-line pt-6 transition-[opacity,transform,border-color] hover:border-primary">
                <h3 className="type-heading flex items-baseline gap-3">
                  <span className="tabular-nums text-primary">{i + 1}</span>
                  {step.name}
                </h3>
                <p className="mt-3 text-ink-muted">{step.text}</p>
                <p className="mt-4 font-medium">
                  <span className="font-normal text-ink-subtle">You receive: </span>
                  {step.output}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-xl bg-white p-7 lg:p-9">
          <p className="type-heading max-w-[48ch]">
            The first conversation is about your goals. Bring a rough idea; a finished specification is not needed.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Get a consultation
          </Link>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="notch on-dark relative isolate bg-coal text-white">
      <SectionPhoto name="serverRack" />
      <div className="wrap py-20 lg:py-28">
        <Reveal className="max-w-[680px]">
          <h2 className="type-title">The skills behind every service</h2>
          <p className="type-lead mt-5 text-white/85">
            A business system is more than its screens. We cover the full stack, from the app in someone’s
            hand to the data, cloud and security behind it. Tools are selected for each project according to your
            requirements, existing systems and budget.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERTISE.map((group, i) => (
            <li key={group.area}>
              <Reveal delay={i * 100}>
                <h3 className="type-heading border-b border-white/25 pb-4">{group.area}</h3>
                <p className="mt-4 text-white/85">{group.text}</p>
                <ul className="mt-4 space-y-2.5 text-white/85">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="bg-white">
      <div className="wrap grid gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <Reveal className="lg:col-span-4">
          <h2 className="type-title">Questions we hear often</h2>
          <p className="type-lead mt-5 text-ink-muted">
            Can’t find yours?{' '}
            <Link to="/contact" className="text-primary underline underline-offset-4">
              Ask us directly
            </Link>
            .
          </p>
        </Reveal>
        <Reveal className="lg:col-span-8">
          <FaqList items={FAQS} />
        </Reveal>
      </div>
    </section>
  );
}

function Enquiry() {
  return (
    <section className="bg-surface">
      <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div className="framed lg:col-span-5">
          <Photo name="contactTalk" />
        </div>
        <Reveal className="lg:col-span-7">
          <h2 className="type-title">What would you like to improve?</h2>
          <p className="type-lead mt-5 max-w-[56ch] text-ink-muted">
            Choose the closest topic and tell us a little about your business. We will read it and suggest a
            practical first step, whether that is a short review, a trial or a full project.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {[...SERVICES.map(({ slug, label, name }) => ({ key: slug, label, topic: name })), { key: 'other', label: 'Something else', topic: 'General enquiry' }].map(({ key, label, topic }) => (
              <li key={key}>
                <Link
                  to={enquiryLink(topic)}
                  className="inline-flex min-h-12 items-center rounded-md border border-primary/25 bg-white px-5 font-medium transition-colors hover:border-primary hover:bg-primary hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-ink-muted">
            Prefer to visit? Our registered office is in T.&nbsp;Nagar, Chennai.{' '}
            <Link to="/contact" className="text-primary underline underline-offset-4">
              Contact details
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <PageMeta
        title="End-to-End IT Services and Technology Consulting"
        description="Aziwa Infosystems provides end-to-end IT services: AI and machine learning, cloud, cybersecurity, software development, automation and IT consulting."
        path="/"
      />
      <JsonLd data={{ '@context': 'https://schema.org', ...faqData(FAQS) }} />
      <Hero />
      <CapabilityBar />
      <Introduction />
      <Challenges />
      <LeadServices />
      <Services />
      <Experience />
      <Automation />
      <WhyChoose />
      <Process />
      <Expertise />
      <ClientProof />
      <Faq />
      <Enquiry />
    </>
  );
}
