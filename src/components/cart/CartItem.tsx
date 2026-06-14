"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { useCartStore, type CartLineItem } from "@/lib/store/cart";
import { formatPrice, getProductImage } from "@/lib/utils";

interface CartItemProps {
  item: CartLineItem;
}

export function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  const { product, quantity } = item;
  const imageUrl = getProductImage(product.images);
  const lineTotal = product.price * quantity;

  return (
    <div className="flex gap-4 py-5 border-b border-[var(--color-border)] last:border-0">
      {/* Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative h-24 w-24 sm:h-28 sm:w-28 flex-shrink-0 rounded-[var(--radius-md)] overflow-hidden bg-[var(--color-ivory-200)]"
      >
        <Image
          src={imageUrl}
          alt={product.name}
          fill
          sizes="112px"
          className="object-cover"
        />
      </Link>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between min-w-0">
        <div className="flex justify-between gap-2">
          <div className="min-w-0">
            <Link href={`/products/${product.slug}`}>
              <h3 className="font-serif text-base text-[var(--color-charcoal-900)] hover:text-[var(--color-primary)] transition-colors line-clamp-2">
                {product.name}
              </h3>
            </Link>
            {product.short_description && (
              <p className="text-xs text-[var(--color-muted)] mt-0.5 line-clamp-1">
                {product.short_description}
              </p>
            )}
          </div>

          {/* Remove */}
          <button
            onClick={() => removeItem(product.id)}
            aria-label={`Remove ${product.name}`}
            className="flex-shrink-0 p-1.5 rounded-full text-[var(--color-muted)] hover:text-red-500 hover:bg-red-50 transition-colors"
          >
            <Trash2 size={15} />
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          <QuantitySelector
            value={quantity}
            min={1}
            max={product.stock_quantity}
            onChange={(q) => updateQuantity(product.id, q)}
            size="sm"
          />

          <div className="text-right">
            <p className="font-semibold text-[var(--color-charcoal-900)]">
              {formatPrice(lineTotal)}
            </p>
            {quantity > 1 && (
              <p className="text-xs text-[var(--color-muted)]">
                {formatPrice(product.price)} each
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
