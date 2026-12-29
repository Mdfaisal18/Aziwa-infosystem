import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { CorporateImage } from '../components/CorporateImage';
import { ContactCTA } from '../components/ContactCTA';
import { ASSETS, SOLUTIONS } from '../data/siteData';

export function SolutionsPage() {
  return (
    <>
      <PageMeta
        title="Solutions & Services"
        description="Discover AZIWA INFOSYSTEMS’ IT solutions covering custom enterprise applications, mobile development, business process engineering, database services, analytics, and retail software."
        path="/solutions"
      />

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[13px] font-medium text-burgundy">Solutions & Services</p>
              <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.025em] text-charcoal">
                Practical IT solutions organized around real workflows
              </h1>
              <p className="text-[17px] leading-relaxed text-charcoal-muted max-w-[60ch]">
                Each solution category reflects AZIWA INFOSYSTEMS’ documented engineering,
                integration, analytics, and process-design capabilities—structured to
                address operational needs directly without bloat.
              </p>
            </div>
            <div className="lg:col-span-5">
              <CorporateImage
                src={ASSETS.solutionsData}
                alt="Architectural representation of structured software and database solutions"
                aspectClass="aspect-[4/3]"
                className="border border-line"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="divide-y divide-line border-t border-b border-line">
            {SOLUTIONS.map((solution) => (
              <article
                key={solution.index}
                className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center gap-2 text-[12px] font-mono tabular-nums text-ink-subtle">
                    <span className="text-burgundy font-medium">{solution.index}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-sans">{solution.category}</span>
                  </div>
                  <h2 className="font-display text-[24px] font-semibold leading-snug tracking-[-0.015em] text-charcoal">
                    {solution.title}
                  </h2>
                  <p className="text-[15px] leading-[1.65] text-charcoal-muted">
                    {solution.description}
                  </p>
                  <div className="pt-2">
                    <Link
                      to={`/contact?subject=${encodeURIComponent(`Solution Enquiry: ${solution.title}`)}`}
                      className="inline-flex items-center gap-2 text-[14px] font-medium text-burgundy hover:text-burgundy-deep"
                    >
                      Discuss this solution
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 lg:pt-7">
                  <p className="text-[12px] font-medium text-ink-subtle mb-4">
                    Key Capabilities
                  </p>
                  <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {solution.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-3 border-t border-line/70 pt-3 text-[15px] leading-snug text-charcoal"
                      >
                        <Check className="h-4 w-4 text-burgundy shrink-0 mt-0.5" strokeWidth={2.2} />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA
        title="Plan your next application or integration initiative"
        description="Share your operational priorities and we will outline a clear, realistic discovery scope."
      />
    </>
  );
}
