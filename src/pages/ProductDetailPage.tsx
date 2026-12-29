import { Link, useParams } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { ContactCTA } from '../components/ContactCTA';
import { Photo } from '../components/Photo';
import { ProductScreen } from '../components/ProductScreen';
import { PRODUCTS } from '../data/siteData';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return (
      <>
        <PageMeta title="Product not found" description="This product page does not exist." path={`/products/${slug || ''}`} />
        <section className="wrap py-28">
          <h1 className="type-title">We could not find that product</h1>
          <p className="type-lead mt-4 text-ink-muted">The link may be out of date.</p>
          <Link to="/products" className="btn btn-primary mt-8">
            View all products
          </Link>
        </section>
      </>
    );
  }

  const enquiry = `/contact?subject=${encodeURIComponent(`Product enquiry: ${product.name}`)}`;
  const others = PRODUCTS.filter((p) => p.slug !== product.slug);

  return (
    <>
      <PageMeta title={product.name} description={product.summary} path={`/products/${product.slug}`} />

      <section className="bg-surface">
        <div className="wrap grid items-center gap-12 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="lg:col-span-6">
            <Link to="/products" className="inline-block py-2 underline underline-offset-4">
              All products
            </Link>
            <h1 className="type-hero mt-4 !text-[clamp(2.1rem,3.5vw,3.2rem)]">{product.name}</h1>
            <p className="type-lead mt-6 max-w-[52ch] text-ink-muted">{product.overview}</p>
            <Link to={enquiry} className="btn btn-primary mt-8">
              Ask about this product
            </Link>
          </div>
          <div className="lg:col-span-6">
            <ProductScreen slug={product.slug} name={product.name} />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap grid gap-14 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-7">
            <Photo name={product.photo} sizes="(min-width: 1024px) 55vw, 92vw" className="!aspect-[16/9]" />
            <h2 className="type-title mt-12">What it does</h2>
            <ul className="mt-8">
              {product.features.map((feature) => (
                <li key={feature} className="type-heading border-t border-line py-5 !font-medium">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-12 lg:col-span-5">
            {[
              { title: 'Why teams use it', items: product.benefits },
              { title: 'Where it fits', items: product.useCases },
            ].map((block) => (
              <div key={block.title} className="rounded-xl bg-surface p-7 lg:p-9">
                <h2 className="type-heading">{block.title}</h2>
                <ul className="mt-5 space-y-3">
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="wrap py-16 lg:py-20">
          <h2 className="type-heading">Works alongside</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  to={`/products/${other.slug}`}
                  className="flex h-full min-h-32 flex-col justify-between gap-6 rounded-lg bg-white p-6 transition-colors hover:bg-primary hover:text-white"
                >
                  <span className="text-[15px]">{other.category}</span>
                  <span className="text-xl font-semibold leading-tight tracking-[-0.015em]">{other.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCTA
        title="See it with your own workflow in mind"
        description="Tell us how your team works today and we will walk you through the product."
        primaryLabel="Request a walkthrough"
        primaryTo={enquiry}
      />
    </>
  );
}
