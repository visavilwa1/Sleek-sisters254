import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import {
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
} from "@/components/ui/SocialIcons";

// ─── Footer data ──────────────────────────────────────────────────────────────

const FOOTER_LINKS = {
  shop: {
    title: "Shop",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Skincare", href: "/collections/skincare" },
      { label: "Body Care", href: "/collections/body-care" },
      { label: "Hair Care", href: "/collections/hair-care" },
      { label: "Gift Sets", href: "/collections/gift-sets" },
    ],
  },
  help: {
    title: "Help",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Shipping & Delivery", href: "/shipping" },
      { label: "Returns & Exchanges", href: "/returns" },
      { label: "Track Order", href: "/track-order" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Ingredients", href: "/ingredients" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
    ],
  },
  legal: {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
};

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://instagram.com/sleeksisters254",
    icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: "https://facebook.com/sleeksisters254",
    icon: FacebookIcon,
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@sleeksisters254",
    icon: YoutubeIcon,
  },
];

// ─── Newsletter ───────────────────────────────────────────────────────────────

function NewsletterSection() {
  return (
    <div className="bg-[var(--color-charcoal-900)] py-12 md:py-16">
      <Container size="lg">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-[var(--color-gold-400)] text-xs tracking-[0.3em] uppercase mb-3 font-sans">
            Join the Sisterhood
          </p>
          <h2 className="font-serif text-2xl md:text-3xl text-white mb-2">
            Beauty delivered to your inbox
          </h2>
          <p className="text-[var(--color-charcoal-300)] text-sm mb-6">
            Get exclusive offers, skincare tips, and new arrivals before anyone else.
          </p>
          <NewsletterForm />
          <p className="text-[10px] text-[var(--color-charcoal-400)] mt-3 tracking-wide">
            No spam. Unsubscribe anytime. We love you ✦
          </p>
        </div>
      </Container>
    </div>
  );
}

// ─── Main Footer ──────────────────────────────────────────────────────────────

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <NewsletterSection />

      {/* Main footer body */}
      <div className="bg-[var(--color-ivory-100)] border-t border-[var(--color-border)]">
        <Container>
          <div className="py-12 md:py-16">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
              {/* Brand column */}
              <div className="lg:col-span-2 space-y-4">
                <Logo size="md" />
                <p className="text-sm text-[var(--color-charcoal-500)] leading-relaxed max-w-xs">
                  Luxurious, clean beauty crafted for the modern woman. Rooted in
                  nature, elevated by science. Made with love in Kenya.
                </p>

                {/* Social icons */}
                <div className="flex items-center gap-3 pt-1">
                  {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={[
                        "inline-flex h-9 w-9 items-center justify-center rounded-full",
                        "border border-[var(--color-border)] text-[var(--color-charcoal-600)]",
                        "hover:border-[var(--color-gold-400)] hover:text-[var(--color-gold-500)]",
                        "transition-all duration-200",
                      ].join(" ")}
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>

                {/* Trust badges */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {["🌿 Natural", "🐰 Cruelty-Free", "♻️ Eco Pack"].map((b) => (
                    <span
                      key={b}
                      className="text-xs px-2.5 py-1 rounded-full border border-[var(--color-border)] text-[var(--color-charcoal-500)]"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              {/* Link columns */}
              {(["shop", "help", "company"] as const).map((key) => {
                const section = FOOTER_LINKS[key];
                return (
                  <div key={key}>
                    <h3 className="font-serif text-sm tracking-wide text-[var(--color-charcoal-900)] mb-4 uppercase">
                      {section.title}
                    </h3>
                    <ul className="space-y-2.5">
                      {section.links.map(({ label, href }) => (
                        <li key={href}>
                          <Link
                            href={href}
                            className="text-sm text-[var(--color-charcoal-500)] hover:text-[var(--color-primary)] transition-colors duration-150"
                          >
                            {label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          <Divider />

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-5 text-xs text-[var(--color-charcoal-400)]">
            <p>
              &copy; {year} Sleek Sisters. All rights reserved.
            </p>
            <ul className="flex flex-wrap items-center gap-4">
              {FOOTER_LINKS.legal.links.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="hover:text-[var(--color-primary)] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-[var(--color-gold-500)] tracking-widest">✦ Made in Kenya ✦</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
