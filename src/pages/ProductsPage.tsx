import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { ContactCTA } from '../components/ContactCTA';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ProductScreen } from '../components/ProductScreen';
import { PRODUCTS } from '../data/siteData';

const STAGES = ['bg-surface-alt'];

export function ProductsPage() {
  return (
    <>
      <PageMeta
        title="Products"
        description="Software products from AZIWA INFOSYSTEMS: analytics dashboards, retail billing, workflow and mobile field applications."
        path="/products"
      />
      <PageHero
        title="Products for the work that runs your business"
        lead="Analytics, retail, workflow and field operations. Start with one and connect the others when you need them."
      />

      <div className="bg-white">
        {PRODUCTS.map((product, i) => (
          <article key={product.slug} className="wrap grid items-center gap-8 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
            <div
              className={`flex min-h-[440px] items-center overflow-hidden rounded-xl p-5 sm:p-10 lg:col-span-7 lg:min-h-[580px] ${
                STAGES[i % STAGES.length]
              } ${i % 2 ? 'lg:order-2' : ''}`}
            >
              <Reveal className="w-full">
                <ProductScreen slug={product.slug} name={product.name} />
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <h2 className="type-title no-mark !text-[clamp(1.75rem,2.8vw,2.5rem)]">{product.name}</h2>
              <p className="type-lead mt-5 text-ink-muted">{product.summary}</p>
              <ul className="mt-6 space-y-3">
                {product.features.slice(0, 3).map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link to={`/products/${product.slug}`} className="btn btn-primary">
                  View product
                </Link>
                <Link
                  to={`/contact?subject=${encodeURIComponent(`Product enquiry: ${product.name}`)}`}
                  className="text-link"
                >
                  Ask about it
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="h-12 bg-white" />
      <ContactCTA
        title="See a product with your own workflow in mind"
        description="Tell us how your team works today and we will walk you through the closest fit."
        primaryLabel="Request a walkthrough"
        primaryTo="/contact?subject=Product%20walkthrough"
      />
    </>
  );
}
