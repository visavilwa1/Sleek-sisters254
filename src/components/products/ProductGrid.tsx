import { ProductCard } from "./ProductCard";
import type { Product } from "@/types";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
        <ShoppingBag size={48} className="text-[var(--color-blush-300)]" />
        <p className="font-serif text-2xl text-[var(--color-charcoal-700)]">
          No products found
        </p>
        <p className="text-sm text-[var(--color-muted)]">
          Try a different search or{" "}
          <Link href="/products" className="text-[var(--color-primary)] underline">
            browse all products
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
