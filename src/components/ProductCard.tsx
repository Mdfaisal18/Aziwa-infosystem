import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ProductItem } from '../data/siteData';
import { CorporateImage } from './CorporateImage';

interface ProductCardProps {
  product: ProductItem;
  compact?: boolean;
}

/**
 * Reusable corporate product card.
 * Designed so new products can be added via src/data/siteData.ts without UI changes.
 */
export function ProductCard({ product, compact = false }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col border border-line bg-white transition-colors duration-200 hover:border-charcoal/30">
      {!compact && product.image && (
        <div className="border-b border-line overflow-hidden">
          <CorporateImage
            src={product.image}
            alt={product.imageAlt || product.name}
            aspectClass="aspect-[16/10]"
            fallbackLabel={product.name}
            className="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-7 lg:p-8">
        <div className="flex items-center gap-2 text-[12px] text-ink-subtle font-mono tabular-nums mb-4">
          <span className="text-burgundy font-medium">{product.code}</span>
          <span aria-hidden="true">·</span>
          <span className="font-sans">{product.category}</span>
        </div>

        <h3 className="font-display text-[21px] font-semibold leading-[1.25] tracking-[-0.015em] text-charcoal mb-3">
          {product.name}
        </h3>

        <p className="text-[15px] leading-relaxed text-charcoal-muted mb-5">
          {product.summary}
        </p>

        <p className="text-[12px] text-ink-subtle mb-6">
          {product.statusNote}
        </p>

        <div className="mt-auto pt-5 border-t border-line flex items-center justify-between gap-4">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-charcoal transition-colors hover:text-burgundy whitespace-nowrap"
          >
            View details
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <Link
            to={`/contact?subject=${encodeURIComponent(`Product Enquiry: ${product.name}`)}`}
            className="text-[13px] font-medium text-burgundy transition-colors hover:text-burgundy-deep whitespace-nowrap"
          >
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}
