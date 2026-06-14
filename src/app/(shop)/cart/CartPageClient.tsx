"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { Button } from "@/components/ui/Button";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";

export function CartPageClient() {
  const items = useCartStore((s) => s.items);

  if (items.length === 0) {
    return (
      <div className="space-y-16">
        <div className="flex flex-col items-center justify-center gap-5 py-16 text-center">
          <div className="h-20 w-20 rounded-full bg-[var(--color-blush-50)] flex items-center justify-center">
            <ShoppingBag size={32} className="text-[var(--color-blush-400)]" />
          </div>
          <div>
            <p className="font-serif text-2xl text-[var(--color-charcoal-700)] mb-2">
              Your bag is empty
            </p>
            <p className="text-sm text-[var(--color-muted)] max-w-xs mx-auto">
              Looks like you haven't added anything yet. Explore our collections and treat yourself!
            </p>
          </div>
          <Button asChild size="lg">
            <Link href="/products">Start Shopping</Link>
          </Button>
        </div>

        {/* Suggest products */}
        <div className="border-t border-[var(--color-border)] pt-10">
          <FeaturedProducts />
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
      {/* Items list */}
      <div className="lg:col-span-2">
        <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-soft px-5 divide-y divide-[var(--color-border)]">
          {items.map((item) => (
            <CartItem key={item.product.id} item={item} />
          ))}
        </div>

        {/* Continue shopping */}
        <Link
          href="/products"
          className="inline-flex items-center gap-2 mt-4 text-sm text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
        >
          ← Continue Shopping
        </Link>
      </div>

      {/* Summary */}
      <div>
        <CartSummary />
      </div>
    </div>
  );
}
