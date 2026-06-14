import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductFilters } from "@/components/products/ProductFilters";
import { Skeleton } from "@/components/ui/Skeleton";
import { PRODUCTS, filterAndSort } from "@/data/products";

export const metadata: Metadata = {
  title: "All Products",
  description:
    "Browse our full collection of luxurious skincare, body care, and hair care products crafted for the modern African woman.",
};

interface PageProps {
  searchParams: Promise<{
    category?: string;
    search?: string;
    sort?: string;
  }>;
}

function FiltersSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-10 w-full" />
      <div className="flex gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-8 w-20 rounded-full" />
        ))}
      </div>
    </div>
  );
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const products = filterAndSort(PRODUCTS, {
    category: params.category,
    search: params.search,
    sort: params.sort,
  });

  return (
    <section aria-labelledby="products-heading" className="py-10 md:py-14">
      <Container>
        {/* Header */}
        <div className="mb-8 text-center">
          <p className="text-[var(--color-gold-500)] text-xs uppercase tracking-[0.3em] mb-2">
            {params.category
              ? params.category.replace("-", " ")
              : "The Full Range"}
          </p>
          <h1
            id="products-heading"
            className="font-serif text-4xl text-[var(--color-charcoal-900)]"
          >
            {params.search
              ? `Search: "${params.search}"`
              : params.category
                ? params.category.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
                : "All Products"}
          </h1>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <Suspense fallback={<FiltersSkeleton />}>
            <ProductFilters totalCount={products.length} />
          </Suspense>
        </div>

        {/* Grid */}
        <ProductGrid products={products} />
      </Container>
    </section>
  );
}
