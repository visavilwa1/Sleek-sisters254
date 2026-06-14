import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CartPageClient } from "./CartPageClient";

export const metadata: Metadata = {
  title: "Shopping Bag",
  description: "Review the items in your Sleek Sisters shopping bag.",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <section aria-labelledby="cart-heading" className="py-10 md:py-14">
      <Container size="lg">
        <h1
          id="cart-heading"
          className="font-serif text-3xl text-[var(--color-charcoal-900)] mb-8"
        >
          Your Bag
        </h1>
        <CartPageClient />
      </Container>
    </section>
  );
}
