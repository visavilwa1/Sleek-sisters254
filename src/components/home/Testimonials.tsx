import { Container } from "@/components/ui/Container";
import { StarRating } from "@/components/ui/StarRating";
import { TESTIMONIALS } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="py-16 md:py-24 bg-gradient-brand"
    >
      <Container>
        <div className="text-center mb-12">
          <p className="text-[var(--color-gold-500)] text-xs uppercase tracking-[0.3em] mb-2">
            Real Sisters, Real Results
          </p>
          <h2
            id="testimonials-heading"
            className="font-serif text-3xl md:text-4xl text-[var(--color-charcoal-900)]"
          >
            What our community says
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.id}
              className="rounded-[var(--radius-xl)] bg-[var(--color-surface)] border border-[var(--color-border)] shadow-soft p-6 flex flex-col gap-4 hover-lift"
            >
              {/* Stars */}
              <StarRating rating={t.rating} size="sm" />

              {/* Quote */}
              <blockquote className="text-sm text-[var(--color-charcoal-600)] leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </blockquote>

              {/* Product tag */}
              <p className="text-xs font-medium text-[var(--color-gold-600)] bg-[var(--color-gold-50)] border border-[var(--color-gold-200)] rounded-full px-3 py-1 w-fit">
                {t.product}
              </p>

              {/* Author */}
              <footer className="flex items-center gap-3 pt-2 border-t border-[var(--color-border)]">
                <div className="h-9 w-9 rounded-full bg-[var(--color-blush-100)] flex items-center justify-center text-xs font-semibold text-[var(--color-blush-700)] flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--color-charcoal-900)]">
                    {t.author}
                  </p>
                  <p className="text-xs text-[var(--color-muted)]">{t.location}</p>
                </div>
                {/* Verified */}
                <span className="ml-auto text-[10px] text-green-600 font-medium flex items-center gap-0.5">
                  ✓ Verified
                </span>
              </footer>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
