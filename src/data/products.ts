import type { Product } from "@/types";

const UNS = "https://images.unsplash.com";

export const PRODUCTS: Product[] = [

  // ─── SKINCARE — Cleansers ────────────────────────────────────────────────────
  {
    id: "prod-001",
    slug: "ginseng-facial-cleanser",
    name: "Ginseng Facial Cleanser",
    short_description: "Korean ginseng-powered cleanser for a radiant, even complexion.",
    description:
      "Enriched with Panax Ginseng Root Extract, this gentle foaming cleanser deeply purifies pores while energising and brightening the skin. The lightweight formula removes makeup, excess oil, and daily impurities without stripping the skin's natural moisture barrier. Suitable for all skin types, especially dull or tired-looking skin.",
    price: 2200,
    compare_at_price: 2800,
    sku: "SS-CL-001",
    stock_quantity: 45,
    is_featured: true,
    is_active: true,
    category_id: "cat-skincare",
    tags: ["cleanser", "ginseng", "brightening", "korean skincare", "bestseller", "new"],
    images: [
      { url: `${UNS}/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80`, alt: "Ginseng Facial Cleanser bottle", position: 0 },
      { url: `${UNS}/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80`, alt: "Cleanser texture", position: 1 },
    ],
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },

  // ─── SKINCARE — Moisturizers ─────────────────────────────────────────────────
  {
    id: "prod-002",
    slug: "deep-hydration-moisturizer",
    name: "Deep Hydration Moisturizer",
    short_description: "24-hour moisture lock for plump, supple skin.",
    description:
      "A rich yet lightweight moisturizer powered by Hyaluronic Acid, Ceramides, and Shea Butter. Penetrates deep into the skin barrier to provide sustained 24-hour hydration, reduce fine lines, and leave skin velvety soft. Fragrance-free and dermatologist-tested.",
    price: 3200,
    compare_at_price: null,
    sku: "SS-MO-001",
    stock_quantity: 38,
    is_featured: true,
    is_active: true,
    category_id: "cat-skincare",
    tags: ["moisturizer", "hydration", "hyaluronic acid", "ceramide", "bestseller"],
    images: [
      { url: `${UNS}/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80`, alt: "Deep Hydration Moisturizer jar", position: 0 },
      { url: `${UNS}/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80`, alt: "Moisturizer texture", position: 1 },
    ],
    created_at: "2024-01-02T00:00:00Z",
    updated_at: "2024-01-02T00:00:00Z",
  },
  {
    id: "prod-003",
    slug: "snail-mucin-moisturizing-cream",
    name: "Snail Mucin Moisturizing Cream",
    short_description: "Ultra-repairing cream with 92% snail secretion filtrate.",
    description:
      "Formulated with 92% Snail Secretion Filtrate, this moisturizing cream visibly repairs skin damage, fades acne scars, and delivers intense hydration. The lightweight gel-cream texture absorbs quickly, soothing redness and leaving skin bouncy and glass-like. A cult Korean skincare hero.",
    price: 2800,
    compare_at_price: 3400,
    sku: "SS-MO-002",
    stock_quantity: 52,
    is_featured: true,
    is_active: true,
    category_id: "cat-skincare",
    tags: ["moisturizer", "snail cream", "snail mucin", "cosrx", "repair", "bestseller", "korean skincare"],
    images: [
      { url: `${UNS}/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80`, alt: "Snail Mucin Cream jar", position: 0 },
      { url: `${UNS}/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80`, alt: "Cream texture", position: 1 },
    ],
    created_at: "2024-01-03T00:00:00Z",
    updated_at: "2024-01-03T00:00:00Z",
  },

  // ─── SKINCARE — Serums ───────────────────────────────────────────────────────
  {
    id: "prod-004",
    slug: "cosrx-snail-96-mucin-serum",
    name: "COSRX Advanced Snail 96 Mucin Serum",
    short_description: "96% snail mucin essence for glass skin hydration.",
    description:
      "The iconic COSRX Advanced Snail 96 Mucin Power Essence contains 96% Snail Secretion Filtrate to deeply hydrate, repair damaged skin, and fade the look of acne scars and fine lines. This lightweight essence layers seamlessly into any routine and is suitable for all skin types, including sensitive skin.",
    price: 3500,
    compare_at_price: 4200,
    sku: "SS-SR-001",
    stock_quantity: 60,
    is_featured: true,
    is_active: true,
    category_id: "cat-skincare",
    tags: ["serum", "snail serum", "snail mucin", "cosrx", "essence", "korean skincare", "bestseller"],
    images: [
      { url: `${UNS}/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80`, alt: "COSRX Snail 96 Mucin Serum bottle", position: 0 },
      { url: `${UNS}/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80`, alt: "Serum essence texture", position: 1 },
    ],
    created_at: "2024-01-04T00:00:00Z",
    updated_at: "2024-01-04T00:00:00Z",
  },

  // ─── SKINCARE — Sunscreen ─────────────────────────────────────────────────────
  {
    id: "prod-005",
    slug: "soft-airy-uv-sunscreen-spf50",
    name: "Soft Airy UV Sunscreen SPF50+ PA++++",
    short_description: "Lightweight, non-greasy Korean sunscreen — no white cast.",
    description:
      "This lightweight Korean sunscreen provides broad-spectrum UVA/UVB protection at SPF50+ PA++++. The watery texture leaves zero white cast and no sticky residue — perfect under makeup or worn alone. Enriched with Centella Asiatica and Niacinamide to calm and brighten while protecting. Suitable for all skin tones.",
    price: 2500,
    compare_at_price: 3000,
    sku: "SS-SN-001",
    stock_quantity: 70,
    is_featured: true,
    is_active: true,
    category_id: "cat-skincare",
    tags: ["sunscreen", "spf50", "uv protection", "korean skincare", "no white cast", "bestseller"],
    images: [
      { url: `${UNS}/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80`, alt: "Soft Airy UV Sunscreen SPF50 tube", position: 0 },
      { url: `${UNS}/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80`, alt: "Sunscreen application", position: 1 },
    ],
    created_at: "2024-01-05T00:00:00Z",
    updated_at: "2024-01-05T00:00:00Z",
  },

  // ─── COSRX — Snail Soap ──────────────────────────────────────────────────────
  {
    id: "prod-006",
    slug: "cosrx-low-ph-snail-cleansing-bar",
    name: "COSRX Low pH Snail Cleansing Bar",
    short_description: "Gentle low-pH soap bar infused with snail mucin.",
    description:
      "The COSRX Low pH Snail Cleansing Bar is formulated with Snail Secretion Filtrate and a skin-friendly pH of 5.5. It effectively cleanses without disrupting the skin's acid mantle, leaving skin balanced, soft, and nourished. Free from artificial fragrance, colour, and parabens — ideal for sensitive and acne-prone skin.",
    price: 1800,
    compare_at_price: 2200,
    sku: "SS-CS-001",
    stock_quantity: 80,
    is_featured: false,
    is_active: true,
    category_id: "cat-skincare",
    tags: ["snail soap", "cosrx", "cleanser", "bar soap", "low ph", "korean skincare", "bestseller"],
    images: [
      { url: `${UNS}/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80`, alt: "COSRX Low pH Snail Cleansing Bar", position: 0 },
      { url: `${UNS}/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80`, alt: "Soap bar detail", position: 1 },
    ],
    created_at: "2024-01-06T00:00:00Z",
    updated_at: "2024-01-06T00:00:00Z",
  },

  // ─── MAKEUP — Lip Gloss ──────────────────────────────────────────────────────
  {
    id: "prod-007",
    slug: "glossy-pout-lip-gloss-collection",
    name: "Glossy Pout Lip Gloss",
    short_description: "High-shine, non-sticky gloss for kissable, plump lips.",
    description:
      "Our Glossy Pout Lip Gloss delivers a glass-like shine without any stickiness. Infused with Vitamin E and Jojoba Oil to keep lips moisturised throughout the day. Available in shades: Clear Glam, Rose Quartz, Berry Bomb, and Coral Crush. Long-lasting formula that keeps lips looking juicy and full.",
    price: 950,
    compare_at_price: 1200,
    sku: "SS-LG-001",
    stock_quantity: 100,
    is_featured: true,
    is_active: true,
    category_id: "cat-makeup",
    tags: ["lip gloss", "gloss", "lips", "makeup", "shine", "bestseller"],
    images: [
      { url: `${UNS}/photo-1586495777744-4e6232bf2f8b?auto=format&fit=crop&w=800&q=80`, alt: "Glossy Pout Lip Gloss", position: 0 },
      { url: `${UNS}/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80`, alt: "Lip gloss swatches", position: 1 },
    ],
    created_at: "2024-01-07T00:00:00Z",
    updated_at: "2024-01-07T00:00:00Z",
  },

  // ─── MAKEUP — Lipstick ───────────────────────────────────────────────────────
  {
    id: "prod-008",
    slug: "velvet-matte-lipstick",
    name: "Velvet Matte Lipstick",
    short_description: "Rich, velvety matte colour that lasts all day.",
    description:
      "Our Velvet Matte Lipstick provides bold, opaque colour in a single swipe. The creamy matte formula is enriched with Shea Butter and Argan Oil to keep lips soft and comfortable — never dry or cracked. Available in shades: Classic Red, Deep Plum, Nude Mocha, Dusty Rose, and Fuchsia Flame. 8-hour wear.",
    price: 1200,
    compare_at_price: 1500,
    sku: "SS-LS-001",
    stock_quantity: 85,
    is_featured: true,
    is_active: true,
    category_id: "cat-makeup",
    tags: ["lipstick", "matte", "lips", "makeup", "long-lasting", "bestseller"],
    images: [
      { url: `${UNS}/photo-1586495777744-4e6232bf2f8b?auto=format&fit=crop&w=800&q=80`, alt: "Velvet Matte Lipstick", position: 0 },
      { url: `${UNS}/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80`, alt: "Lipstick shades", position: 1 },
    ],
    created_at: "2024-01-08T00:00:00Z",
    updated_at: "2024-01-08T00:00:00Z",
  },

  // ─── BAGS — Shoulder Bags ────────────────────────────────────────────────────
  {
    id: "prod-009",
    slug: "premium-leather-shoulder-bag",
    name: "Premium Leather Shoulder Bag",
    short_description: "Structured, spacious shoulder bag for the modern woman.",
    description:
      "Crafted from premium vegan leather, this elegant shoulder bag features a spacious main compartment, inner zip pocket, and adjustable strap. The clean, minimalist silhouette transitions effortlessly from work to weekend. Available in Tan, Black, and Nude. Fits A4 documents, tablet, and all your daily essentials.",
    price: 4500,
    compare_at_price: 5500,
    sku: "SS-SB-001",
    stock_quantity: 25,
    is_featured: true,
    is_active: true,
    category_id: "cat-bags",
    tags: ["shoulder bag", "bag", "leather", "handbag", "vegan leather", "new"],
    images: [
      { url: `${UNS}/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80`, alt: "Premium Leather Shoulder Bag", position: 0 },
      { url: `${UNS}/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80`, alt: "Shoulder bag interior", position: 1 },
    ],
    created_at: "2024-01-09T00:00:00Z",
    updated_at: "2024-01-09T00:00:00Z",
  },

  // ─── BAGS — Laptop Bags ──────────────────────────────────────────────────────
  {
    id: "prod-010",
    slug: "sleek-laptop-tote-bag",
    name: "Sleek Laptop Tote Bag",
    short_description: "Stylish tote that fits a 15\" laptop with room to spare.",
    description:
      "The perfect fusion of style and function — this spacious tote bag features a padded laptop sleeve (fits up to 15\"), multiple interior pockets, and sturdy canvas handles. The structured base keeps your bag upright, while the waterproof lining protects your belongings. Ideal for work, uni, or travel.",
    price: 3800,
    compare_at_price: null,
    sku: "SS-LB-001",
    stock_quantity: 30,
    is_featured: false,
    is_active: true,
    category_id: "cat-bags",
    tags: ["laptop bag", "bag", "tote", "work bag", "student bag", "bestseller"],
    images: [
      { url: `${UNS}/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80`, alt: "Sleek Laptop Tote Bag", position: 0 },
      { url: `${UNS}/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80`, alt: "Laptop bag interior", position: 1 },
    ],
    created_at: "2024-01-10T00:00:00Z",
    updated_at: "2024-01-10T00:00:00Z",
  },

  // ─── FRAGRANCES — Women's Perfume ────────────────────────────────────────────
  {
    id: "prod-011",
    slug: "rose-oud-womens-eau-de-parfum",
    name: "Rose Oud Women's Eau de Parfum",
    short_description: "A luxurious floral-oriental scent with lasting depth.",
    description:
      "Rose Oud is a captivating women's fragrance that opens with Turkish Rose and Bergamot, transitions into a heart of Jasmine and Peony, and settles into a warm base of Oud, Amber, and Sandalwood. Long-lasting — up to 10 hours on skin. Presented in an elegant 50ml glass bottle. Perfect for evening or special occasions.",
    price: 5500,
    compare_at_price: 6500,
    sku: "SS-FW-001",
    stock_quantity: 20,
    is_featured: true,
    is_active: true,
    category_id: "cat-fragrance",
    tags: ["perfume", "womens perfume", "female perfume", "rose", "oud", "fragrance", "bestseller"],
    images: [
      { url: `${UNS}/photo-1541643600914-78b084683702?auto=format&fit=crop&w=800&q=80`, alt: "Rose Oud Eau de Parfum bottle", position: 0 },
      { url: `${UNS}/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80`, alt: "Perfume bottle detail", position: 1 },
    ],
    created_at: "2024-01-11T00:00:00Z",
    updated_at: "2024-01-11T00:00:00Z",
  },
  {
    id: "prod-012",
    slug: "vanilla-musk-womens-perfume",
    name: "Vanilla Musk Women's Perfume",
    short_description: "Soft, sensual, and irresistibly feminine.",
    description:
      "A warm and inviting fragrance for the modern woman. Top notes of Bergamot and Mandarin open into a heart of Vanilla Orchid and Tuberose, finishing with White Musk, Cedarwood, and Caramel. Addictive and intimate — ideal for everyday wear. 50ml Eau de Parfum.",
    price: 4800,
    compare_at_price: null,
    sku: "SS-FW-002",
    stock_quantity: 25,
    is_featured: false,
    is_active: true,
    category_id: "cat-fragrance",
    tags: ["perfume", "womens perfume", "female perfume", "vanilla", "musk", "fragrance", "new"],
    images: [
      { url: `${UNS}/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80`, alt: "Vanilla Musk Perfume bottle", position: 0 },
      { url: `${UNS}/photo-1541643600914-78b084683702?auto=format&fit=crop&w=800&q=80`, alt: "Perfume lifestyle", position: 1 },
    ],
    created_at: "2024-01-12T00:00:00Z",
    updated_at: "2024-01-12T00:00:00Z",
  },

  // ─── FRAGRANCES — Men's Perfume ──────────────────────────────────────────────
  {
    id: "prod-013",
    slug: "black-cedar-mens-eau-de-parfum",
    name: "Black Cedar Men's Eau de Parfum",
    short_description: "Bold, smoky, and undeniably masculine.",
    description:
      "Black Cedar is a powerful men's fragrance that commands attention. Opens with Black Pepper and Cardamom, deepens into a heart of Tobacco Leaf and Cedarwood, and settles into a rich base of Vetiver, Leather, and Musk. Up to 12-hour longevity. 50ml Eau de Parfum — for the man who makes an impression.",
    price: 6000,
    compare_at_price: 7000,
    sku: "SS-FM-001",
    stock_quantity: 18,
    is_featured: true,
    is_active: true,
    category_id: "cat-fragrance",
    tags: ["perfume", "mens perfume", "male perfume", "cedar", "oud", "fragrance", "bestseller"],
    images: [
      { url: `${UNS}/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80`, alt: "Black Cedar Mens Eau de Parfum", position: 0 },
      { url: `${UNS}/photo-1541643600914-78b084683702?auto=format&fit=crop&w=800&q=80`, alt: "Men's perfume bottle", position: 1 },
    ],
    created_at: "2024-01-13T00:00:00Z",
    updated_at: "2024-01-13T00:00:00Z",
  },
  {
    id: "prod-014",
    slug: "aqua-sport-mens-cologne",
    name: "Aqua Sport Men's Cologne",
    short_description: "Fresh, clean, and energising — perfect for everyday wear.",
    description:
      "A vibrant men's cologne built for the active lifestyle. Top notes of Sea Spray and Grapefruit burst into a heart of Neroli and Mint, drying down to a clean base of White Musk and Driftwood. Light, fresh, and long-lasting — ideal for the office, gym, or casual outings. 50ml Eau de Cologne.",
    price: 4500,
    compare_at_price: null,
    sku: "SS-FM-002",
    stock_quantity: 22,
    is_featured: false,
    is_active: true,
    category_id: "cat-fragrance",
    tags: ["perfume", "mens perfume", "male perfume", "cologne", "fresh", "fragrance"],
    images: [
      { url: `${UNS}/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80`, alt: "Aqua Sport Mens Cologne bottle", position: 0 },
      { url: `${UNS}/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80`, alt: "Cologne lifestyle", position: 1 },
    ],
    created_at: "2024-01-14T00:00:00Z",
    updated_at: "2024-01-14T00:00:00Z",
  },
];

// ─── Categories ───────────────────────────────────────────────────────────────

export const CATEGORIES = [
  { id: "cat-skincare",  slug: "skincare",    label: "Skincare" },
  { id: "cat-makeup",    slug: "makeup",      label: "Makeup" },
  { id: "cat-bags",      slug: "bags",        label: "Bags" },
  { id: "cat-fragrance", slug: "fragrances",  label: "Fragrances" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.is_featured && p.is_active);
}

export function getBestSellers(): Product[] {
  return PRODUCTS.filter((p) => p.tags.includes("bestseller") && p.is_active);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return PRODUCTS.filter((p) => p.category_id === categoryId && p.is_active);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.is_active &&
      (p.category_id === product.category_id ||
        p.tags.some((t) => product.tags.includes(t))),
  ).slice(0, limit);
}

export const SORT_OPTIONS = [
  { label: "Featured",        value: "featured" },
  { label: "Price: Low–High", value: "price-asc" },
  { label: "Price: High–Low", value: "price-desc" },
  { label: "Newest",          value: "newest" },
];

export function filterAndSort(
  products: Product[],
  {
    category,
    search,
    sort,
  }: { category?: string; search?: string; sort?: string },
): Product[] {
  let result = products.filter((p) => p.is_active);

  if (category && category !== "all") {
    const cat = CATEGORIES.find((c) => c.slug === category);
    if (cat) result = result.filter((p) => p.category_id === cat.id);
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.short_description ?? "").toLowerCase().includes(q) ||
        (p.description ?? "").toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q)),
    );
  }

  switch (sort) {
    case "price-asc":
      result = [...result].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result = [...result].sort((a, b) => b.price - a.price);
      break;
    case "newest":
      result = [...result].sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
      break;
    default:
      result = [...result].sort((a, b) =>
        a.is_featured === b.is_featured ? 0 : a.is_featured ? -1 : 1,
      );
  }

  return result;
}
