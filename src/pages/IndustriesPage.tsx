import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { CorporateImage } from '../components/CorporateImage';
import { ContactCTA } from '../components/ContactCTA';
import { INDUSTRIES } from '../data/siteData';

export function IndustriesPage() {
  return (
    <>
      <PageMeta
        title="Industries"
        description="Industries served by AZIWA INFOSYSTEMS including Supply Chain Management & Logistics, Retail & E-Commerce, Telecom, and Hospitality."
        path="/industries"
      />

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-24">
          <div className="max-w-3xl space-y-4">
            <p className="text-[13px] font-medium text-burgundy">Industries</p>
            <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.025em] text-charcoal">
              Operational software aligned to domain realities
            </h1>
            <p className="text-[17px] leading-relaxed text-charcoal-muted max-w-[62ch]">
              Focused on sectors reflected in AZIWA INFOSYSTEMS’ documented service
              footprint: supply chain management, retail &amp; e-commerce, telecom, and
              hospitality.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24 space-y-20">
          {INDUSTRIES.map((industry, idx) => {
            const hasImage = Boolean(industry.image);
            const reverse = idx % 2 === 1;

            return (
              <article
                key={industry.index}
                className={`border-b border-line pb-20 last:border-b-0 last:pb-0 ${
                  hasImage
                    ? 'grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16'
                    : 'grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16'
                }`}
              >
                <div
                  className={`${
                    hasImage ? 'lg:col-span-6' : 'lg:col-span-6'
                  } flex flex-col justify-center space-y-5 ${
                    hasImage && reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <span className="font-mono text-[13px] tabular-nums text-burgundy font-medium">
                    {industry.index}
                  </span>
                  <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.15rem)] font-semibold leading-tight tracking-[-0.02em] text-charcoal">
                    {industry.name}
                  </h2>
                  <p className="text-[16px] leading-[1.7] text-charcoal-muted">
                    {industry.summary}
                  </p>

                  {hasImage && (
                    <ul className="pt-2 space-y-3">
                      {industry.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-start gap-3 text-[15px] text-charcoal"
                        >
                          <Check className="h-4 w-4 text-burgundy shrink-0 mt-1" strokeWidth={2.2} />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="pt-2">
                    <Link
                      to={`/contact?subject=${encodeURIComponent(`Industry Enquiry: ${industry.name}`)}`}
                      className="inline-flex items-center gap-2 text-[14px] font-medium text-burgundy hover:text-burgundy-deep"
                    >
                      Enquire for {industry.name}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                {hasImage ? (
                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                    <CorporateImage
                      src={industry.image!}
                      alt={industry.imageAlt || industry.name}
                      aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[360px]"
                      className="border border-line"
                    />
                  </div>
                ) : (
                  <div className="lg:col-span-6 flex items-center">
                    <div className="w-full border border-line bg-surface p-8 space-y-4">
                      <p className="text-[12px] font-medium text-ink-subtle">
                        Documented Focus Areas
                      </p>
                      <ul className="space-y-3.5">
                        {industry.focusAreas.map((area) => (
                          <li
                            key={area}
                            className="flex items-start gap-3 text-[15px] text-charcoal border-t border-line pt-3 first:border-t-0 first:pt-0"
                          >
                            <Check className="h-4 w-4 text-burgundy shrink-0 mt-1" strokeWidth={2.2} />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <ContactCTA
        title="Working in a specialized operational sector?"
        description="Get in touch to review how our software engineering and reporting capabilities map to your industry workflows."
      />
    </>
  );
}
