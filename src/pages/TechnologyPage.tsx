import { PageMeta } from '../components/PageMeta';
import { ContactCTA } from '../components/ContactCTA';
import { TECHNOLOGY_GROUPS } from '../data/siteData';

export function TechnologyPage() {
  return (
    <>
      <PageMeta
        title="Technology"
        description="Explore the web, mobile, database, integration, and cloud engineering domains confirmed for AZIWA INFOSYSTEMS."
        path="/technology"
      />

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-24">
          <div className="max-w-3xl space-y-4">
            <p className="text-[13px] font-medium text-burgundy">Technology</p>
            <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.025em] text-charcoal">
              Maintainable platforms built for interoperability
            </h1>
            <p className="text-[17px] leading-relaxed text-charcoal-muted max-w-[62ch]">
              This overview reflects verified engineering capability domains aligned with
              AZIWA INFOSYSTEMS’ documented service profile. Unverified vendor badges,
              framework versions, and certifications are intentionally excluded until
              confirmed by the company.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-line">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {TECHNOLOGY_GROUPS.map((group) => (
              <article
                key={group.index}
                className="flex flex-col border border-line bg-white p-8 lg:p-10 space-y-5"
              >
                <span className="font-mono text-[12px] tabular-nums text-burgundy font-medium">
                  {group.index}
                </span>
                <h2 className="font-display text-[23px] font-semibold tracking-[-0.015em] text-charcoal">
                  {group.domain}
                </h2>
                <p className="text-[15px] leading-relaxed text-charcoal-muted">
                  {group.summary}
                </p>

                <div className="pt-4 border-t border-line">
                  <p className="text-[12px] font-medium text-ink-subtle mb-3">
                    Confirmed Capability Areas
                  </p>
                  <ul className="space-y-2.5 text-[15px] text-charcoal">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-burgundy shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-auto pt-4 text-[12px] text-ink-subtle border-t border-line/70">
                  Verification pending: {group.verificationNote}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA
        title="Have technical architecture questions?"
        description="Contact our engineering team to confirm exact technology stack compatibility, integration protocols, and hosting preferences."
        primaryLabel="Ask Our Team"
      />
    </>
  );
}
