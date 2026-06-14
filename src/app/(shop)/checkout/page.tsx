import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your Sleek Sisters order securely.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="min-h-dvh bg-[var(--color-ivory-100)]">
      {/* Minimal checkout header */}
      <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-4">
        <Container>
          <div className="flex items-center justify-between">
            <Logo size="sm" />
            <div className="flex items-center gap-1.5 text-xs text-[var(--color-muted)]">
              <span>🔒</span>
              <span>Secure Checkout</span>
            </div>
          </div>
        </Container>
      </header>

      <main className="py-10 md:py-14">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="rounded-[var(--radius-xl)] bg-[var(--color-surface)] border border-[var(--color-border)] shadow-soft p-6 md:p-8">
                <CheckoutForm />
              </div>
            </div>

            {/* Order summary */}
            <div>
              <OrderSummary />
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}
