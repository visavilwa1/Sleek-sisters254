"use client";

import Image from "next/image";
import { useCartStore } from "@/lib/store/cart";
import { formatPrice, getProductImage } from "@/lib/utils";
import { Divider } from "@/components/ui/Divider";

export function OrderSummary() {
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal);
  const shipping = subtotal >= 3000 ? 0 : 350;
  const total = subtotal + shipping;

  return (
    <aside
      aria-label="Order summary"
      className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-soft p-6 space-y-4 sticky top-24"
    >
      <h2 className="font-serif text-lg text-[var(--color-charcoal-900)]">
        Your Order ({items.length} item{items.length !== 1 ? "s" : ""})
      </h2>

      <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
        {items.map(({ product, quantity }) => (
          <div key={product.id} className="flex items-center gap-3">
            <div className="relative h-14 w-14 flex-shrink-0 rounded-[var(--radius-md)] overflow-hidden bg-[var(--color-ivory-200)]">
              <Image
                src={getProductImage(product.images)}
                alt={product.name}
                fill
                sizes="56px"
                className="object-cover"
              />
              <span className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-[var(--color-charcoal-900)] text-white text-[10px] flex items-center justify-center font-semibold">
                {quantity}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[var(--color-charcoal-900)] line-clamp-1">
                {product.name}
              </p>
            </div>
            <p className="text-sm font-semibold text-[var(--color-charcoal-900)] flex-shrink-0">
              {formatPrice(product.price * quantity)}
            </p>
          </div>
        ))}
      </div>

      <Divider />

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-[var(--color-muted)]">Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[var(--color-muted)]">Shipping</span>
          <span className={shipping === 0 ? "text-green-600" : ""}>
            {shipping === 0 ? "Free" : formatPrice(shipping)}
          </span>
        </div>
      </div>

      <Divider />

      <div className="flex justify-between font-semibold text-base">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>
    </aside>
  );
}
