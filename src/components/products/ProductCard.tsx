"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Heart } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { cn, formatPrice, discountPercent, getProductImage } from "@/lib/utils";
import { useCartStore } from "@/lib/store/cart";
import type { Product } from "@/types";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [adding, setAdding] = useState(false);
  const [wished, setWished] = useState(false);

  const imageUrl = getProductImage(product.images);
  const isSale = product.compare_at_price && product.compare_at_price > product.price;
  const isNew = product.tags.includes("new");
  const isBestseller = product.tags.includes("bestseller");
  const isOutOfStock = product.stock_quantity === 0;

  async function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    if (isOutOfStock) return;
    setAdding(true);
    addItem(product, 1);
    await new Promise((r) => setTimeout(r, 600));
    setAdding(false);
  }

  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-[var(--radius-lg)] overflow-hidden",
        "bg-[var(--color-surface)] border border-[var(--color-border)]",
        "shadow-soft hover:shadow-card transition-all duration-300",
        className,
      )}
    >
      {/* Image area */}
      <Link href={`/products/${product.slug}`} className="relative block overflow-hidden aspect-[3/4] bg-[var(--color-ivory-200)]">
        <Image
          src={imageUrl}
          alt={product.images[0]?.alt ?? product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {isSale && (
            <Badge variant="sale">
              -{discountPercent(product.price, product.compare_at_price!)}%
            </Badge>
          )}
          {isBestseller && !isSale && <Badge variant="gold">Best Seller</Badge>}
          {isNew && <Badge variant="new">New</Badge>}
          {isOutOfStock && <Badge variant="soldout">Sold Out</Badge>}
        </div>

        {/* Wishlist */}
        <button
          onClick={(e) => { e.preventDefault(); setWished(!wished); }}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className={cn(
            "absolute top-3 right-3 h-8 w-8 rounded-full flex items-center justify-center",
            "bg-white/80 backdrop-blur-sm border border-[var(--color-border)]",
            "opacity-0 group-hover:opacity-100 transition-all duration-200",
            "hover:border-[var(--color-primary)]",
          )}
        >
          <Heart
            size={14}
            className={wished ? "fill-[var(--color-primary)] text-[var(--color-primary)]" : "text-[var(--color-charcoal-600)]"}
          />
        </button>

        {/* Quick-add overlay */}
        {!isOutOfStock && (
          <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200">
            <button
              onClick={handleAddToCart}
              disabled={adding}
              className={cn(
                "w-full flex items-center justify-center gap-2 h-10 rounded-[var(--radius-md)]",
                "bg-[var(--color-charcoal-900)] text-white text-sm font-medium",
                "hover:bg-[var(--color-primary)] transition-colors duration-200",
                "disabled:opacity-70",
              )}
            >
              {adding ? (
                <>
                  <span className="h-3.5 w-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                  Added!
                </>
              ) : (
                <>
                  <ShoppingBag size={14} />
                  Quick Add
                </>
              )}
            </button>
          </div>
        )}
      </Link>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <Link href={`/products/${product.slug}`} className="group/title">
          <h3 className="font-serif text-base leading-tight text-[var(--color-charcoal-900)] group-hover/title:text-[var(--color-primary)] transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {product.short_description && (
          <p className="text-xs text-[var(--color-muted)] line-clamp-2 leading-relaxed">
            {product.short_description}
          </p>
        )}

        <StarRating rating={4.8} showCount={24} size="sm" className="mt-auto pt-1" />

        {/* Price row */}
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold text-[var(--color-charcoal-900)]">
              {formatPrice(product.price)}
            </span>
            {isSale && (
              <span className="text-xs line-through text-[var(--color-muted)]">
                {formatPrice(product.compare_at_price!)}
              </span>
            )}
          </div>

          {/* Mobile add button */}
          <button
            onClick={handleAddToCart}
            disabled={adding || isOutOfStock}
            aria-label="Add to cart"
            className={cn(
              "h-8 w-8 rounded-full flex items-center justify-center sm:hidden",
              "bg-[var(--color-primary)] text-white",
              "hover:bg-[var(--color-primary-dark)] transition-colors",
              "disabled:opacity-50",
            )}
          >
            {adding ? (
              <span className="h-3 w-3 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            ) : (
              <ShoppingBag size={14} />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
