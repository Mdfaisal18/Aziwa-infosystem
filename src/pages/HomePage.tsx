import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Boxes, Check, Cloud, Code2, LayoutDashboard, Plus, ReceiptText, Smartphone, Users, Workflow } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Photo } from '../components/Photo';
import { ProductScreen } from '../components/ProductScreen';
import { Reveal } from '../components/Reveal';
import { Automation } from '../components/home/Automation';
import { ClientProof } from '../components/home/ClientProof';
import { Hero } from '../components/home/Hero';
import { BENEFITS, BUSINESS_SYSTEMS, ENQUIRY_TOPICS, EXPERTISE, FAQS, PROCESS, SERVICES } from '../data/homeData';
import { PHOTOS } from '../data/photos';
import { COMPANY, PRODUCTS, SOLUTIONS, WHY_CHOOSE_ITEMS } from '../data/siteData';

const CAPABILITIES = [
  { label: 'ERP', icon: Boxes, to: '/solutions#erp-crm' },
  { label: 'CRM', icon: Users, to: '/solutions#erp-crm' },
  { label: 'Billing', icon: ReceiptText, to: '/products/retail-operations-suite' },
  { label: 'Web applications', icon: Code2, to: '/solutions#engineering' },
  { label: 'Mobile apps', icon: Smartphone, to: '/solutions#mobility' },
  { label: 'Dashboards', icon: LayoutDashboard, to: '/products/analytics-reporting-platform' },
  { label: 'Cloud and data', icon: Cloud, to: '/solutions#data-integration' },
];

const WHY_ICONS = [LayoutDashboard, Workflow, Boxes, Users];

function CapabilityBar() {
  return (
    <nav aria-label="What we build" className="border-b border-line bg-white">
      <ul className="wrap grid grid-cols-2 gap-x-6 py-4 sm:grid-cols-4 lg:flex lg:justify-between lg:py-6">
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
          <h2 className="type-title">A Chennai software company with a product mindset</h2>
          <div className="mt-6 max-w-[60ch] space-y-4 text-[1.0625rem] leading-relaxed text-ink-muted">
            <p>
              {COMPANY.legalName} has been building business software since 2011. We make our own products
              and develop custom systems for companies that depend on accurate, timely information.
            </p>
            <p>
              Our work starts with the process, not the technology. We learn how an order, a bill or a
              request moves through your company, then build software that removes the re-typing, the
              waiting and the guesswork.
            </p>
            <p>The result is simple to describe: records go in once, and clear information comes out.</p>
          </div>
          <dl className="mt-9 grid grid-cols-3 gap-x-4 sm:flex sm:gap-x-12">
            {[
              ['2011', 'Year incorporated'],
              [String(PRODUCTS.length), 'Software products'],
              [String(SOLUTIONS.length), 'Service areas'],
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

function ProductSwitcher() {
  const [active, setActive] = useState(0);
  const product = PRODUCTS[active];

  return (
    <section className="bg-surface">
      <div className="wrap py-20 lg:py-32">
        <Reveal className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <h2 className="type-title lg:col-span-6">Four products, one clear view of the business</h2>
          <p className="type-lead text-ink-muted lg:col-span-5 lg:col-start-8">
            Each product solves one part of the working day. Use one on its own, or connect them so sales,
            stock, approvals and field work feed the same reports.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            {PRODUCTS.map((item, i) => {
              const on = i === active;
              return (
                <div key={item.slug} className="border-t border-line last:border-b">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={on}
                      aria-controls={`product-${item.slug}`}
                      onClick={() => setActive(i)}
                      className={`type-heading w-full py-5 text-left transition-colors ${
                        on ? 'text-primary' : 'hover:text-primary'
                      }`}
                    >
                      {item.name}
                    </button>
                  </h3>
                  <div id={`product-${item.slug}`} hidden={!on} className="pb-6">
                    <p className="max-w-[52ch] text-ink-muted">{item.summary}</p>
                    <ul className="mt-4 space-y-2">
                      {item.benefits.map((benefit) => (
                        <li key={benefit} className="flex gap-3">
                          <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <Link to={`/products/${item.slug}`} className="text-link mt-3">
                      See {item.name}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex min-h-[460px] items-center overflow-hidden rounded-xl bg-surface-alt p-5 sm:p-10 lg:col-span-7 lg:min-h-[600px]">
            <div key={product.slug} className="swap-in w-full">
              <ProductScreen slug={product.slug} name={product.name} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BusinessSystems() {
  return (
    <section className="bg-white">
      <div className="wrap py-20 lg:py-28">
        <Reveal className="max-w-[760px]">
          <h2 className="type-title">ERP, CRM and billing software for daily operations</h2>
          <p className="type-lead mt-5 text-ink-muted">
            Enterprise software should make a busy day calmer. We set up each system around your
            departments, and connect them so a sale, a payment or a delivery is recorded only once.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-7 lg:mt-14">
          {BUSINESS_SYSTEMS.map((system, i) => (
            <li key={system.name} className="zoom-parent group relative flex flex-col">
              <Photo name={system.photo} delay={i * 130} sizes="(min-width: 768px) 30vw, 92vw" />
              <Reveal delay={i * 130} className="flex flex-1 flex-col pt-6">
                <h3 className="type-heading">
                  <Link to={system.to} className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-primary">
                    {system.name}
                    <ArrowUpRight aria-hidden="true" className="ml-1.5 inline h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </h3>
                <p className="mt-3 text-ink-muted lg:min-h-[4.6em]">{system.summary}</p>
                <ul className="mt-5 grid gap-2 border-t border-line pt-5">
                  {system.modules.map((module) => (
                    <li key={module} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} />
                      {module}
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
            <h2 className="type-title">Development services, from first sketch to live system</h2>
            <p className="type-lead mt-5 text-ink-muted">
              Bring us an idea, an ageing application or a process that no longer scales. One team covers
              design, development and integration.
            </p>
            <Link to="/solutions" className="btn btn-primary mt-8">
              See all solutions
            </Link>
          </Reveal>
        </div>
        <ul className="space-y-5 lg:col-span-8">
          {SERVICES.map((service) => (
            <li key={service.name}>
              <Reveal className="zoom-parent group relative grid gap-6 rounded-xl border border-line bg-white p-4 transition-[box-shadow,border-color] duration-300 hover:border-primary/50 hover:shadow-[0_24px_48px_-32px_rgb(35_31_32/0.5)] sm:grid-cols-[minmax(0,240px)_1fr] sm:items-center sm:gap-8">
                <Photo name={service.photo} sizes="(min-width: 640px) 240px, 88vw" />
                <div className="px-2 pb-4 sm:px-0 sm:py-3 sm:pr-6">
                  <h3 className="type-heading">
                    <Link to={service.to} className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-primary">
                      {service.name}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-ink-muted">{service.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[15px] font-medium">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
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
        <div className="lg:order-2 lg:col-span-5">
          <Photo name="whyTeam" className="lg:!aspect-[4/5]" />
        </div>
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="type-title">Why choose AZIWA INFOSYSTEMS?</h2>
            <p className="type-lead mt-5 max-w-[56ch] text-ink-muted">
              Good business software is judged on an ordinary Tuesday, by the people who have to use it.
              These four principles keep us honest.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {WHY_CHOOSE_ITEMS.map((item, i) => {
              const Icon = WHY_ICONS[i % WHY_ICONS.length];
              return (
                <li key={item.title}>
                  <Reveal delay={i * 90}>
                    <Icon aria-hidden="true" className="h-7 w-7 text-primary" strokeWidth={1.6} />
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
    <section className="bg-surface">
      <div className="wrap py-20 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h2 className="type-title">How we take a project from idea to daily use</h2>
            <p className="type-lead mt-5 max-w-[56ch] text-ink-muted">
              Six stages, each ending with something you can see and check. You always know what is being
              built, why, and what comes next.
            </p>
          </Reveal>
          <Photo name="processWhiteboard" className="lg:col-span-5 lg:!aspect-[16/9]" />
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
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="bg-white">
      <div className="wrap grid gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <Reveal className="lg:col-span-4">
          <h2 className="type-title">What changes for your team</h2>
          <p className="type-lead mt-5 text-ink-muted">
            Features matter because of what they save: time, mistakes and uncertainty.
          </p>
        </Reveal>
        <dl className="lg:col-span-8">
          {BENEFITS.map((item, i) => (
            <Reveal
              key={item.feature}
              delay={i * 60}
              className="grid gap-x-10 gap-y-2 border-t border-line py-6 last:border-b sm:grid-cols-[13rem_1fr]"
            >
              <dt className="text-lg font-semibold tracking-[-0.01em]">{item.feature}</dt>
              <dd className="text-[1.0625rem] leading-relaxed text-ink-muted">{item.benefit}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Expertise() {
  const { file } = PHOTOS.serverRack;
  return (
    <section className="on-dark relative isolate overflow-hidden bg-coal text-white">
      <img
        src={`/images/${file}-800.webp`}
        srcSet={`/images/${file}-800.webp 800w, /images/${file}-1600.webp 1600w`}
        sizes="100vw"
        width={1600}
        height={900}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25 grayscale"
      />
      <div className="wrap py-20 lg:py-28">
        <Reveal className="max-w-[680px]">
          <h2 className="type-title">The skills behind the software</h2>
          <p className="type-lead mt-5 text-white/85">
            A business system is more than its screens. We cover the full stack, from the app in someone’s
            hand to the database and cloud environment behind it.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERTISE.map((group, i) => (
            <li key={group.area}>
              <Reveal delay={i * 100}>
                <h3 className="type-heading border-b border-white/25 pb-4">{group.area}</h3>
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
          {FAQS.map((item) => (
            <details key={item.q} className="faq border-t border-line last:border-b">
              <summary className="flex items-center justify-between gap-6 py-5 text-lg font-semibold tracking-[-0.01em] transition-colors hover:text-primary">
                <h3>{item.q}</h3>
                <Plus aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
              </summary>
              <div className="max-w-[64ch] pb-6 text-[1.0625rem] leading-relaxed text-ink-muted">{item.a}</div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Enquiry() {
  return (
    <section className="bg-surface">
      <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <Photo name="contactTalk" className="lg:col-span-5" />
        <Reveal className="lg:col-span-7">
          <h2 className="type-title">What would you like to build?</h2>
          <p className="type-lead mt-5 max-w-[56ch] text-ink-muted">
            Choose the closest topic and tell us a little about your business. We will read it and suggest a
            practical first step.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {ENQUIRY_TOPICS.map((topic) => (
              <li key={topic}>
                <Link
                  to={`/contact?subject=${encodeURIComponent(topic === 'Something else' ? 'General enquiry' : `Enquiry: ${topic}`)}`}
                  className="inline-flex min-h-12 items-center rounded-md border border-primary/25 bg-white px-5 font-medium transition-colors hover:border-primary hover:bg-primary hover:text-white"
                >
                  {topic}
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
        title="ERP, CRM, Billing and Custom Software"
        description="AZIWA INFOSYSTEMS is a product-based IT company in Chennai building ERP, CRM, billing and custom software, web and mobile applications and business dashboards."
        path="/"
      />
      <Hero />
      <CapabilityBar />
      <Introduction />
      <ProductSwitcher />
      <BusinessSystems />
      <Services />
      <Automation />
      <WhyChoose />
      <Process />
      <Benefits />
      <Expertise />
      <ClientProof />
      <Faq />
      <Enquiry />
    </>
  );
}
