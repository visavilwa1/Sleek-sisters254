import { cn } from "@/lib/utils";

interface DividerProps {
  className?: string;
  label?: string;
  variant?: "default" | "gold";
}

export function Divider({ className, label, variant = "default" }: DividerProps) {
  const lineColor =
    variant === "gold"
      ? "border-[var(--color-gold-300)]"
      : "border-[var(--color-border)]";

  if (label) {
    return (
      <div className={cn("flex items-center gap-4", className)}>
        <hr className={cn("flex-1 border-t", lineColor)} />
        <span className="text-xs uppercase tracking-widest text-[var(--color-muted)]">
          {label}
        </span>
        <hr className={cn("flex-1 border-t", lineColor)} />
      </div>
    );
  }

  return (
    <hr className={cn("border-t", lineColor, className)} />
  );
}
