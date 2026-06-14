import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const name = slug.replace(/-/g, " ");
  return {
    title: name.charAt(0).toUpperCase() + name.slice(1),
    description: `Shop our ${name} collection — luxurious, clean beauty from Sleek Sisters.`,
  };
}

/**
 * Collection detail page showing filtered products.
 * TODO: Fetch collection + its products from Supabase.
 */
export default async function CollectionPage({ params }: PageProps) {
  const { slug } = await params;

  if (!slug) notFound();

  const name = slug.replace(/-/g, " ");

  return (
    <section aria-label={`${name} collection`} className="py-12 md:py-16">
      <Container>
        <div className="mb-10 text-center">
          <p className="text-[var(--color-gold-500)] text-xs uppercase tracking-[0.3em] mb-2">
            Collection
          </p>
          <h1 className="font-serif text-4xl text-[var(--color-charcoal-900)] capitalize">
            {name}
          </h1>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-[3/4] w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
