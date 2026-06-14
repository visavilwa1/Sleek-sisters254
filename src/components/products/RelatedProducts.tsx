import { ProductCard } from "./ProductCard";
import type { Product } from "@/types";

interface RelatedProductsProps {
  products: Product[];
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  if (!products.length) return null;

  return (
    <section aria-labelledby="related-heading" className="py-12 border-t border-[var(--color-border)]">
      <div className="mb-8 text-center">
        <p className="text-[var(--color-gold-500)] text-xs uppercase tracking-[0.3em] mb-1">
          You May Also Love
        </p>
        <h2
          id="related-heading"
          className="font-serif text-2xl text-[var(--color-charcoal-900)]"
        >
          Related Products
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
