import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Learn about Sleek Sisters — our mission, values, and the women behind the brand.",
};

/**
 * About / Our Story page.
 * TODO: Populate with real brand story content and team photos.
 */
export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-hero py-20 md:py-28 text-center">
        <Container size="md">
          <p className="text-[var(--color-gold-500)] text-xs uppercase tracking-[0.3em] mb-3">
            Who We Are
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-[var(--color-charcoal-900)] mb-4">
            Born from a sisterhood
            <span className="block italic text-[var(--color-primary)]">of care</span>
          </h1>
          <p className="text-[var(--color-charcoal-500)] leading-relaxed max-w-lg mx-auto text-lg">
            Sleek Sisters was built on the belief that every woman deserves
            access to premium, honest beauty.
          </p>
        </Container>
      </section>

      {/* Story section */}
      <section aria-label="Our story" className="py-16 md:py-24">
        <Container size="md">
          <div className="prose prose-slate mx-auto max-w-2xl">
            <p className="font-serif text-xl text-[var(--color-charcoal-700)] leading-relaxed mb-6">
              Founded in Nairobi, Kenya, Sleek Sisters started as a conversation
              between friends who were tired of products that didn't honour
              African skin. We wanted luxury — but also honesty.
            </p>
            <p className="text-[var(--color-charcoal-500)] leading-relaxed mb-6">
              Every formula in our range is developed with dermatologists,
              ethically sourced from African botanicals, and rigorously tested.
              Clean labels, visible results. No compromises.
            </p>
            <p className="text-[var(--color-charcoal-500)] leading-relaxed">
              Today, Sleek Sisters is more than a brand — it&apos;s a growing
              community of women who choose to glow with intention.
            </p>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="bg-[var(--color-ivory-200)] py-16 md:py-24">
        <Container>
          <h2
            id="values-heading"
            className="font-serif text-3xl text-center text-[var(--color-charcoal-900)] mb-12"
          >
            What we stand for
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
              {
                icon: "🌿",
                title: "Clean Formulas",
                body: "Every ingredient earns its place. No fillers, no nasties — ever.",
              },
              {
                icon: "🌍",
                title: "Made in Africa",
                body: "Proudly Kenyan. Rooted in African heritage and botanical wisdom.",
              },
              {
                icon: "💛",
                title: "Community First",
                body: "We invest in the women who make and use our products.",
              },
            ].map(({ icon, title, body }) => (
              <div key={title} className="space-y-3">
                <span className="text-4xl">{icon}</span>
                <h3 className="font-serif text-xl text-[var(--color-charcoal-900)]">{title}</h3>
                <p className="text-sm text-[var(--color-charcoal-500)] leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <Container size="sm">
          <h2 className="font-serif text-2xl text-[var(--color-charcoal-900)] mb-4">
            Ready to glow?
          </h2>
          <Button asChild size="lg">
            <Link href="/products">Shop Now</Link>
          </Button>
        </Container>
      </section>
    </>
  );
}
