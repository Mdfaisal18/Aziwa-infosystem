import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { CorporateImage } from '../components/CorporateImage';
import { ContactCTA } from '../components/ContactCTA';
import { PRODUCTS } from '../data/siteData';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return (
      <>
        <PageMeta
          title="Product Not Found"
          description="The requested product page could not be found."
          path={`/products/${slug || ''}`}
        />
        <section className="mx-auto max-w-[1280px] px-6 py-28 lg:px-10 text-center space-y-6">
          <h1 className="font-display text-[32px] font-semibold text-charcoal">
            Product entry not found
          </h1>
          <p className="text-[16px] text-charcoal-muted max-w-md mx-auto">
            The requested product URL does not match an active catalog entry.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-[4px] bg-burgundy px-5 py-2.5 text-[14px] font-medium text-white hover:bg-burgundy-deep"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>
        </section>
      </>
    );
  }

  return (
    <>
      <PageMeta
        title={product.name}
        description={product.summary}
        path={`/products/${product.slug}`}
      />

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-20">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-charcoal-muted hover:text-charcoal mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            All Products
          </Link>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-[13px] font-mono tabular-nums text-ink-subtle">
                <span className="text-burgundy font-medium">{product.code}</span>
                <span aria-hidden="true">·</span>
                <span className="font-sans">{product.category}</span>
              </div>
              <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-charcoal">
                {product.name}
              </h1>
              <p className="text-[17px] leading-[1.65] text-charcoal-muted max-w-[60ch]">
                {product.overview}
              </p>
              <p className="text-[13px] text-ink-subtle">{product.statusNote}</p>
              <div className="pt-3 flex flex-wrap gap-4">
                <Link
                  to={`/contact?subject=${encodeURIComponent(`Product Enquiry: ${product.name}`)}`}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-burgundy px-6 py-3 text-[15px] font-medium text-white hover:bg-burgundy-deep transition-colors"
                >
                  Enquire About This Product
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {product.image && (
              <div className="lg:col-span-5">
                <CorporateImage
                  src={product.image}
                  alt={product.imageAlt || product.name}
                  aspectClass="aspect-[4/3]"
                  className="border border-line"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="space-y-5">
              <h2 className="font-display text-[20px] font-semibold text-charcoal border-b border-line pb-3">
                Key Features
              </h2>
              <ul className="space-y-3.5 text-[15px] leading-relaxed text-charcoal-muted">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-burgundy shrink-0 mt-1" strokeWidth={2.2} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <h2 className="font-display text-[20px] font-semibold text-charcoal border-b border-line pb-3">
                Business Benefits
              </h2>
              <ul className="space-y-3.5 text-[15px] leading-relaxed text-charcoal-muted">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-burgundy shrink-0 mt-1" strokeWidth={2.2} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <h2 className="font-display text-[20px] font-semibold text-charcoal border-b border-line pb-3">
                Typical Use Cases
              </h2>
              <ul className="space-y-3.5 text-[15px] leading-relaxed text-charcoal-muted">
                {product.useCases.map((useCase) => (
                  <li key={useCase} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-burgundy shrink-0 mt-1" strokeWidth={2.2} />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 border border-line bg-surface/60 p-7 space-y-2">
            <h3 className="font-display text-[15px] font-semibold text-charcoal">
              Technical Specification Status
            </h3>
            <p className="text-[14px] leading-relaxed text-charcoal-muted">
              {product.technologyNote}
            </p>
          </div>
        </div>
      </section>

      <ContactCTA
        title={`Discuss ${product.name}`}
        description="Reach out for verified release documentation, deployment architecture, or a tailored walkthrough."
        primaryTo={`/contact?subject=${encodeURIComponent(`Product Enquiry: ${product.name}`)}`}
        primaryLabel="Contact Sales & Discovery"
      />
    </>
  );
}
