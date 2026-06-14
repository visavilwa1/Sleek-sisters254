import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { getBestSellers } from "@/data/products";
import { formatPrice, getProductImage } from "@/lib/utils";
import { AddToCartButton } from "@/components/products/AddToCartButton";

export function BestSellers() {
  const products = getBestSellers().slice(0, 3);

  return (
    <section
      aria-labelledby="bestsellers-heading"
      className="py-16 md:py-24 bg-[var(--color-charcoal-900)]"
    >
      <Container>
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[var(--color-gold-400)] text-xs uppercase tracking-[0.4em] mb-2">
            ✦ Community Favourites ✦
          </p>
          <h2
            id="bestsellers-heading"
            className="font-serif text-3xl md:text-4xl text-white"
          >
            Best Sellers
          </h2>
          <p className="text-[var(--color-charcoal-300)] text-sm mt-3 max-w-sm mx-auto">
            The products our sisters can&apos;t stop re-ordering.
          </p>
        </div>

        {/* Product list */}
        <div className="flex flex-col gap-4 max-w-2xl mx-auto">
          {products.map((product, i) => (
            <div
              key={product.id}
              className="flex items-center gap-4 rounded-[var(--radius-lg)] bg-[var(--color-charcoal-800)] border border-[var(--color-charcoal-700)] p-4 hover-lift"
            >
              {/* Rank */}
              <span className="text-2xl font-serif text-[var(--color-gold-400)] w-8 text-center flex-shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Image */}
              <Link href={`/products/${product.slug}`} className="relative h-16 w-16 flex-shrink-0 rounded-[var(--radius-md)] overflow-hidden">
                <Image
                  src={getProductImage(product.images)}
                  alt={product.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </Link>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <Link href={`/products/${product.slug}`}>
                  <h3 className="font-serif text-white text-sm leading-tight hover:text-[var(--color-gold-300)] transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                </Link>
                <div className="flex items-center gap-2 mt-1">
                  <StarRating rating={4.9} size="sm" />
                  <span className="text-xs text-[var(--color-charcoal-400)]">4.9</span>
                  <Badge variant="gold" className="text-[10px]">Best Seller</Badge>
                </div>
              </div>

              {/* Price + Add */}
              <div className="flex flex-col items-end gap-2 flex-shrink-0">
                <span className="font-semibold text-white text-sm">
                  {formatPrice(product.price)}
                </span>
                <AddToCartButton product={product} size="sm" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/products?sort=featured"
            className="inline-flex items-center gap-2 text-[var(--color-gold-400)] text-sm font-medium hover:text-[var(--color-gold-300)] transition-colors underline-gold"
          >
            See all bestsellers →
          </Link>
        </div>
      </Container>
    </section>
  );
}
