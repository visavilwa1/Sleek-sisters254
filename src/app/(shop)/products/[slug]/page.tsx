import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Divider } from "@/components/ui/Divider";
import { StarRating } from "@/components/ui/StarRating";
import { ProductGallery } from "@/components/products/ProductGallery";
import { RelatedProducts } from "@/components/products/RelatedProducts";
import { PDPActions } from "@/components/products/PDPActions";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { formatPrice, discountPercent } from "@/lib/utils";
import { Shield, Truck, RefreshCw, Leaf } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.short_description ?? product.description?.slice(0, 160) ?? "",
    openGraph: {
      images: product.images[0] ? [{ url: product.images[0].url }] : [],
    },
  };
}

const BENEFITS: Record<string, string[]> = {
  "prod-001": ["Fades dark spots in 2–4 weeks", "Boosts collagen production", "Evens skin tone", "Lightweight, non-greasy texture", "Suitable for all skin types"],
  "prod-002": ["24-hour moisture lock", "Reduces fine lines", "Strengthens skin barrier", "Fragrance-free formula", "Dermatologist-tested"],
  "prod-003": ["pH-balanced for healthy skin", "Removes makeup & sunscreen", "Soothes sensitive skin", "Leaves skin hydrated, not tight", "Suitable for morning & night"],
  "prod-004": ["Plant-based retinol alternative", "Zero redness or irritation", "Stimulates cell turnover", "Safe for sensitive & pregnant skin", "Plumps fine lines overnight"],
  "prod-005": ["Minimises pores visibly", "Controls excess oil", "Strengthens skin barrier", "Alcohol-free formula", "Reduces blemishes & redness"],
  "prod-006": ["48-hour moisture lock", "Fast-absorbing, non-greasy", "Soothes dry elbows & knees", "100% raw Shea Butter", "Jasmine & Vanilla scent"],
  "prod-007": ["Removes dead skin cells", "Reduces cellulite appearance", "Promotes circulation", "Nourishes while exfoliating", "Invigorating coffee scent"],
  "prod-008": ["Adds golden glow to skin", "Fast-absorbing formula", "Non-greasy finish", "Enriched with Mica for radiance", "Sensual Ylang Ylang scent"],
  "prod-009": ["Stimulates hair follicles", "Reduces breakage", "Promotes thicker, longer hair", "Suitable for all hair types", "Rosemary & peppermint scent"],
  "prod-010": ["Repairs heat & chemical damage", "Smooths frizz & flyaways", "Restores elasticity", "Works on natural & relaxed hair", "Deep conditions in 20 minutes"],
  "prod-011": ["Adds sheer tint & colour", "Deeply moisturises lips", "UV protection", "Enriched with raw Kenyan Honey", "Available in 3 shades"],
  "prod-012": ["Buffs away dry, flaky skin", "Completely edible formula", "Vanilla & almond scent", "Reveals pillowy-soft lips", "Use 2–3x per week"],
};

const TRUST_BADGES = [
  { icon: Shield, text: "Authentic & Safe" },
  { icon: Truck, text: "2–3 Day Delivery" },
  { icon: RefreshCw, text: "Easy Returns" },
  { icon: Leaf, text: "100% Natural" },
];

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);
  const benefits = BENEFITS[product.id] ?? [];
  const isSale =
    product.compare_at_price && product.compare_at_price > product.price;

  return (
    <>
      <section aria-label="Product detail" className="py-10 md:py-14">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Gallery */}
            <div className="animate-fade-in">
              <ProductGallery images={product.images} productName={product.name} />
            </div>

            {/* Info */}
            <div className="flex flex-col gap-5 lg:py-2 animate-slide-up">
              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                {isSale && (
                  <Badge variant="sale">
                    Save {discountPercent(product.price, product.compare_at_price!)}%
                  </Badge>
                )}
                {product.tags.includes("bestseller") && (
                  <Badge variant="gold">Best Seller</Badge>
                )}
                {product.tags.includes("new") && <Badge variant="new">New</Badge>}
                {product.stock_quantity === 0 && (
                  <Badge variant="soldout">Out of Stock</Badge>
                )}
                {product.stock_quantity > 0 && product.stock_quantity <= 10 && (
                  <Badge variant="default">
                    Only {product.stock_quantity} left
                  </Badge>
                )}
              </div>

              {/* Name */}
              <h1 className="font-serif text-3xl md:text-4xl text-[var(--color-charcoal-900)] leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <StarRating rating={4.8} showCount={86} size="md" />

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="font-semibold text-2xl text-[var(--color-charcoal-900)]">
                  {formatPrice(product.price)}
                </span>
                {isSale && (
                  <span className="text-base line-through text-[var(--color-muted)]">
                    {formatPrice(product.compare_at_price!)}
                  </span>
                )}
              </div>

              <Divider />

              {/* Description */}
              <p className="text-[var(--color-charcoal-500)] leading-relaxed text-sm">
                {product.description}
              </p>

              {/* Benefits */}
              {benefits.length > 0 && (
                <div>
                  <p className="text-xs uppercase tracking-widest text-[var(--color-gold-600)] font-medium mb-3">
                    Key Benefits
                  </p>
                  <ul className="space-y-2">
                    {benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-[var(--color-charcoal-600)]">
                        <span className="text-[var(--color-gold-500)] mt-0.5 flex-shrink-0">✦</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Divider />

              {/* Add to cart actions (client) */}
              <PDPActions product={product} />

              {/* Trust badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {TRUST_BADGES.map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="flex flex-col items-center gap-1.5 text-center p-3 rounded-[var(--radius-md)] bg-[var(--color-ivory-100)] border border-[var(--color-border)]"
                  >
                    <Icon size={16} className="text-[var(--color-gold-500)]" />
                    <span className="text-[10px] text-[var(--color-charcoal-600)] font-medium leading-tight">
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Related */}
      <section className="py-4">
        <Container>
          <RelatedProducts products={related} />
        </Container>
      </section>
    </>
  );
}
