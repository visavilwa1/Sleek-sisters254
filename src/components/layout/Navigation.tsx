"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/lib/store/cart";
import type { NavItem } from "@/types";

// ─── Navigation data ─────────────────────────────────────────────────────────

const NAV_ITEMS: NavItem[] = [
  { label: "Shop All", href: "/products" },
  {
    label: "Skincare",
    href: "/collections/skincare",
    children: [
      { label: "Cleansers", href: "/collections/cleansers" },
      { label: "Moisturizers", href: "/collections/moisturizers" },
      { label: "Serums", href: "/collections/serums" },
      { label: "Sunscreen", href: "/collections/sunscreen" },
      { label: "COSRX", href: "/collections/cosrx" },
    ],
  },
  {
    label: "Makeup",
    href: "/collections/makeup",
    children: [
      { label: "Lip Gloss", href: "/collections/lip-gloss" },
      { label: "Lipstick", href: "/collections/lipstick" },
    ],
  },
  {
    label: "Bags",
    href: "/collections/bags",
    children: [
      { label: "Shoulder Bags", href: "/collections/shoulder-bags" },
      { label: "Laptop Bags", href: "/collections/laptop-bags" },
    ],
  },
  {
    label: "Fragrances",
    href: "/collections/fragrances",
    children: [
      { label: "Women's Perfume", href: "/collections/womens-perfume" },
      { label: "Men's Perfume", href: "/collections/mens-perfume" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const PROMO_BAR_TEXT =
  "✦ Free shipping on orders over KES 3,000 · Use code SISTER10 for 10% off · COSRX · Ginseng · Snail Collection ✦";

// ─── Sub-components ───────────────────────────────────────────────────────────

function PromoBar() {
  return (
    <div
      role="marquee"
      aria-label="Promotions"
      className="bg-[var(--color-charcoal-900)] text-[var(--color-gold-300)] text-[13px] tracking-widest py-2 text-center font-sans uppercase overflow-hidden"
    >
      <p className="animate-fade-in">{PROMO_BAR_TEXT}</p>
    </div>
  );
}

function DesktopDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isActive = pathname.startsWith(item.href);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        aria-expanded={open}
        aria-haspopup="true"
        className={cn(
          "flex items-center gap-1 text-[15px] font-medium tracking-wide py-1 underline-gold transition-smooth",
          isActive
            ? "text-[var(--color-primary)]"
            : "text-[var(--color-charcoal-700)] hover:text-[var(--color-foreground)]",
        )}
      >
        {item.label}
        <ChevronDown
          size={14}
          className={cn("transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      {open && (
        <div
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 animate-scale-in"
        >
          <ul
            className={cn(
              "rounded-[var(--radius-lg)] bg-[var(--color-surface)] shadow-card",
              "border border-[var(--color-border)] overflow-hidden py-1",
            )}
          >
            {item.children?.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block px-4 py-2.5 text-[14px] transition-colors duration-150",
                    "hover:bg-[var(--color-blush-50)] hover:text-[var(--color-primary)]",
                    pathname === child.href
                      ? "text-[var(--color-primary)] font-medium"
                      : "text-[var(--color-charcoal-700)]",
                  )}
                >
                  {child.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
      {NAV_ITEMS.map((item) =>
        item.children ? (
          <DesktopDropdown key={item.href} item={item} />
        ) : (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "text-[15px] font-medium tracking-wide py-1 underline-gold transition-smooth",
              pathname === item.href || pathname.startsWith(item.href + "/")
                ? "text-[var(--color-primary)]"
                : "text-[var(--color-charcoal-700)] hover:text-[var(--color-foreground)]",
            )}
          >
            {item.label}
          </Link>
        ),
      )}
    </nav>
  );
}

function MobileDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        role="presentation"
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
      />

      {/* Drawer panel */}
      <aside
        aria-label="Mobile navigation"
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-[80vw] max-w-xs",
          "bg-[var(--color-surface)] flex flex-col",
          "transition-transform duration-300 ease-in-out lg:hidden",
          "border-r border-[var(--color-border)]",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-border)]">
          <Logo size="sm" />
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-full p-1.5 text-[var(--color-charcoal-600)] hover:bg-[var(--color-ivory-200)] transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-0.5 px-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center rounded-[var(--radius-md)] px-4 py-3 text-[15px] font-medium",
                    "transition-colors duration-150",
                    pathname === item.href || pathname.startsWith(item.href + "/")
                      ? "bg-[var(--color-blush-50)] text-[var(--color-primary)]"
                      : "text-[var(--color-charcoal-700)] hover:bg-[var(--color-ivory-200)] hover:text-[var(--color-foreground)]",
                  )}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="ml-4 mt-0.5 space-y-0.5 border-l border-[var(--color-border)] pl-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={onClose}
                          className={cn(
                            "block rounded-[var(--radius-sm)] px-3 py-2 text-[14px]",
                            "transition-colors duration-150",
                            pathname === child.href
                              ? "text-[var(--color-primary)] font-medium"
                              : "text-[var(--color-charcoal-500)] hover:text-[var(--color-foreground)]",
                          )}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Drawer footer */}
        <div className="border-t border-[var(--color-border)] px-5 py-4 space-y-3">
          <Link
            href="/account"
            onClick={onClose}
            className="flex items-center gap-2 text-[14px] text-[var(--color-charcoal-700)] hover:text-[var(--color-primary)] transition-colors"
          >
            <User size={16} /> My Account
          </Link>
          <p className="text-xs text-[var(--color-muted)] tracking-wide">
            ✦ skincare · makeup · bags · fragrances ✦
          </p>
        </div>
      </aside>
    </>
  );
}

// ─── Cart badge (SSR-safe: shows 0 until hydrated) ───────────────────────────

function CartBadge() {
  const [mounted, setMounted] = useState(false);
  const count = useCartStore((s) => s.itemCount);
  useEffect(() => setMounted(true), []);
  const display = mounted ? count : 0;
  if (display === 0) return null;
  return (
    <span
      aria-label={`${display} items in bag`}
      className={cn(
        "absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full",
        "bg-[var(--color-primary)] text-white text-[10px] font-bold",
        "flex items-center justify-center animate-scale-in",
      )}
    >
      {display > 9 ? "9+" : display}
    </span>
  );
}

// ─── Search Overlay ───────────────────────────────────────────────────────────

function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = inputRef.current?.value.trim();
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
      onClose();
    }
  }

  return (
    <>
      <div
        aria-hidden
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-200",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
      />
      <div
        className={cn(
          "fixed top-0 inset-x-0 z-50 bg-[var(--color-surface)] shadow-card border-b border-[var(--color-border)]",
          "transition-transform duration-200 ease-out",
          open ? "translate-y-0" : "-translate-y-full",
        )}
      >
        <Container>
          <form onSubmit={handleSubmit} className="flex items-center gap-3 h-16">
            <Search size={20} className="text-[var(--color-muted)] shrink-0" />
            <input
              ref={inputRef}
              name="q"
              type="search"
              placeholder="Search for skincare, COSRX, bags, perfume…"
              className="flex-1 bg-transparent text-[var(--color-foreground)] placeholder:text-[var(--color-muted)] text-base focus:outline-none"
            />
            <button
              type="submit"
              className="h-9 px-5 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-sm font-medium hover:bg-[var(--color-primary-dark)] transition-colors shrink-0"
            >
              Search
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="rounded-full p-1.5 text-[var(--color-charcoal-600)] hover:bg-[var(--color-ivory-200)] transition-colors shrink-0"
            >
              <X size={20} />
            </button>
          </form>
        </Container>
      </div>
    </>
  );
}

// ─── Main Navigation ──────────────────────────────────────────────────────────

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-30">
      <PromoBar />
      <div
        className={cn(
          "bg-[var(--color-surface)] transition-shadow duration-300",
          scrolled ? "shadow-soft" : "border-b border-[var(--color-border)]",
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded-full p-2 text-[var(--color-charcoal-700)] hover:bg-[var(--color-ivory-200)] transition-colors lg:hidden"
            >
              <Menu size={22} />
            </button>

            {/* Logo — centered on mobile, left on desktop */}
            <div className="flex-1 flex justify-center lg:justify-start">
              <Logo />
            </div>

            {/* Desktop nav */}
            <DesktopNav />

            {/* Icon actions */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="rounded-full p-2 text-[var(--color-charcoal-700)] hover:bg-[var(--color-ivory-200)] transition-colors"
              >
                <Search size={20} />
              </button>

              <Link
                href="/account"
                aria-label="Account"
                className="rounded-full p-2 text-[var(--color-charcoal-700)] hover:bg-[var(--color-ivory-200)] transition-colors hidden sm:flex"
              >
                <User size={20} />
              </Link>

              <Link
                href="/cart"
                aria-label="Shopping bag"
                className="relative rounded-full p-2 text-[var(--color-charcoal-700)] hover:bg-[var(--color-ivory-200)] transition-colors"
              >
                <ShoppingBag size={20} />
                <CartBadge />
              </Link>
            </div>
          </div>
        </Container>
      </div>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
