import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Check,
  Database,
  Layers,
  Smartphone,
  Workflow,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { ProductCard } from '../components/ProductCard';
import { CorporateImage } from '../components/CorporateImage';
import { ContactCTA } from '../components/ContactCTA';
import { Reveal } from '../components/Reveal';
import {
  ASSETS,
  COMPANY,
  INDUSTRIES,
  PRODUCTS,
  SOLUTIONS,
  TECHNOLOGY_GROUPS,
  WHY_CHOOSE_ITEMS,
} from '../data/siteData';

export function HomePage() {
  const navigate = useNavigate();
  const [heroEmail, setHeroEmail] = useState('');

  const handleHeroEmailSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = heroEmail.trim();
    if (cleaned) {
      navigate(`/contact?email=${encodeURIComponent(cleaned)}`);
    } else {
      navigate('/contact');
    }
  };

  return (
    <>
      <PageMeta
        title="Delivering Actionable Information"
        description="AZIWA INFOSYSTEMS is a product-based IT and enterprise software company delivering custom applications, business process engineering, analytics dashboards, and mobile solutions."
        path="/"
      />

      {/* 1. Dramatic Crimson-to-Obsidian Hero Section matching user reference */}
      <section className="hero-crimson-grid relative overflow-hidden text-white">
        <div className="mx-auto max-w-[1280px] px-6 pt-16 pb-20 sm:pt-24 sm:pb-24 lg:px-10 lg:pt-24 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Primary Hero Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-[13px] font-medium tracking-[0.04em] text-white/80">
                {COMPANY.brandName} · Product-Based IT Company
              </p>

              <h1 className="font-display text-[clamp(2.4rem,4.9vw,4.15rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Delivering Actionable Information Through Software
              </h1>

              <p className="text-[16px] sm:text-[17px] leading-[1.6] text-white/82 max-w-[54ch]">
                {COMPANY.legalName} engineers enterprise applications, business process
                workflows, database systems, and operational dashboards designed to bring
                clarity to everyday business decisions.
              </p>

              {/* Inline business email capture CTA routing to Contact form */}
              <div className="pt-2 space-y-3">
                <form
                  onSubmit={handleHeroEmailSubmit}
                  className="flex max-w-[460px] flex-col gap-2 rounded-[10px] border border-white/25 bg-[#120407]/55 p-1.5 backdrop-blur-sm sm:flex-row sm:items-center sm:rounded-full"
                >
                  <label htmlFor="hero-business-email" className="sr-only">
                    Business email address
                  </label>
                  <input
                    id="hero-business-email"
                    type="email"
                    value={heroEmail}
                    onChange={(e) => setHeroEmail(e.target.value)}
                    placeholder="Enter your business email"
                    className="w-full flex-1 bg-transparent px-4 py-2.5 text-[14px] text-white placeholder:text-white/55 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center justify-center rounded-[7px] bg-white px-5 py-2.5 text-[13px] font-semibold text-burgundy transition-colors hover:bg-surface sm:rounded-full whitespace-nowrap"
                  >
                    Get in Touch
                  </button>
                </form>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12px] text-white/75">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-white/90" />
                    Product &amp; process engineering
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-white/90" />
                    Database &amp; analytics solutions
                  </span>
                </div>
              </div>
            </div>

            {/* Right Floating Dark Glass Capability Previews */}
            <div className="hidden lg:flex lg:col-span-5 flex-col gap-4 items-end">
              <div className="w-full max-w-[300px] rounded-xl border border-white/15 bg-[#18080C]/75 p-5 backdrop-blur-md">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/10 text-white">
                    <BarChart3 className="h-4 w-4" strokeWidth={1.8} />
                  </div>
                  <p className="font-display text-[14px] font-semibold text-white">
                    Operational Dashboards
                  </p>
                </div>
                <p className="text-[13px] leading-relaxed text-white/70">
                  Structured reporting and survey processing built for management review.
                </p>
              </div>

              <div className="w-full max-w-[320px] rounded-xl border border-white/15 bg-[#12060A]/85 p-5 backdrop-blur-md mr-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-burgundy/60 text-white">
                    <Database className="h-4 w-4" strokeWidth={1.8} />
                  </div>
                  <p className="font-display text-[14px] font-semibold text-white">
                    Data &amp; Integration Architecture
                  </p>
                </div>
                <div className="h-14 w-full flex items-end gap-1.5 pt-2">
                  <span className="h-[35%] flex-1 rounded-t-xs bg-white/15" />
                  <span className="h-[55%] flex-1 rounded-t-xs bg-white/25" />
                  <span className="h-[48%] flex-1 rounded-t-xs bg-white/20" />
                  <span className="h-[72%] flex-1 rounded-t-xs bg-burgundy/80" />
                  <span className="h-[62%] flex-1 rounded-t-xs bg-white/30" />
                  <span className="h-[88%] flex-1 rounded-t-xs bg-burgundy" />
                  <span className="h-[76%] flex-1 rounded-t-xs bg-white/35" />
                </div>
                <p className="mt-2.5 text-[11px] text-white/55">
                  Conceptual visual representation · Database &amp; BI architecture
                </p>
              </div>

              <div className="w-full max-w-[270px] rounded-xl border border-white/15 bg-[#18080C]/75 p-4 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <Smartphone className="h-4 w-4 text-white/85 shrink-0" />
                  <p className="text-[13px] font-medium text-white">
                    Web &amp; Mobile Applications
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Dual Translucent Corporate Cards matching reference */}
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Dark Obsidian Entity Card (uses real verified incorporation year) */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-white/12 bg-[#0D080A]/90 p-7 backdrop-blur-sm">
              <div className="space-y-3">
                <p className="font-display text-[clamp(2rem,3vw,2.6rem)] font-bold leading-none tracking-[-0.02em] text-white tabular-nums">
                  Est. 2011
                </p>
                <p className="text-[14px] leading-relaxed text-white/75 max-w-[42ch]">
                  Incorporated in Chennai on {COMPANY.incorporationDate} under{' '}
                  {COMPANY.registrationAuthority}. Delivering enterprise software,
                  business process engineering, and retail technology solutions.
                </p>
              </div>
              <div className="pt-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-white hover:text-white/80 transition-colors"
                >
                  Explore company profile
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Translucent Crimson Focus Areas Card */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-white/15 bg-gradient-to-br from-[#610014]/75 to-[#1E060B]/85 p-7 backdrop-blur-sm">
              <p className="text-[12px] font-medium tracking-[0.06em] text-white/70 mb-5">
                Core Software &amp; Solution Areas
              </p>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <Link
                  to="/solutions"
                  className="group flex items-center gap-3 rounded-lg border border-white/12 bg-white/5 px-4 py-3.5 transition-colors hover:bg-white/12"
                >
                  <Layers className="h-4 w-4 text-white/85 shrink-0" />
                  <span className="text-[14px] font-medium text-white">
                    Enterprise Applications
                  </span>
                </Link>
                <Link
                  to="/products/analytics-reporting-platform"
                  className="group flex items-center gap-3 rounded-lg border border-white/12 bg-white/5 px-4 py-3.5 transition-colors hover:bg-white/12"
                >
                  <BarChart3 className="h-4 w-4 text-white/85 shrink-0" />
                  <span className="text-[14px] font-medium text-white">
                    Dashboards &amp; Analytics
                  </span>
                </Link>
                <Link
                  to="/solutions"
                  className="group flex items-center gap-3 rounded-lg border border-white/12 bg-white/5 px-4 py-3.5 transition-colors hover:bg-white/12"
                >
                  <Workflow className="h-4 w-4 text-white/85 shrink-0" />
                  <span className="text-[14px] font-medium text-white">
                    Process Engineering
                  </span>
                </Link>
                <Link
                  to="/products/retail-operations-suite"
                  className="group flex items-center gap-3 rounded-lg border border-white/12 bg-white/5 px-4 py-3.5 transition-colors hover:bg-white/12"
                >
                  <Smartphone className="h-4 w-4 text-white/85 shrink-0" />
                  <span className="text-[14px] font-medium text-white">
                    Mobile &amp; Retail Systems
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Introduction */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-[13px] font-medium text-burgundy">
                About {COMPANY.brandName}
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-charcoal">
                Software engineering grounded in operational clarity
              </h2>
              <p className="text-[16px] leading-[1.7] text-charcoal-muted max-w-[60ch]">
                {COMPANY.legalName} focuses on building practical software products,
                custom enterprise applications, database architectures, and business
                process workflows for organizations that depend on accurate, timely
                information.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-[15px] font-medium text-burgundy transition-colors hover:text-burgundy-deep"
                >
                  Read our company profile
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <CorporateImage
                src={ASSETS.aboutStudio}
                alt="Minimalist enterprise software conference room with glass partitions and natural light"
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[360px]"
                fallbackLabel="AZIWA INFOSYSTEMS Engineering Studio"
                className="border border-line rounded-lg"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Featured Products & Platforms */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-28">
          <SectionHeader
            align="split"
            eyebrow="Featured Products"
            title="Modular product platforms built for expansion"
            description="Reusable product slots reflecting AZIWA INFOSYSTEMS’ documented application domains. Official product titles and branding can be updated directly as assets are finalized."
            action={
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-burgundy hover:text-burgundy-deep whitespace-nowrap"
              >
                View all products
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {PRODUCTS.slice(0, 2).map((product, idx) => (
              <Reveal key={product.slug} delay={idx * 0.06}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Solutions & Technology Capabilities */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-28">
          <SectionHeader
            align="split"
            eyebrow="Solutions & Capabilities"
            title="Engineering capabilities across the software lifecycle"
            description="Core services spanning application engineering, mobile systems, process design, database integration, analytics, and retail solutions."
            action={
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-burgundy hover:text-burgundy-deep whitespace-nowrap"
              >
                Explore all solutions
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-10 divide-y divide-line border-b border-line">
            {SOLUTIONS.map((solution) => (
              <div
                key={solution.index}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-start md:gap-8"
              >
                <div className="md:col-span-1 text-[13px] font-mono tabular-nums text-burgundy font-medium pt-1">
                  {solution.index}
                </div>
                <div className="md:col-span-4 space-y-1">
                  <p className="text-[12px] text-ink-subtle">{solution.category}</p>
                  <h3 className="font-display text-[19px] font-semibold leading-snug text-charcoal">
                    {solution.title}
                  </h3>
                </div>
                <div className="md:col-span-7">
                  <p className="text-[15px] leading-relaxed text-charcoal-muted max-w-[65ch]">
                    {solution.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose AZIWA INFOSYSTEMS */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-[13px] font-medium text-burgundy">Why Choose Us</p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-charcoal">
                Disciplined execution without unnecessary noise
              </h2>
              <p className="text-[15px] leading-relaxed text-charcoal-muted">
                We focus on durable engineering choices, clear documentation, and practical
                outcomes that support everyday operations.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <Reveal key={item.index} className="border-t border-line pt-6 space-y-2.5">
                  <span className="font-mono text-[12px] tabular-nums text-burgundy font-medium">
                    {item.index}
                  </span>
                  <h3 className="font-display text-[18px] font-semibold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-charcoal-muted">
                    {item.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Industry Solutions */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-28">
          <SectionHeader
            align="split"
            eyebrow="Industry Focus"
            title="Solutions aligned to operational sectors"
            description="Domain focus shaped by documented work across supply chain, retail, telecom, and hospitality environments."
            action={
              <Link
                to="/industries"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-burgundy hover:text-burgundy-deep whitespace-nowrap"
              >
                Explore industries
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {INDUSTRIES.slice(0, 2).map((ind) => (
              <article
                key={ind.index}
                className="flex h-full flex-col border border-line bg-white rounded-lg overflow-hidden"
              >
                {ind.image && (
                  <CorporateImage
                    src={ind.image}
                    alt={ind.imageAlt || ind.name}
                    aspectClass="aspect-[16/10]"
                    className="border-b border-line"
                  />
                )}
                <div className="flex flex-1 flex-col p-7 lg:p-8 space-y-3">
                  <span className="font-mono text-[12px] tabular-nums text-burgundy font-medium">
                    {ind.index}
                  </span>
                  <h3 className="font-display text-[21px] font-semibold text-charcoal">
                    {ind.name}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-charcoal-muted">
                    {ind.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {INDUSTRIES.slice(2, 4).map((ind) => (
              <article
                key={ind.index}
                className="border border-line bg-surface/60 rounded-lg p-7 lg:p-8 space-y-3"
              >
                <span className="font-mono text-[12px] tabular-nums text-burgundy font-medium">
                  {ind.index}
                </span>
                <h3 className="font-display text-[20px] font-semibold text-charcoal">
                  {ind.name}
                </h3>
                <p className="text-[15px] leading-relaxed text-charcoal-muted">
                  {ind.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Technology Overview */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <CorporateImage
                src={ASSETS.solutionsData}
                alt="Architectural still life representing layered enterprise data and software systems"
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[340px]"
                className="border border-line rounded-lg"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-7">
              <div className="space-y-3">
                <p className="text-[13px] font-medium text-burgundy">
                  Technology &amp; Engineering
                </p>
                <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-charcoal">
                  Reliable foundations across web, mobile, data, and cloud
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-line pt-6">
                {TECHNOLOGY_GROUPS.map((group) => (
                  <div key={group.index} className="space-y-1.5">
                    <h3 className="font-display text-[16px] font-semibold text-charcoal">
                      {group.domain}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-charcoal-muted">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  to="/technology"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-burgundy hover:text-burgundy-deep"
                >
                  View technology overview
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Verified Client References Note */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
          <div className="rounded-xl border border-line bg-surface/60 p-8 lg:p-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-[13px] font-medium text-burgundy">
                Client References
              </p>
              <h2 className="font-display text-[24px] font-semibold tracking-[-0.015em] text-charcoal">
                Verified client stories are published with partner approval
              </h2>
              <p className="text-[15px] leading-relaxed text-charcoal-muted">
                Client testimonials and case studies will be added here once formally
                verified and approved for public release. Direct references can be
                requested during project discovery.
              </p>
            </div>
            <Link
              to="/contact?subject=Client%20Reference%20Enquiry"
              className="inline-flex items-center justify-center rounded-[4px] border border-charcoal/25 bg-white px-5 py-2.5 text-[14px] font-medium text-charcoal transition-colors hover:border-charcoal whitespace-nowrap shrink-0"
            >
              Request References
            </Link>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
