import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Input } from "@/components/ui/Input";
import { Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the Sleek Sisters product catalogue.",
  robots: { index: false, follow: false },
};

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

/**
 * Search results page.
 * TODO: Implement full-text search via Supabase `fts` or pg_trgm.
 */
export default async function SearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams;

  return (
    <section aria-labelledby="search-heading" className="py-12 md:py-16">
      <Container>
        <h1
          id="search-heading"
          className="font-serif text-3xl text-[var(--color-charcoal-900)] mb-6"
        >
          {q ? `Results for "${q}"` : "Search"}
        </h1>

        <div className="max-w-xl mb-10">
          <Input
            defaultValue={q}
            placeholder="Search products, collections…"
            leftIcon={<Search size={16} />}
          />
        </div>

        {q ? (
          <p className="text-[var(--color-muted)]">
            Search functionality coming soon. Check back shortly!
          </p>
        ) : (
          <p className="text-[var(--color-muted)]">
            Start typing to find your next favourite product.
          </p>
        )}
      </Container>
    </section>
  );
}
