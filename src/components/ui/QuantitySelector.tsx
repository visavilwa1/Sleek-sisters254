"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuantitySelectorProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  size?: "sm" | "md";
  className?: string;
}

export function QuantitySelector({
  value,
  min = 1,
  max = 99,
  onChange,
  size = "md",
  className,
}: QuantitySelectorProps) {
  const isMin = value <= min;
  const isMax = value >= max;

  const btnClass = cn(
    "flex items-center justify-center rounded-full border border-[var(--color-border)]",
    "text-[var(--color-charcoal-700)] transition-all duration-150",
    "hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]",
    "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-[var(--color-border)] disabled:hover:text-[var(--color-charcoal-700)]",
    size === "sm" ? "h-7 w-7" : "h-9 w-9",
  );

  return (
    <div
      className={cn("inline-flex items-center gap-2", className)}
      role="group"
      aria-label="Quantity selector"
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={isMin}
        aria-label="Decrease quantity"
        className={btnClass}
      >
        <Minus size={size === "sm" ? 12 : 14} />
      </button>

      <span
        className={cn(
          "min-w-[2rem] text-center font-medium tabular-nums",
          "text-[var(--color-foreground)]",
          size === "sm" ? "text-sm" : "text-base",
        )}
        aria-live="polite"
        aria-atomic="true"
      >
        {value}
      </span>

      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={isMax}
        aria-label="Increase quantity"
        className={btnClass}
      >
        <Plus size={size === "sm" ? 12 : 14} />
      </button>
    </div>
  );
}
