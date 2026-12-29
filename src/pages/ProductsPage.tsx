import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Check, ShieldCheck, Smartphone, Workflow } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { CorporateImage } from '../components/CorporateImage';
import { ContactCTA } from '../components/ContactCTA';
import { PRODUCTS } from '../data/siteData';

const ALL_CATEGORY = 'All';

function ProductVisualCard({ index }: { index: number }) {
  const icons = [BarChart3, ShieldCheck, Workflow, Smartphone];
  const Icon = icons[index % icons.length];
  const labels = [
    'Executive Reporting Layout',
    'Billing & Store Operations',
    'Workflow Approval Pipeline',
    'Mobile Survey Sync',
  ];

  return (
    <div className="relative flex h-full min-h-[280px] flex-col items-center justify-center overflow-hidden rounded-xl border border-line bg-[#F6F7F9] p-10">
      <div className="relative z-10 w-full max-w-[300px] rounded-xl border border-line bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-burgundy-soft text-burgundy">
            <Icon className="h-5 w-5" strokeWidth={1.8} />
          </div>
          <div>
            <p className="font-display text-[14px] font-semibold text-charcoal">
              {labels[index % labels.length]}
            </p>
            <p className="text-[12px] text-ink-subtle">Module illustration</p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="h-2.5 w-3/4 rounded-full bg-surface-alt" />
          <div className="h-2.5 w-full rounded-full bg-surface" />
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="h-12 rounded-md bg-surface" />
            <div className="h-12 rounded-md bg-burgundy-soft border border-burgundy/15" />
            <div className="h-12 rounded-md bg-surface" />
          </div>
          <div className="pt-2 flex items-center justify-between text-[11px] text-ink-subtle">
            <span>Product slot</span>
            <span className="text-burgundy font-medium">Configurable</span>
          </div>
        </div>
      </div>
      {/* Subtle architectural concentric ring behind the floating showcase card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[290px] w-[290px] rounded-full border border-line/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[380px] w-[380px] rounded-full border border-line/45"
      />
    </div>
  );
}

export function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_CATEGORY);

  const categories = [ALL_CATEGORY, ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];

  const visibleProducts =
    selectedCategory === ALL_CATEGORY
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === selectedCategory);

  const spotlight = PRODUCTS[0];

  return (
    <>
      <PageMeta
        title="Products"
        description="Explore AZIWA INFOSYSTEMS’ modular software product catalog spanning analytics dashboards, retail operations, business process engineering, and mobile field applications."
        path="/products"
      />

      {/* Clean Studio Spotlight Hero matching the Products reference panel */}
      <section className="border-b border-line bg-[#F6F7F9]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[13px] font-medium text-burgundy">
                AZIWA Product Suite
              </p>
              <h1 className="font-display text-[clamp(2.2rem,3.8vw,3.3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-charcoal">
                Product-focused software built for clarity
              </h1>
              <p className="text-[16px] leading-[1.65] text-charcoal-muted max-w-[54ch]">
                Structured product platforms reflecting AZIWA INFOSYSTEMS’ documented
                analytics, retail, process engineering, and mobile capabilities. Ready to
                be updated with official product titles and logos as finalized.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to={`/products/${spotlight.slug}`}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-burgundy px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-burgundy-deep whitespace-nowrap"
                >
                  Explore Featured Module
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact?subject=Product%20Enquiry"
                  className="inline-flex items-center justify-center rounded-[4px] border border-charcoal/20 bg-white px-5 py-3 text-[14px] font-medium text-charcoal transition-colors hover:border-charcoal whitespace-nowrap"
                >
                  Request Details
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              {spotlight.image && (
                <div className="overflow-hidden rounded-xl border border-line bg-white p-3 shadow-xs">
                  <CorporateImage
                    src={spotlight.image}
                    alt={spotlight.imageAlt || spotlight.name}
                    aspectClass="aspect-[16/10]"
                    className="rounded-lg"
                    eager
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Filter Bar + Alternating Studio Showcase Rows */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-24">
          <div className="flex flex-col gap-4 border-b border-line pb-8 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Filter products by category"
              className="flex flex-wrap items-center gap-1 rounded-md border border-line bg-surface p-1"
            >
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-[4px] px-3.5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-white text-charcoal shadow-xs'
                        : 'text-charcoal-muted hover:text-charcoal'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p className="text-[13px] text-ink-subtle tabular-nums">
              Showing {visibleProducts.length} of {PRODUCTS.length} product slots
            </p>
          </div>

          <div className="mt-16 space-y-24">
            {visibleProducts.map((product, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={product.slug}
                  className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
                >
                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      reversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2 text-[12px] font-mono tabular-nums text-ink-subtle">
                      <span className="font-medium text-burgundy">{product.code}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans">{product.category}</span>
                    </div>

                    <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.2rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-charcoal">
                      {product.name}
                    </h2>

                    <p className="text-[15px] leading-[1.7] text-charcoal-muted max-w-[58ch]">
                      {product.summary}
                    </p>

                    <ul className="space-y-2.5 pt-1">
                      {product.features.slice(0, 3).map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-[14px] text-charcoal"
                        >
                          <Check
                            className="h-4 w-4 text-burgundy shrink-0 mt-0.5"
                            strokeWidth={2.2}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="text-[12px] text-ink-subtle pt-1">
                      {product.statusNote}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <Link
                        to={`/products/${product.slug}`}
                        className="inline-flex items-center gap-2 rounded-[4px] bg-burgundy px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-burgundy-deep whitespace-nowrap"
                      >
                        View details
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/contact?subject=${encodeURIComponent(
                          `Product Enquiry: ${product.name}`
                        )}`}
                        className="text-[14px] font-medium text-charcoal hover:text-burgundy transition-colors whitespace-nowrap"
                      >
                        Make an enquiry
                      </Link>
                    </div>
                  </div>

                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                    {product.image ? (
                      <div className="overflow-hidden rounded-xl border border-line bg-[#F6F7F9] p-3">
                        <CorporateImage
                          src={product.image}
                          alt={product.imageAlt || product.name}
                          aspectClass="aspect-[4/3]"
                          className="rounded-lg"
                        />
                      </div>
                    ) : (
                      <ProductVisualCard index={idx} />
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-20 rounded-xl border border-line bg-surface/70 p-7 lg:p-8 text-[14px] leading-relaxed text-charcoal-muted">
            <span className="font-semibold text-charcoal">Catalog transparency note:</span>{' '}
            No fictional commercial product names or unverified specifications are published
            on this site. Each entry maps to a documented offering area of AZIWA
            INFOSYSTEMS and can be updated centrally with official product branding,
            screenshots, and technical datasheets upon approval.
          </div>
        </div>
      </section>

      <ContactCTA
        title="Need a product walkthrough or specification?"
        description="Contact our team with your operational requirements to request a discussion or align a custom module."
        primaryLabel="Request Product Info"
      />
    </>
  );
}
