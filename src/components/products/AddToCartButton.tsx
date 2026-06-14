"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
}

export function AddToCartButton({
  product,
  quantity = 1,
  size = "md",
  fullWidth = false,
  className,
}: AddToCartButtonProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [state, setState] = useState<"idle" | "added">("idle");

  const isOutOfStock = product.stock_quantity === 0;

  const sizeMap = {
    sm: "h-8 px-3 text-xs gap-1.5",
    md: "h-11 px-6 text-sm gap-2",
    lg: "h-13 px-8 text-base gap-2",
  };

  async function handleAdd() {
    if (isOutOfStock || state === "added") return;
    addItem(product, quantity);
    setState("added");
    await new Promise((r) => setTimeout(r, 1500));
    setState("idle");
  }

  return (
    <button
      onClick={handleAdd}
      disabled={isOutOfStock || state === "added"}
      className={cn(
        "inline-flex items-center justify-center font-medium rounded-[var(--radius-md)]",
        "transition-all duration-200 cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]",
        "disabled:cursor-not-allowed",
        sizeMap[size],
        state === "added"
          ? "bg-green-600 text-white"
          : isOutOfStock
            ? "bg-[var(--color-ivory-300)] text-[var(--color-charcoal-400)]"
            : "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)]",
        fullWidth && "w-full",
        className,
      )}
    >
      {state === "added" ? (
        <>
          <Check size={size === "sm" ? 12 : 16} />
          {size !== "sm" && "Added!"}
        </>
      ) : isOutOfStock ? (
        "Out of Stock"
      ) : (
        <>
          <ShoppingBag size={size === "sm" ? 12 : 16} />
          {size === "sm" ? "Add" : "Add to Bag"}
        </>
      )}
    </button>
  );
}
