import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/products/ProductCard";
import { PRODUCTS } from "@/data/products";
import { SearchForm } from "./SearchForm";

export const metadata: Metadata = {
  title: "Search | Sleek Sisters 254",
  description: "Search the Sleek Sisters product catalogue.",
  robots: { index: false, follow: false },
};

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const query = q?.trim().toLowerCase() ?? "";

  const results = query
    ? PRODUCTS.filter(
        (p) =>
          p.is_active &&
          (p.name.toLowerCase().includes(query) ||
            p.short_description?.toLowerCase().includes(query) ||
            p.description?.toLowerCase().includes(query) ||
            p.tags.some((t) => t.toLowerCase().includes(query))),
      )
    : [];

  return (
    <section aria-labelledby="search-heading" className="py-12 md:py-16">
      <Container>
        <h1
          id="search-heading"
          className="font-serif text-3xl text-[var(--color-charcoal-900)] mb-6"
        >
          {query ? `Results for "${q}"` : "Search"}
        </h1>

        <SearchForm defaultValue={q} />

        {query && (
          <p className="text-sm text-[var(--color-muted)] mb-6">
            {results.length === 0
              ? `No products found for "${q}"`
              : `${results.length} product${results.length !== 1 ? "s" : ""} found`}
          </p>
        )}

        {results.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {!query && (
          <p className="text-[var(--color-muted)]">
            Type a product name, ingredient, or category to find what you&apos;re looking for.
          </p>
        )}
      </Container>
    </section>
  );
}
