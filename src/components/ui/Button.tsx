import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactElement, cloneElement } from "react";
import { cn } from "@/lib/utils";
import type { Size, Variant } from "@/types";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  isLoading?: boolean;
  fullWidth?: boolean;
  /** Render the button styles on the immediate child element instead. */
  asChild?: boolean;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] shadow-sm hover:shadow-md",
  secondary:
    "bg-[var(--color-accent)] text-[var(--color-charcoal-900)] hover:bg-[var(--color-gold-600)] hover:text-white shadow-sm",
  ghost:
    "bg-transparent text-[var(--color-foreground)] hover:bg-[var(--color-ivory-200)]",
  outline:
    "border border-[var(--color-border)] bg-transparent text-[var(--color-foreground)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]",
  danger:
    "bg-red-600 text-white hover:bg-red-700 shadow-sm",
};

const sizeStyles: Record<Size, string> = {
  xs: "h-7 px-3 text-xs rounded-[var(--radius-sm)]",
  sm: "h-8 px-4 text-sm rounded-[var(--radius-md)]",
  md: "h-10 px-6 text-sm rounded-[var(--radius-md)]",
  lg: "h-12 px-8 text-base rounded-[var(--radius-md)]",
  xl: "h-14 px-10 text-base rounded-[var(--radius-lg)]",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      fullWidth = false,
      asChild = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const composedClassName = cn(
      "inline-flex items-center justify-center gap-2 font-sans font-medium",
      "tracking-wide transition-all duration-200 cursor-pointer",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-50",
      variantStyles[variant],
      sizeStyles[size],
      fullWidth && "w-full",
      className,
    );

    if (asChild && children) {
      const child = children as ReactElement<AnchorHTMLAttributes<HTMLAnchorElement>>;
      return cloneElement(child, {
        className: cn(composedClassName, child.props.className),
      });
    }

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={composedClassName}
        {...props}
      >
        {isLoading ? (
          <>
            <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            <span>Loading…</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  },
);

Button.displayName = "Button";

export { Button };
export type { ButtonProps };
