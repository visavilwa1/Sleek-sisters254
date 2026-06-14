import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CATEGORIES } from "@/data/products";

export function ShopCTA() {
  const icons: Record<string, string> = {
    skincare: "✨",
    "body-care": "🌿",
    "hair-care": "💫",
    "lip-care": "💋",
  };

  return (
    <section aria-labelledby="cta-heading" className="py-16 md:py-24 bg-[var(--color-ivory-200)]">
      <Container>
        {/* Categories */}
        <div className="text-center mb-12">
          <p className="text-[var(--color-gold-500)] text-xs uppercase tracking-[0.3em] mb-2">
            Shop by Category
          </p>
          <h2
            id="cta-heading"
            className="font-serif text-3xl md:text-4xl text-[var(--color-charcoal-900)] mb-8"
          >
            Find your ritual
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto mb-12">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="group flex flex-col items-center gap-3 rounded-[var(--radius-xl)] bg-[var(--color-surface)] border border-[var(--color-border)] p-6 shadow-soft hover:shadow-luxury hover:border-[var(--color-gold-300)] transition-all duration-300"
              >
                <span className="text-3xl">{icons[cat.slug] ?? "✦"}</span>
                <span className="text-sm font-medium text-[var(--color-charcoal-700)] group-hover:text-[var(--color-primary)] transition-colors">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Main CTA banner */}
        <div className="rounded-[var(--radius-xl)] bg-[var(--color-charcoal-900)] px-8 py-12 text-center relative overflow-hidden">
          {/* Decorative */}
          <span aria-hidden className="absolute top-0 right-0 text-[200px] leading-none font-serif text-[var(--color-charcoal-800)] select-none pointer-events-none">✦</span>

          <p className="text-[var(--color-gold-400)] text-xs uppercase tracking-[0.4em] mb-3">
            Limited Time Offer
          </p>
          <h3 className="font-serif text-3xl md:text-4xl text-white mb-3">
            Your first order is{" "}
            <span className="text-gradient-gold">10% off</span>
          </h3>
          <p className="text-[var(--color-charcoal-300)] text-sm mb-6 max-w-sm mx-auto">
            Use code <span className="text-[var(--color-gold-300)] font-semibold tracking-widest">SISTER10</span> at checkout. Free shipping on orders over KES 3,000.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link href="/products">Shop Now & Save</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
