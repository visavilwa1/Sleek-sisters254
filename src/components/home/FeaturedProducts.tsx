import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/products/ProductCard";
import { getFeaturedProducts } from "@/data/products";

export function FeaturedProducts() {
  const products = getFeaturedProducts().slice(0, 4);

  return (
    <section aria-labelledby="featured-heading" className="py-16 md:py-24">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[var(--color-gold-500)] text-xs uppercase tracking-[0.3em] mb-2">
              Handpicked for You
            </p>
            <h2
              id="featured-heading"
              className="font-serif text-3xl md:text-4xl text-[var(--color-charcoal-900)]"
            >
              Featured Products
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium text-[var(--color-primary)] underline-gold shrink-0"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
