"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export function SearchForm({ defaultValue }: { defaultValue?: string }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = inputRef.current?.value.trim();
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mb-10">
      <div className="relative flex items-center">
        <span className="pointer-events-none absolute left-3 text-[var(--color-muted)]">
          <Search size={16} />
        </span>
        <input
          ref={inputRef}
          name="q"
          type="search"
          defaultValue={defaultValue}
          autoFocus
          placeholder="Search products, collections…"
          className={cn(
            "h-12 w-full rounded-[var(--radius-md)] border bg-[var(--color-surface)] pl-10 pr-32 text-sm",
            "text-[var(--color-foreground)] placeholder:text-[var(--color-muted)]",
            "border-[var(--color-border)]",
            "focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)]",
            "transition-colors duration-200",
          )}
        />
        <button
          type="submit"
          className={cn(
            "absolute right-2 h-8 px-4 rounded-[var(--radius-sm)]",
            "bg-[var(--color-primary)] text-white text-sm font-medium",
            "hover:bg-[var(--color-primary-dark)] transition-colors duration-200",
          )}
        >
          Search
        </button>
      </div>
    </form>
  );
}
