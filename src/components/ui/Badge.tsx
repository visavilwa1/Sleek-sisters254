import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type BadgeVariant = "default" | "sale" | "new" | "soldout" | "gold";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  default:
    "bg-[var(--color-ivory-200)] text-[var(--color-charcoal-700)]",
  sale:
    "bg-[var(--color-blush-500)] text-white",
  new:
    "bg-[var(--color-charcoal-900)] text-white",
  soldout:
    "bg-[var(--color-charcoal-300)] text-[var(--color-charcoal-700)] line-through",
  gold:
    "bg-[var(--color-gold-500)] text-[var(--color-charcoal-900)]",
};

export function Badge({ className, variant = "default", children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5",
        "text-xs font-medium tracking-wide uppercase",
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
