import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Order Confirmed!",
  robots: { index: false, follow: false },
};

interface PageProps {
  searchParams: Promise<{ name?: string }>;
}

export default async function ConfirmationPage({ searchParams }: PageProps) {
  const { name } = await searchParams;
  const firstName = name ?? "Sister";
  const orderNumber = `SS-${Date.now().toString(36).toUpperCase()}`;

  return (
    <div className="min-h-dvh bg-gradient-brand flex flex-col">
      {/* Header */}
      <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-4">
        <Container>
          <Logo size="sm" />
        </Container>
      </header>

      <main className="flex-1 flex items-center justify-center py-16">
        <Container size="sm">
          <div className="text-center space-y-6 animate-scale-in">
            {/* Success icon */}
            <div className="mx-auto h-20 w-20 rounded-full bg-green-100 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="h-10 w-10 text-green-600" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>

            <div className="space-y-2">
              <p className="text-[var(--color-gold-500)] text-xs uppercase tracking-[0.3em]">
                Payment Successful
              </p>
              <h1 className="font-serif text-4xl text-[var(--color-charcoal-900)]">
                Thank you, {firstName}! ✨
              </h1>
              <p className="text-[var(--color-charcoal-500)] text-base">
                Your order has been confirmed and is being prepared with love.
              </p>
            </div>

            {/* Order details card */}
            <div className="rounded-[var(--radius-xl)] bg-[var(--color-surface)] border border-[var(--color-border)] shadow-soft p-6 text-left space-y-3">
              <div className="flex justify-between items-start text-sm">
                <span className="text-[var(--color-muted)]">Order number</span>
                <span className="font-semibold text-[var(--color-charcoal-900)] font-mono">
                  {orderNumber}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--color-muted)]">Estimated delivery</span>
                <span className="font-medium text-[var(--color-charcoal-900)]">2–3 business days</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--color-muted)]">Delivery updates</span>
                <span className="font-medium text-[var(--color-charcoal-900)]">via WhatsApp & Email</span>
              </div>
            </div>

            {/* What happens next */}
            <div className="rounded-[var(--radius-xl)] bg-[var(--color-charcoal-900)] p-6 text-left space-y-3">
              <p className="text-[var(--color-gold-400)] text-xs uppercase tracking-widest font-medium">
                What happens next?
              </p>
              {[
                { step: "1", text: "You'll receive an M-Pesa confirmation SMS shortly." },
                { step: "2", text: "Our team will prepare your order within 24 hours." },
                { step: "3", text: "A delivery agent will contact you on your provided number." },
                { step: "4", text: "Your products arrive in our signature Sleek Sisters packaging 💕" },
              ].map(({ step, text }) => (
                <div key={step} className="flex gap-3 text-sm">
                  <span className="h-5 w-5 rounded-full bg-[var(--color-charcoal-700)] text-[var(--color-gold-400)] text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    {step}
                  </span>
                  <span className="text-[var(--color-charcoal-300)]">{text}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button asChild size="lg" fullWidth>
                <Link href="/products">Continue Shopping</Link>
              </Button>
              <Button asChild size="lg" variant="outline" fullWidth>
                <Link href="/">Back to Home</Link>
              </Button>
            </div>

            <p className="text-xs text-[var(--color-muted)]">
              Questions? WhatsApp us at{" "}
              <a
                href="https://wa.me/254700000000"
                className="text-[var(--color-primary)] hover:underline"
              >
                +254 700 000 000
              </a>
            </p>
          </div>
        </Container>
      </main>
    </div>
  );
}
