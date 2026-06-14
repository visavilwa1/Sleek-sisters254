import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-hero min-h-[90dvh] flex items-center"
    >
      {/* Decorative rings */}
      <span aria-hidden className="pointer-events-none absolute -top-32 -right-32 h-[560px] w-[560px] rounded-full border border-[var(--color-gold-200)] opacity-30" />
      <span aria-hidden className="pointer-events-none absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full border border-[var(--color-blush-200)] opacity-30" />
      <span aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[700px] rounded-full border border-[var(--color-ivory-300)] opacity-20" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16 lg:py-24">
          {/* Copy */}
          <div className="text-center lg:text-left space-y-6 order-2 lg:order-1">
            <p className="text-[var(--color-gold-500)] text-xs uppercase tracking-[0.45em] animate-fade-in font-sans">
              ✦ Luxury Beauty & Skincare ✦
            </p>

            <h1
              id="hero-heading"
              className="font-serif font-light text-5xl sm:text-6xl lg:text-7xl text-[var(--color-charcoal-900)] leading-[1.05] animate-slide-up"
              style={{ animationDelay: "100ms" }}
            >
              Glow with
              <span className="block italic text-gradient-blush">
                Intention.
              </span>
            </h1>

            <p
              className="text-[var(--color-charcoal-500)] text-lg leading-relaxed max-w-md mx-auto lg:mx-0 animate-slide-up"
              style={{ animationDelay: "200ms" }}
            >
              Clean, luxurious beauty rooted in African botanicals and elevated
              by science — crafted for the modern woman who demands more.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start animate-slide-up"
              style={{ animationDelay: "300ms" }}
            >
              <Button asChild size="xl">
                <Link href="/products">Shop the Collection</Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link href="/about">Our Story</Link>
              </Button>
            </div>

            {/* Social proof */}
            <div
              className="flex items-center gap-4 justify-center lg:justify-start animate-fade-in pt-2"
              style={{ animationDelay: "450ms" }}
            >
              <div className="flex -space-x-2">
                {["AW", "FK", "NJ", "SO"].map((initials) => (
                  <div
                    key={initials}
                    className="h-8 w-8 rounded-full bg-[var(--color-blush-200)] border-2 border-white flex items-center justify-center text-[10px] font-semibold text-[var(--color-blush-700)]"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--color-charcoal-900)]">
                  4.9 ★ from 500+ happy sisters
                </p>
                <p className="text-xs text-[var(--color-muted)]">across Kenya</p>
              </div>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative order-1 lg:order-2 flex justify-center">
            <div className="relative w-72 h-96 sm:w-80 sm:h-[420px] lg:w-96 lg:h-[500px]">
              {/* Background blob */}
              <div className="absolute inset-0 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] bg-gradient-to-br from-[var(--color-blush-100)] to-[var(--color-gold-100)] animate-scale-in" />
              <div className="relative h-full w-full rounded-[60%_40%_30%_70%/60%_30%_70%_40%] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
                  alt="Sleek Sisters hero product"
                  fill
                  priority
                  sizes="(max-width: 1024px) 320px, 384px"
                  className="object-cover"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-[var(--radius-lg)] shadow-luxury p-3 flex items-center gap-3 animate-slide-up" style={{ animationDelay: "500ms" }}>
                <div className="h-10 w-10 rounded-full bg-[var(--color-gold-100)] flex items-center justify-center text-lg">✨</div>
                <div>
                  <p className="text-xs font-semibold text-[var(--color-charcoal-900)]">100% Natural</p>
                  <p className="text-[10px] text-[var(--color-muted)]">Zero nasties, ever</p>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -top-2 -right-4 bg-[var(--color-charcoal-900)] text-[var(--color-gold-300)] rounded-full px-3 py-1.5 text-xs font-medium animate-fade-in" style={{ animationDelay: "600ms" }}>
                🌿 Cruelty-free
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
