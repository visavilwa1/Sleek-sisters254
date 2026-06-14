"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useTransition } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, SORT_OPTIONS } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductFiltersProps {
  totalCount: number;
}

export function ProductFilters({ totalCount }: ProductFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentCategory = searchParams.get("category") ?? "all";
  const currentSearch = searchParams.get("search") ?? "";
  const currentSort = searchParams.get("sort") ?? "featured";

  const updateParams = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([k, v]) => {
        if (v && v !== "all" && v !== "featured" && v !== "") {
          params.set(k, v);
        } else {
          params.delete(k);
        }
      });
      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
      });
    },
    [searchParams, pathname, router],
  );

  const hasFilters = currentCategory !== "all" || currentSearch !== "" || currentSort !== "featured";

  return (
    <div className="space-y-4">
      {/* Search + sort bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)] pointer-events-none"
          />
          <input
            type="search"
            defaultValue={currentSearch}
            placeholder="Search products…"
            onChange={(e) => {
              const val = e.target.value;
              const timeout = setTimeout(() => updateParams({ search: val }), 400);
              return () => clearTimeout(timeout);
            }}
            className={cn(
              "w-full h-10 pl-9 pr-4 text-sm rounded-[var(--radius-md)]",
              "border border-[var(--color-border)] bg-[var(--color-surface)]",
              "text-[var(--color-foreground)] placeholder:text-[var(--color-muted)]",
              "focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)]",
              "transition-colors duration-200",
              isPending && "opacity-60",
            )}
          />
        </div>

        {/* Sort */}
        <div className="relative">
          <SlidersHorizontal
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)] pointer-events-none"
          />
          <select
            value={currentSort}
            onChange={(e) => updateParams({ sort: e.target.value })}
            className={cn(
              "h-10 pl-8 pr-8 text-sm rounded-[var(--radius-md)] appearance-none",
              "border border-[var(--color-border)] bg-[var(--color-surface)]",
              "text-[var(--color-foreground)]",
              "focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]",
              "cursor-pointer",
            )}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => updateParams({ category: "all" })}
          className={cn(
            "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150",
            "border",
            currentCategory === "all"
              ? "bg-[var(--color-charcoal-900)] border-[var(--color-charcoal-900)] text-white"
              : "border-[var(--color-border)] text-[var(--color-charcoal-600)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]",
          )}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => updateParams({ category: cat.slug })}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150",
              "border",
              currentCategory === cat.slug
                ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-white"
                : "border-[var(--color-border)] text-[var(--color-charcoal-600)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]",
            )}
          >
            {cat.label}
          </button>
        ))}

        {/* Clear filters */}
        {hasFilters && (
          <button
            onClick={() => {
              startTransition(() => router.push(pathname, { scroll: false }));
            }}
            className="ml-auto flex items-center gap-1 text-xs text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
          >
            <X size={12} /> Clear filters
          </button>
        )}
      </div>

      {/* Results count */}
      <p className="text-sm text-[var(--color-muted)]">
        {isPending ? "Filtering…" : `${totalCount} product${totalCount !== 1 ? "s" : ""}`}
      </p>
    </div>
  );
}
