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

// ─── Nav data ─────────────────────────────────────────────────────────────────

const NAV_ITEMS: NavItem[] = [
  { label: "Shop All", href: "/products" },
  {
    label: "Skincare",
    href: "/collections/skincare",
    children: [
      { label: "Cleansers",    href: "/collections/cleansers" },
      { label: "Moisturizers", href: "/collections/moisturizers" },
      { label: "Serums",       href: "/collections/serums" },
      { label: "Sunscreen",    href: "/collections/sunscreen" },
      { label: "COSRX",        href: "/collections/cosrx" },
    ],
  },
  {
    label: "Makeup",
    href: "/collections/makeup",
    children: [
      { label: "Lip Gloss",  href: "/collections/lip-gloss" },
      { label: "Lipstick",   href: "/collections/lipstick" },
    ],
  },
  {
    label: "Bags",
    href: "/collections/bags",
    children: [
      { label: "Shoulder Bags", href: "/collections/shoulder-bags" },
      { label: "Laptop Bags",   href: "/collections/laptop-bags" },
    ],
  },
  {
    label: "Fragrances",
    href: "/collections/fragrances",
    children: [
      { label: "Women's Perfume", href: "/collections/womens-perfume" },
      { label: "Men's Perfume",   href: "/collections/mens-perfume" },
    ],
  },
  { label: "About",   href: "/about" },
  { label: "Contact", href: "/contact" },
];

// ─── Promo bar ────────────────────────────────────────────────────────────────

function PromoBar() {
  return (
    <div
      role="marquee"
      aria-label="Promotions"
      className="bg-[#0a0a0a] border-b border-[#D4A843]/30 py-2 overflow-hidden"
    >
      <p className="text-center text-[#D4A843] text-[12px] tracking-[0.35em] uppercase font-medium animate-fade-in">
        ✦ Free shipping on orders over KES 3,000 &nbsp;·&nbsp; Use code{" "}
        <span className="text-[#F0CC6E] font-semibold">SISTER10</span> for 10% off &nbsp;·&nbsp;
        COSRX &nbsp;·&nbsp; Ginseng &nbsp;·&nbsp; Snail Collection ✦
      </p>
    </div>
  );
}

// ─── Desktop dropdown ─────────────────────────────────────────────────────────

function DesktopDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isActive = pathname.startsWith(item.href);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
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
          "flex items-center gap-1 text-[15px] font-medium tracking-wide py-1 transition-all duration-200",
          isActive
            ? "text-[#D4A843]"
            : "text-[#e8e0d0] hover:text-[#F0CC6E]",
        )}
      >
        {item.label}
        <ChevronDown
          size={13}
          className={cn("transition-transform duration-200 opacity-60", open && "rotate-180")}
        />
      </button>

      {open && (
        <div
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 animate-scale-in z-50"
        >
          {/* Gold top accent line */}
          <div className="h-[2px] bg-gradient-to-r from-transparent via-[#D4A843] to-transparent rounded-t-sm" />
          <ul className="bg-[#111009] border border-[#D4A843]/25 rounded-b-[10px] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.6)] py-1">
            {item.children?.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2.5 text-[14px] transition-all duration-150 group",
                    pathname === child.href
                      ? "text-[#D4A843] bg-[#D4A843]/10 font-medium"
                      : "text-[#c8bfaf] hover:text-[#F0CC6E] hover:bg-[#D4A843]/8",
                  )}
                >
                  <span className="w-1 h-1 rounded-full bg-[#D4A843]/40 group-hover:bg-[#D4A843] transition-colors shrink-0" />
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

// ─── Desktop nav ──────────────────────────────────────────────────────────────

function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
      {NAV_ITEMS.map((item) =>
        item.children ? (
          <DesktopDropdown key={item.href} item={item} />
        ) : (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "text-[15px] font-medium tracking-wide py-1 transition-all duration-200 relative group",
              pathname === item.href || pathname.startsWith(item.href + "/")
                ? "text-[#D4A843]"
                : "text-[#e8e0d0] hover:text-[#F0CC6E]",
            )}
          >
            {item.label}
            <span className={cn(
              "absolute -bottom-0.5 left-0 h-[1.5px] bg-[#D4A843] transition-all duration-250",
              pathname === item.href ? "w-full" : "w-0 group-hover:w-full",
            )} />
          </Link>
        ),
      )}
    </nav>
  );
}

// ─── Mobile drawer ────────────────────────────────────────────────────────────

function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div
        role="presentation"
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
      />

      <aside
        aria-label="Mobile navigation"
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-[82vw] max-w-xs flex flex-col lg:hidden",
          "bg-[#0d0b07] border-r border-[#D4A843]/20",
          "transition-transform duration-300 ease-in-out",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#D4A843]/20">
          <Logo size="sm" />
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-full p-1.5 text-[#c8bfaf] hover:text-[#D4A843] hover:bg-[#D4A843]/10 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Gold divider */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#D4A843]/50 to-transparent" />

        {/* Links */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-0.5 px-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center rounded-lg px-4 py-3 text-[15px] font-medium transition-all duration-150",
                    pathname === item.href || pathname.startsWith(item.href + "/")
                      ? "bg-[#D4A843]/15 text-[#D4A843] border border-[#D4A843]/30"
                      : "text-[#c8bfaf] hover:bg-[#D4A843]/8 hover:text-[#F0CC6E]",
                  )}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="ml-4 mt-0.5 space-y-0.5 border-l border-[#D4A843]/20 pl-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={onClose}
                          className={cn(
                            "flex items-center gap-2 rounded-md px-3 py-2 text-[14px] transition-colors duration-150",
                            pathname === child.href
                              ? "text-[#D4A843] font-medium"
                              : "text-[#8a8480] hover:text-[#D4A843]",
                          )}
                        >
                          <span className="w-1 h-1 rounded-full bg-[#D4A843]/40 shrink-0" />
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

        {/* Footer */}
        <div className="border-t border-[#D4A843]/20 px-5 py-4 space-y-3">
          <Link
            href="/account"
            onClick={onClose}
            className="flex items-center gap-2 text-[14px] text-[#c8bfaf] hover:text-[#D4A843] transition-colors"
          >
            <User size={16} /> My Account
          </Link>
          <p className="text-[11px] text-[#D4A843]/60 tracking-[0.3em] uppercase">
            ✦ skincare · makeup · bags · fragrances ✦
          </p>
        </div>
      </aside>
    </>
  );
}

// ─── Cart badge ───────────────────────────────────────────────────────────────

function CartBadge() {
  const [mounted, setMounted] = useState(false);
  const count = useCartStore((s) => s.itemCount);
  useEffect(() => setMounted(true), []);
  const display = mounted ? count : 0;
  if (display === 0) return null;
  return (
    <span
      aria-label={`${display} items in bag`}
      className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-[#D4A843] text-[#0a0a0a] text-[10px] font-bold flex items-center justify-center animate-scale-in"
    >
      {display > 9 ? "9+" : display}
    </span>
  );
}

// ─── Search overlay ───────────────────────────────────────────────────────────

function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = inputRef.current?.value.trim();
    if (q) { router.push(`/search?q=${encodeURIComponent(q)}`); onClose(); }
  }

  return (
    <>
      <div
        aria-hidden
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-200",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
      />
      <div
        className={cn(
          "fixed top-0 inset-x-0 z-50 bg-[#0d0b07] border-b border-[#D4A843]/30 shadow-[0_4px_24px_rgba(0,0,0,0.5)]",
          "transition-transform duration-200 ease-out",
          open ? "translate-y-0" : "-translate-y-full",
        )}
      >
        <Container>
          <form onSubmit={handleSubmit} className="flex items-center gap-3 h-16">
            <Search size={18} className="text-[#D4A843] shrink-0" />
            <input
              ref={inputRef}
              name="q"
              type="search"
              placeholder="Search skincare, COSRX, bags, perfume…"
              className="flex-1 bg-transparent text-[#e8e0d0] placeholder:text-[#6b6560] text-[15px] focus:outline-none"
            />
            <button
              type="submit"
              className="h-9 px-5 rounded-[8px] bg-[#D4A843] text-[#0a0a0a] text-sm font-semibold hover:bg-[#F0CC6E] transition-colors shrink-0"
            >
              Search
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="rounded-full p-1.5 text-[#8a8480] hover:text-[#D4A843] hover:bg-[#D4A843]/10 transition-colors shrink-0"
            >
              <X size={20} />
            </button>
          </form>
        </Container>
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#D4A843]/40 to-transparent" />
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

      {/* Main navbar — Jet Black */}
      <div
        className={cn(
          "bg-[#0a0a0a] transition-all duration-300",
          scrolled
            ? "shadow-[0_2px_20px_rgba(212,168,67,0.15)] border-b border-[#D4A843]/20"
            : "border-b border-[#D4A843]/15",
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between gap-4">

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded-full p-2 text-[#c8bfaf] hover:text-[#D4A843] hover:bg-[#D4A843]/10 transition-colors lg:hidden"
            >
              <Menu size={22} />
            </button>

            {/* Logo */}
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
                className="rounded-full p-2 text-[#c8bfaf] hover:text-[#D4A843] hover:bg-[#D4A843]/10 transition-colors"
              >
                <Search size={20} />
              </button>

              <Link
                href="/account"
                aria-label="Account"
                className="rounded-full p-2 text-[#c8bfaf] hover:text-[#D4A843] hover:bg-[#D4A843]/10 transition-colors hidden sm:flex"
              >
                <User size={20} />
              </Link>

              <Link
                href="/cart"
                aria-label="Shopping bag"
                className="relative rounded-full p-2 text-[#c8bfaf] hover:text-[#D4A843] hover:bg-[#D4A843]/10 transition-colors"
              >
                <ShoppingBag size={20} />
                <CartBadge />
              </Link>
            </div>
          </div>
        </Container>

        {/* Gold shimmer bottom line */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#D4A843]/30 to-transparent" />
      </div>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
