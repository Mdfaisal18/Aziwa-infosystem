import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { ContactCTA } from '../components/ContactCTA';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { COMPANY, CORE_VALUES, WHY_CHOOSE_ITEMS } from '../data/siteData';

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
        title="About"
        description="AZIWA INFOSYSTEMS is a product-based IT company in Chennai, incorporated in 2011. Read about our mission, values and approach."
        path="/about"
      />
      <PageHero
        title="We make complex operations easy to read"
        lead="Our mission is to turn operational data into structured, actionable information through dependable products and disciplined engineering."
        visual={<Photo name="teamAtOffice" eager />}
      />

      <section className="bg-white">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-7">
            <h2 className="type-title max-w-[20ch]">Practical engineering over short-term trends</h2>
            <p className="type-lead mt-6 max-w-[58ch] text-ink-muted">
              Software earns its value when it simplifies day-to-day work, improves the quality of
              your data, and stays straightforward to maintain years after rollout. That is the
              standard we hold every product and project to.
            </p>
            <Link to="/team" className="btn btn-primary mt-8">
              Meet the team
            </Link>
          </div>
          <dl className="lg:col-span-5">
            {FACTS.map(([term, value]) => (
              <div key={term} className="border-t border-line py-4 last:border-b">
                <dt className="text-[15px] text-ink-subtle">{term}</dt>
                <dd className="mt-1 text-lg font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-dark bg-coal text-white">
        <div className="wrap py-20 lg:py-28">
          <h2 className="type-title">What guides our work</h2>
          <ul className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {CORE_VALUES.map((value) => (
              <li key={value.title}>
                <Reveal>
                  <h3 className="type-heading">{value.title}</h3>
                  <p className="mt-3 max-w-[52ch] text-white/80">{value.description}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-surface">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="space-y-8 lg:col-span-5">
            <h2 className="type-title">What you can expect from us</h2>
            <Photo name="aboutDesks" />
          </div>
          <ul className="lg:col-span-7">
            {WHY_CHOOSE_ITEMS.map((item) => (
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
