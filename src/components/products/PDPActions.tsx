"use client";

import { useState } from "react";
import { Heart, Share2 } from "lucide-react";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { AddToCartButton } from "./AddToCartButton";
import type { Product } from "@/types";

interface PDPActionsProps {
  product: Product;
}

export function PDPActions({ product }: PDPActionsProps) {
  const [quantity, setQuantity] = useState(1);
  const [wished, setWished] = useState(false);

  function handleShare() {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.short_description ?? product.name,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Quantity selector */}
      <div className="flex items-center gap-4">
        <label className="text-sm font-medium text-[var(--color-charcoal-700)]">
          Quantity
        </label>
        <QuantitySelector
          value={quantity}
          min={1}
          max={Math.max(1, product.stock_quantity)}
          onChange={setQuantity}
          size="md"
        />
      </div>

      {/* CTA row */}
      <div className="flex gap-3">
        <AddToCartButton
          product={product}
          quantity={quantity}
          size="lg"
          fullWidth
        />

        {/* Wishlist */}
        <button
          onClick={() => setWished(!wished)}
          aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
          className="h-12 w-12 flex-shrink-0 rounded-[var(--radius-md)] border border-[var(--color-border)] flex items-center justify-center hover:border-[var(--color-primary)] transition-colors"
        >
          <Heart
            size={18}
            className={
              wished
                ? "fill-[var(--color-primary)] text-[var(--color-primary)]"
                : "text-[var(--color-charcoal-600)]"
            }
          />
        </button>

        {/* Share */}
        <button
          onClick={handleShare}
          aria-label="Share this product"
          className="h-12 w-12 flex-shrink-0 rounded-[var(--radius-md)] border border-[var(--color-border)] flex items-center justify-center hover:border-[var(--color-primary)] transition-colors"
        >
          <Share2 size={16} className="text-[var(--color-charcoal-600)]" />
        </button>
      </div>
    </div>
  );
}
