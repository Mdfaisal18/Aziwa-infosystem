import { PageMeta } from '../components/PageMeta';
import { CorporateImage } from '../components/CorporateImage';
import { ContactCTA } from '../components/ContactCTA';
import { Reveal } from '../components/Reveal';
import { ASSETS, COMPANY, CORE_VALUES, WHY_CHOOSE_ITEMS } from '../data/siteData';

/**
 * Minimal architectural SVG sculpture inspired by the About page reference:
 * stepped matte-white plinth layers beneath a floating luminous crimson cube.
 */
function MissionSculpture() {
  return (
    <svg
      viewBox="0 0 460 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Minimalist architectural plinth framing a floating crimson cube symbolizing clarity and focus"
      className="w-full max-w-[440px] h-auto mx-auto select-none"
    >
      <defs>
        <radialGradient id="crimsonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#A60022" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#D90429" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#F3F3F5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cubeTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D91237" />
          <stop offset="100%" stopColor="#A60022" />
        </linearGradient>
        <linearGradient id="cubeLeft" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#94001E" />
          <stop offset="100%" stopColor="#690015" />
        </linearGradient>
        <linearGradient id="cubeRight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C10027" />
          <stop offset="100%" stopColor="#7C0019" />
        </linearGradient>
        <linearGradient id="plinthTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EAEAEF" />
        </linearGradient>
      </defs>

      {/* Soft crimson ambient reflection on plinth */}
      <ellipse cx="236" cy="212" rx="115" ry="72" fill="url(#crimsonGlow)" />

      {/* Upper floating architectural slab */}
      <polygon points="108,82 288,36 392,92 212,138" fill="url(#plinthTop)" stroke="#E2E2E8" />
      <polygon points="108,82 212,138 212,158 108,102" fill="#E3E3E8" />
      <polygon points="212,138 392,92 392,112 212,158" fill="#D4D4DC" />

      {/* Stepped base plinth tier 1 */}
      <polygon points="62,272 252,220 404,296 214,348" fill="url(#plinthTop)" stroke="#E2E2E8" />
      <polygon points="62,272 214,348 214,368 62,292" fill="#DFDFE6" />
      <polygon points="214,348 404,296 404,316 214,368" fill="#CFCFD7" />

      {/* Stepped base plinth tier 2 */}
      <polygon points="104,254 252,213 360,268 212,309" fill="url(#plinthTop)" stroke="#E2E2E8" />
      <polygon points="104,254 212,309 212,324 104,269" fill="#E4E4EB" />
      <polygon points="212,309 360,268 360,283 212,324" fill="#D5D5DE" />

      {/* Crimson shadow cast on inner plinth */}
      <ellipse cx="232" cy="252" rx="54" ry="18" fill="#A60022" opacity="0.18" />

      {/* Floating tilted crimson cube */}
      <g transform="translate(234, 186) rotate(-14)">
        <polygon points="0,-42 42,-20 0,2 -42,-20" fill="url(#cubeTop)" />
        <polygon points="-42,-20 0,2 0,48 -42,26" fill="url(#cubeLeft)" />
        <polygon points="0,2 42,-20 42,26 0,48" fill="url(#cubeRight)" />
      </g>
    </svg>
  );
}

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us"
        description="Learn about AZIWA INFOSYSTEMS (Aziwa Infosystems Private Limited), incorporated in Chennai in 2011, our mission, core values, and software engineering philosophy."
        path="/about"
      />

      {/* Editorial Staggered Mission Hero matching the About reference panel */}
      <section className="border-b border-line bg-[#F3F3F5]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-1">
                <p className="text-[13px] font-medium text-ink-subtle mb-6">
                  About {COMPANY.brandName}
                </p>
                <h1 className="font-display leading-[0.98] tracking-[-0.035em]">
                  <span className="block text-[clamp(3.2rem,6vw,5.4rem)] font-medium text-burgundy">
                    Our
                  </span>
                  <span className="block pl-12 sm:pl-24 lg:pl-28 text-[clamp(3.2rem,6vw,5.4rem)] font-semibold text-charcoal">
                    Mission
                  </span>
                </h1>
              </div>

              <div className="max-w-[54ch] space-y-4 pt-2">
                <p className="text-[16px] leading-[1.7] text-charcoal-muted">
                  To turn complex operational data into structured, actionable information
                  through reliable software products, custom enterprise applications, and
                  disciplined business process engineering.
                </p>
                <p className="text-[15px] leading-[1.7] text-charcoal-muted">
                  Incorporated on{' '}
                  <span className="font-medium text-charcoal tabular-nums">
                    {COMPANY.incorporationDate}
                  </span>{' '}
                  under {COMPANY.registrationAuthority}, {COMPANY.legalName} brings
                  long-term architectural clarity to every engagement.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <MissionSculpture />
            </div>
          </div>
        </div>
      </section>

      {/* Company Background & Verified Corporate Record */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[13px] font-medium text-burgundy">Company Identity</p>
              <h2 className="font-display text-[28px] font-semibold tracking-[-0.02em] text-charcoal">
                Verified corporate profile
              </h2>
              <p className="text-[15px] leading-[1.7] text-charcoal-muted">
                This rebuilt website presents confirmed corporate registration facts and
                documented service capabilities. Detailed company milestones, awards, and
                certifications will be published only after official confirmation.
              </p>

              <div className="pt-2 border-t border-line">
                <dl className="divide-y divide-line text-[14px]">
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-ink-subtle">Brand Name</dt>
                    <dd className="sm:col-span-2 font-medium text-charcoal">
                      {COMPANY.brandName}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-ink-subtle">Legal Entity</dt>
                    <dd className="sm:col-span-2 font-medium text-charcoal">
                      {COMPANY.legalName}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-ink-subtle">Incorporation</dt>
                    <dd className="sm:col-span-2 font-medium text-charcoal tabular-nums">
                      {COMPANY.incorporationDate}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-ink-subtle">Industry</dt>
                    <dd className="sm:col-span-2 font-medium text-charcoal">
                      {COMPANY.industry}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-ink-subtle">Registered Location</dt>
                    <dd className="sm:col-span-2 font-medium text-charcoal">
                      T. Nagar, Chennai, Tamil Nadu – 600017, India
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-6">
              <CorporateImage
                src={ASSETS.aboutStudio}
                alt="AZIWA INFOSYSTEMS minimalist modern engineering meeting room"
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[400px]"
                className="border border-line rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Philosophy */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Reveal className="rounded-xl border border-line bg-white p-8 lg:p-10 space-y-4">
              <p className="text-[13px] font-medium text-burgundy">Vision</p>
              <h2 className="font-display text-[24px] font-semibold tracking-[-0.015em] text-charcoal">
                Clear information systems at the core of everyday decisions
              </h2>
              <p className="text-[15px] leading-[1.7] text-charcoal-muted">
                To be a trusted software product and engineering partner known for turning
                complex operational data into structured, actionable information that
                organizations can rely on with confidence.
              </p>
            </Reveal>

            <Reveal
              delay={0.06}
              className="rounded-xl border border-line bg-white p-8 lg:p-10 space-y-4"
            >
              <p className="text-[13px] font-medium text-burgundy">Philosophy</p>
              <h2 className="font-display text-[24px] font-semibold tracking-[-0.015em] text-charcoal">
                Practical engineering over short-term trends
              </h2>
              <p className="text-[15px] leading-[1.7] text-charcoal-muted">
                We believe software earns its value when it simplifies day-to-day work,
                improves data integrity, and remains straightforward to maintain years
                after initial rollout.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-[13px] font-medium text-burgundy">Core Values</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-charcoal">
              Principles that guide how we build
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value) => (
              <div key={value.index} className="border-t border-line pt-6 space-y-2.5">
                <span className="font-mono text-[12px] tabular-nums text-burgundy font-medium">
                  {value.index}
                </span>
                <h3 className="font-display text-[18px] font-semibold text-charcoal">
                  {value.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-charcoal-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Strengths */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[13px] font-medium text-burgundy">Company Strengths</p>
              <h2 className="font-display text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-charcoal">
                Grounded architecture and accountable delivery
              </h2>
            </div>
            <div className="lg:col-span-7 divide-y divide-line border-t border-b border-line">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div key={item.index} className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <span className="sm:col-span-1 font-mono text-[12px] tabular-nums text-burgundy font-medium pt-1">
                    {item.index}
                  </span>
                  <div className="sm:col-span-11 space-y-1.5">
                    <h3 className="font-display text-[17px] font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-charcoal-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA
        title="Partner with AZIWA INFOSYSTEMS"
        description="Connect with us to discuss software requirements, product suitability, or technical discovery."
      />
    </>
  );
}
