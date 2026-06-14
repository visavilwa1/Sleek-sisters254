import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore our curated skincare collections — each crafted to address specific beauty needs.",
};

/**
 * Collections index page.
 * TODO: Fetch collections from Supabase and render CollectionGrid.
 */
export default function CollectionsPage() {
  return (
    <section aria-labelledby="collections-heading" className="py-12 md:py-16">
      <Container>
        <div className="mb-10 text-center">
          <p className="text-[var(--color-gold-500)] text-xs uppercase tracking-[0.3em] mb-2">
            Curated for You
          </p>
          <h1
            id="collections-heading"
            className="font-serif text-4xl text-[var(--color-charcoal-900)]"
          >
            Collections
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[4/3] w-full rounded-[var(--radius-xl)]" />
          ))}
        </div>
      </Container>
    </section>
  );
}
