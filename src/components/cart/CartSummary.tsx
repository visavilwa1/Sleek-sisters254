"use client";

import Link from "next/link";
import { useState } from "react";
import { Tag, ChevronRight } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";

const FREE_SHIPPING_THRESHOLD = 3000;

export function CartSummary() {
  const subtotal = useCartStore((s) => s.subtotal);
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState("");

  const discount = appliedCoupon === "SISTER10" ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 350;
  const total = subtotal - discount + shipping;
  const shippingRemaining = FREE_SHIPPING_THRESHOLD - subtotal;

  function applyCoupon() {
    if (coupon.toUpperCase() === "SISTER10") {
      setAppliedCoupon("SISTER10");
      setCouponError("");
      setCoupon("");
    } else {
      setCouponError("Invalid code. Try SISTER10 for 10% off!");
    }
  }

  return (
    <aside
      aria-label="Order summary"
      className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-soft p-6 space-y-5 sticky top-24"
    >
      <h2 className="font-serif text-xl text-[var(--color-charcoal-900)]">
        Order Summary
      </h2>

      {/* Free shipping progress */}
      {shippingRemaining > 0 ? (
        <div className="rounded-[var(--radius-md)] bg-[var(--color-blush-50)] border border-[var(--color-blush-200)] p-3 text-sm">
          <p className="text-[var(--color-blush-700)] font-medium">
            Add {formatPrice(shippingRemaining)} more for free shipping 🚚
          </p>
          <div className="mt-2 h-1.5 rounded-full bg-[var(--color-blush-200)]">
            <div
              className="h-full rounded-full bg-[var(--color-primary)] transition-all duration-500"
              style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="rounded-[var(--radius-md)] bg-green-50 border border-green-200 p-3 text-sm text-green-700 font-medium">
          🎉 You qualify for free shipping!
        </div>
      )}

      <Divider />

      {/* Line items */}
      <div className="space-y-2.5 text-sm">
        <div className="flex justify-between">
          <span className="text-[var(--color-muted)]">Subtotal</span>
          <span className="font-medium">{formatPrice(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Discount (SISTER10)</span>
            <span>-{formatPrice(discount)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-[var(--color-muted)]">Shipping</span>
          <span className={shipping === 0 ? "text-green-600 font-medium" : "font-medium"}>
            {shipping === 0 ? "Free" : formatPrice(shipping)}
          </span>
        </div>
      </div>

      <Divider />

      <div className="flex justify-between font-semibold text-base">
        <span>Total</span>
        <span className="text-[var(--color-charcoal-900)]">{formatPrice(total)}</span>
      </div>

      {/* Coupon */}
      {!appliedCoupon ? (
        <div className="space-y-1.5">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]" />
              <input
                value={coupon}
                onChange={(e) => { setCoupon(e.target.value); setCouponError(""); }}
                onKeyDown={(e) => e.key === "Enter" && applyCoupon()}
                placeholder="Promo code"
                className="w-full h-9 pl-8 pr-3 text-sm border border-[var(--color-border)] rounded-[var(--radius-md)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] bg-[var(--color-surface)]"
              />
            </div>
            <button
              onClick={applyCoupon}
              className="h-9 px-4 text-sm font-medium rounded-[var(--radius-md)] bg-[var(--color-ivory-200)] hover:bg-[var(--color-ivory-300)] text-[var(--color-charcoal-700)] transition-colors"
            >
              Apply
            </button>
          </div>
          {couponError && <p className="text-xs text-red-500">{couponError}</p>}
        </div>
      ) : (
        <div className="flex items-center justify-between text-sm text-green-600 bg-green-50 rounded-[var(--radius-md)] px-3 py-2">
          <span>✓ <strong>SISTER10</strong> applied — 10% off!</span>
          <button onClick={() => setAppliedCoupon(null)} className="text-[var(--color-muted)] hover:text-red-500 text-xs">Remove</button>
        </div>
      )}

      {/* CTA */}
      <Button asChild fullWidth size="lg">
        <Link href="/checkout">
          Checkout <ChevronRight size={16} />
        </Link>
      </Button>

      <Link
        href="/products"
        className="block text-center text-sm text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
      >
        ← Continue Shopping
      </Link>

      {/* Trust */}
      <div className="flex justify-center gap-4 text-xs text-[var(--color-muted)] pt-2 border-t border-[var(--color-border)]">
        <span>🔒 Secure Checkout</span>
        <span>🚚 Fast Delivery</span>
      </div>
    </aside>
  );
}
