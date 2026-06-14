import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  href?: string;
}

const sizeMap = {
  sm: { wordmark: "text-xl", tagline: "text-[9px]" },
  md: { wordmark: "text-2xl", tagline: "text-[10px]" },
  lg: { wordmark: "text-3xl", tagline: "text-xs" },
};

export function Logo({ className, size = "md", href = "/" }: LogoProps) {
  const { wordmark, tagline } = sizeMap[size];

  return (
    <Link
      href={href}
      className={cn("group inline-flex flex-col items-center gap-0.5 no-underline", className)}
      aria-label="Sleek Sisters — Home"
    >
      {/* Wordmark */}
      <span
        className={cn(
          "font-serif font-light tracking-[0.12em] uppercase",
          "text-[var(--color-charcoal-900)] group-hover:text-[var(--color-primary)]",
          "transition-colors duration-300",
          wordmark,
        )}
      >
        Sleek{" "}
        <span className="text-gradient-gold font-normal">Sisters</span>
      </span>

      {/* Tagline / ornament */}
      <span
        className={cn(
          "tracking-[0.3em] uppercase text-[var(--color-accent)] font-sans font-medium",
          tagline,
        )}
      >
        ✦ beauty & skincare ✦
      </span>
    </Link>
  );
}
