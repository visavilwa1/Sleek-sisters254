import type { Product } from "@/types";

const UNS = "https://images.unsplash.com";

export const PRODUCTS: Product[] = [
  // ─── SKINCARE ────────────────────────────────────────────────────────────────
  {
    id: "prod-001",
    slug: "vitamin-c-brightening-serum",
    name: "Vitamin C Brightening Serum",
    short_description: "Fade dark spots and reveal radiant, glass skin.",
    description:
      "Our cult-favourite Vitamin C Brightening Serum is formulated with 15% stabilised L-Ascorbic Acid, Niacinamide, and African Marula Oil. It works to fade hyperpigmentation, even skin tone, and boost collagen production — giving you luminous, youthful skin in as little as 2 weeks. Lightweight, fast-absorbing, and suitable for all skin types.",
    price: 2800,
    compare_at_price: 3500,
    sku: "SS-SK-001",
    stock_quantity: 48,
    is_featured: true,
    is_active: true,
    category_id: "cat-skincare",
    tags: ["brightening", "serum", "vitamin c", "dark spots", "bestseller"],
    images: [
      { url: `${UNS}/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80`, alt: "Vitamin C Brightening Serum bottle", position: 0 },
      { url: `${UNS}/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80`, alt: "Serum texture close-up", position: 1 },
      { url: `${UNS}/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80`, alt: "Serum on skin", position: 2 },
    ],
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "prod-002",
    slug: "deep-hydration-moisturizer",
    name: "Deep Hydration Moisturizer",
    short_description: "24-hour moisture lock for plump, supple skin.",
    description:
      "A rich yet lightweight moisturizer powered by Hyaluronic Acid, Shea Butter, and Baobab Extract. This formula penetrates deep into the skin barrier to provide sustained 24-hour hydration, reduce fine lines, and leave skin feeling velvety soft. Fragrance-free and dermatologist-tested.",
    price: 3200,
    compare_at_price: null,
    sku: "SS-SK-002",
    stock_quantity: 32,
    is_featured: true,
    is_active: true,
    category_id: "cat-skincare",
    tags: ["moisturizer", "hydration", "hyaluronic acid", "dry skin"],
    images: [
      { url: `${UNS}/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80`, alt: "Deep Hydration Moisturizer jar", position: 0 },
      { url: `${UNS}/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80`, alt: "Moisturizer texture", position: 1 },
    ],
    created_at: "2024-01-02T00:00:00Z",
    updated_at: "2024-01-02T00:00:00Z",
  },
  {
    id: "prod-003",
    slug: "rose-honey-gentle-cleanser",
    name: "Rose & Honey Gentle Cleanser",
    short_description: "A calming milk cleanser that melts away impurities.",
    description:
      "Infused with Rosa Damascena Water and raw Kenyan Honey, this gentle milk cleanser dissolves makeup, sunscreen, and daily grime without stripping your skin's natural moisture barrier. pH-balanced and enriched with Aloe Vera and Chamomile, it leaves skin feeling clean, calm, and never tight.",
    price: 1800,
    compare_at_price: 2200,
    sku: "SS-SK-003",
    stock_quantity: 60,
    is_featured: false,
    is_active: true,
    category_id: "cat-skincare",
    tags: ["cleanser", "rose", "gentle", "sensitive skin", "bestseller"],
    images: [
      { url: `${UNS}/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80`, alt: "Rose Honey Cleanser bottle", position: 0 },
      { url: `${UNS}/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80`, alt: "Cleanser lather", position: 1 },
    ],
    created_at: "2024-01-03T00:00:00Z",
    updated_at: "2024-01-03T00:00:00Z",
  },
  {
    id: "prod-004",
    slug: "bakuchiol-renewal-face-oil",
    name: "Bakuchiol Renewal Face Oil",
    short_description: "Nature's retinol — renew without the irritation.",
    description:
      "Bakuchiol, the plant-based alternative to retinol, meets the nourishing power of Rosehip, Jojoba, and Moringa oils. This luxurious face oil stimulates cell turnover, plumps fine lines, and evens skin tone overnight — with zero redness or flaking. Safe for pregnant and sensitive skin.",
    price: 3800,
    compare_at_price: 4500,
    sku: "SS-SK-004",
    stock_quantity: 25,
    is_featured: true,
    is_active: true,
    category_id: "cat-skincare",
    tags: ["face oil", "bakuchiol", "anti-aging", "rosehip", "overnight"],
    images: [
      { url: `${UNS}/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80`, alt: "Bakuchiol Face Oil dropper bottle", position: 0 },
      { url: `${UNS}/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80`, alt: "Oil texture", position: 1 },
    ],
    created_at: "2024-01-04T00:00:00Z",
    updated_at: "2024-01-04T00:00:00Z",
  },
  {
    id: "prod-005",
    slug: "niacinamide-pore-refining-toner",
    name: "Niacinamide Pore-Refining Toner",
    short_description: "Minimise pores and control shine effortlessly.",
    description:
      "10% Niacinamide paired with Witch Hazel, Green Tea Extract, and African Violet Leaf Water. This alcohol-free toner visibly minimises pores, reduces excess sebum, and strengthens the skin barrier — perfect for oily, combination, and blemish-prone skin types.",
    price: 1600,
    compare_at_price: null,
    sku: "SS-SK-005",
    stock_quantity: 40,
    is_featured: false,
    is_active: true,
    category_id: "cat-skincare",
    tags: ["toner", "niacinamide", "pores", "oily skin", "acne"],
    images: [
      { url: `${UNS}/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80`, alt: "Niacinamide Toner bottle", position: 0 },
      { url: `${UNS}/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80`, alt: "Toner application", position: 1 },
    ],
    created_at: "2024-01-05T00:00:00Z",
    updated_at: "2024-01-05T00:00:00Z",
  },

  // ─── BODY CARE ───────────────────────────────────────────────────────────────
  {
    id: "prod-006",
    slug: "african-shea-body-butter",
    name: "African Shea Body Butter",
    short_description: "Deeply nourishing body butter that melts into skin.",
    description:
      "Hand-sourced raw Shea Butter from Northern Ghana whipped with Mango Butter, Coconut Oil, and a hint of Jasmine and Vanilla. This rich body butter absorbs quickly without greasiness, locking in moisture for up to 48 hours. Perfect for dry elbows, knees, and heels.",
    price: 1500,
    compare_at_price: 1800,
    sku: "SS-BC-001",
    stock_quantity: 75,
    is_featured: false,
    is_active: true,
    category_id: "cat-body",
    tags: ["body butter", "shea", "dry skin", "moisturizing", "bestseller"],
    images: [
      { url: `${UNS}/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80`, alt: "African Shea Body Butter jar", position: 0 },
      { url: `${UNS}/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80`, alt: "Body butter texture", position: 1 },
    ],
    created_at: "2024-01-06T00:00:00Z",
    updated_at: "2024-01-06T00:00:00Z",
  },
  {
    id: "prod-007",
    slug: "coffee-brown-sugar-body-scrub",
    name: "Coffee & Brown Sugar Body Scrub",
    short_description: "Reveal silky-smooth skin with every scrub.",
    description:
      "Freshly ground Kenyan Arabica Coffee and raw Brown Sugar exfoliate dead skin cells while Sweet Almond Oil and Vitamin E deeply nourish. This invigorating scrub reduces the appearance of cellulite, stretch marks, and uneven skin tone — leaving your body gleaming and silky soft.",
    price: 1200,
    compare_at_price: null,
    sku: "SS-BC-002",
    stock_quantity: 50,
    is_featured: true,
    is_active: true,
    category_id: "cat-body",
    tags: ["scrub", "coffee", "exfoliant", "cellulite", "glow"],
    images: [
      { url: `${UNS}/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80`, alt: "Coffee Body Scrub jar", position: 0 },
      { url: `${UNS}/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80`, alt: "Coffee scrub texture", position: 1 },
    ],
    created_at: "2024-01-07T00:00:00Z",
    updated_at: "2024-01-07T00:00:00Z",
  },
  {
    id: "prod-008",
    slug: "ylang-ylang-body-glow-oil",
    name: "Ylang Ylang Body Glow Oil",
    short_description: "Luminous, satin skin with a sensual floral scent.",
    description:
      "A silky body oil blended with Jojoba, Sweet Almond, and Ylang Ylang essential oil. Enriched with skin-illuminating Mica, it leaves a subtle golden sheen on the skin — perfect for a night out or everyday glow. Non-greasy and fast-absorbing.",
    price: 2200,
    compare_at_price: 2600,
    sku: "SS-BC-003",
    stock_quantity: 30,
    is_featured: false,
    is_active: true,
    category_id: "cat-body",
    tags: ["body oil", "glow", "ylang ylang", "luminous", "fragrance"],
    images: [
      { url: `${UNS}/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80`, alt: "Ylang Ylang Body Oil bottle", position: 0 },
      { url: `${UNS}/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80`, alt: "Body oil glow", position: 1 },
    ],
    created_at: "2024-01-08T00:00:00Z",
    updated_at: "2024-01-08T00:00:00Z",
  },

  // ─── HAIR CARE ───────────────────────────────────────────────────────────────
  {
    id: "prod-009",
    slug: "castor-argan-growth-oil",
    name: "Castor & Argan Hair Growth Oil",
    short_description: "Stimulate growth and restore shine to every strand.",
    description:
      "A potent blend of Jamaican Black Castor Oil, Argan Oil, Rosemary, and Peppermint to stimulate the scalp, strengthen hair follicles, and reduce breakage. Use as a scalp treatment or hair mask to promote healthier, longer, thicker hair. Suitable for all hair types.",
    price: 1800,
    compare_at_price: 2200,
    sku: "SS-HC-001",
    stock_quantity: 55,
    is_featured: false,
    is_active: true,
    category_id: "cat-hair",
    tags: ["hair oil", "castor", "growth", "scalp", "bestseller"],
    images: [
      { url: `${UNS}/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80`, alt: "Castor Argan Hair Oil bottle", position: 0 },
      { url: `${UNS}/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80`, alt: "Hair oil application", position: 1 },
    ],
    created_at: "2024-01-09T00:00:00Z",
    updated_at: "2024-01-09T00:00:00Z",
  },
  {
    id: "prod-010",
    slug: "baobab-deep-conditioning-mask",
    name: "Baobab Deep Conditioning Mask",
    short_description: "Restore moisture, shine, and strength to damaged hair.",
    description:
      "African Baobab Oil, Avocado Butter, and Keratin work together in this ultra-rich mask to repair heat and chemical damage, smooth frizz, and restore elasticity. Use weekly for salon-quality results at home. Suitable for natural, relaxed, and colour-treated hair.",
    price: 2000,
    compare_at_price: null,
    sku: "SS-HC-002",
    stock_quantity: 35,
    is_featured: true,
    is_active: true,
    category_id: "cat-hair",
    tags: ["hair mask", "baobab", "conditioning", "damaged hair", "frizz"],
    images: [
      { url: `${UNS}/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80`, alt: "Baobab Hair Mask jar", position: 0 },
      { url: `${UNS}/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80`, alt: "Hair mask texture", position: 1 },
    ],
    created_at: "2024-01-10T00:00:00Z",
    updated_at: "2024-01-10T00:00:00Z",
  },

  // ─── LIP CARE ────────────────────────────────────────────────────────────────
  {
    id: "prod-011",
    slug: "honey-tinted-lip-nourisher",
    name: "Honey Tinted Lip Nourisher",
    short_description: "Plump, tinted lips with a glossy, kissable finish.",
    description:
      "A sheer tinted balm crafted from raw Kenyan Honey, Vitamin E, and Shea Butter. Available in Rosewood, Berry Kiss, and Nude Petal — it delivers a wash of beautiful colour while deeply moisturising and protecting lips from dryness and UV damage.",
    price: 800,
    compare_at_price: 950,
    sku: "SS-LC-001",
    stock_quantity: 90,
    is_featured: false,
    is_active: true,
    category_id: "cat-lip",
    tags: ["lip balm", "tinted", "honey", "plumping", "bestseller"],
    images: [
      { url: `${UNS}/photo-1586495777744-4e6232bf2f8b?auto=format&fit=crop&w=800&q=80`, alt: "Honey Tinted Lip Nourisher", position: 0 },
      { url: `${UNS}/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80`, alt: "Lip balm texture", position: 1 },
    ],
    created_at: "2024-01-11T00:00:00Z",
    updated_at: "2024-01-11T00:00:00Z",
  },
  {
    id: "prod-012",
    slug: "vanilla-sugar-lip-scrub",
    name: "Vanilla Sugar Lip Scrub",
    short_description: "Exfoliate and soften lips with a dessert-worthy scent.",
    description:
      "Fine cane sugar crystals infused with Madagascar Vanilla and Sweet Almond Oil gently buff away dry, flaky skin to reveal pillowy-soft lips. Use 2–3 times a week before applying your lip balm for the most kissable pout. Completely edible — no nasties.",
    price: 600,
    compare_at_price: null,
    sku: "SS-LC-002",
    stock_quantity: 70,
    is_featured: false,
    is_active: true,
    category_id: "cat-lip",
    tags: ["lip scrub", "vanilla", "exfoliant", "sugar", "edible"],
    images: [
      { url: `${UNS}/photo-1586495777744-4e6232bf2f8b?auto=format&fit=crop&w=800&q=80`, alt: "Vanilla Sugar Lip Scrub jar", position: 0 },
      { url: `${UNS}/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80`, alt: "Lip scrub texture", position: 1 },
    ],
    created_at: "2024-01-12T00:00:00Z",
    updated_at: "2024-01-12T00:00:00Z",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export const CATEGORIES = [
  { id: "cat-skincare", slug: "skincare", label: "Skincare" },
  { id: "cat-body",     slug: "body-care", label: "Body Care" },
  { id: "cat-hair",     slug: "hair-care", label: "Hair Care" },
  { id: "cat-lip",      slug: "lip-care",  label: "Lip Care" },
];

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
  { label: "Featured",       value: "featured" },
  { label: "Price: Low–High", value: "price-asc" },
  { label: "Price: High–Low", value: "price-desc" },
  { label: "Newest",         value: "newest" },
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
