import type {
  CatalogFilters,
  CategoryId,
  Department,
  PriceRange,
  Product,
  SortKey,
} from "@/src/types";

export const CATEGORIES: { id: CategoryId; label: string; department: Department }[] = [
  { id: "mens-shoes", label: "Men's Shoes", department: "footwear" },
  { id: "womens-shoes", label: "Women's Shoes", department: "footwear" },
  { id: "kids-shoes", label: "Kids' Shoes", department: "footwear" },
  { id: "unstitched-suits", label: "Unstitched Suits", department: "clothing" },
  { id: "ready-to-wear", label: "Ready-to-Wear", department: "clothing" },
  { id: "kids-clothing", label: "Kids' Clothing", department: "clothing" },
];

export const CATEGORY_LABEL = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.label]),
) as Record<CategoryId, string>;

export const DEFAULT_FILTERS: CatalogFilters = {
  department: "all",
  category: "all",
  winter: false,
  seasonal: false,
  search: "",
  price: "all",
  sort: "popular",
  inStockOnly: false,
};

export const PRICE_RANGES: { id: PriceRange; label: string }[] = [
  { id: "all", label: "Any price" },
  { id: "under-2000", label: "Under Rs. 2,000" },
  { id: "2000-4000", label: "Rs. 2,000 – 4,000" },
  { id: "4000-plus", label: "Rs. 4,000 and above" },
];

export const SORT_OPTIONS: { id: SortKey; label: string }[] = [
  { id: "popular", label: "Most popular" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "newest", label: "Newest first" },
];

function inPriceRange(price: number, range: PriceRange): boolean {
  switch (range) {
    case "under-2000":
      return price < 2000;
    case "2000-4000":
      return price >= 2000 && price <= 4000;
    case "4000-plus":
      return price > 4000;
    default:
      return true;
  }
}

const normalize = (s: string) => s.toLowerCase().replace(/['’]/g, "");

export function applyFilters(products: Product[], f: CatalogFilters): Product[] {
  const tokens = normalize(f.search).split(/\s+/).filter(Boolean);

  const matched = products
    .map((product, index) => ({ product, index }))
    .filter(({ product: p }) => {
      if (f.department !== "all" && p.department !== f.department) return false;
      if (f.category !== "all" && p.category !== f.category) return false;
      if (f.winter && !p.winter) return false;
      if (f.seasonal && !p.seasonal) return false;
      if (f.inStockOnly && !p.inStock) return false;
      if (!inPriceRange(p.price, f.price)) return false;
      if (tokens.length > 0) {
        const haystack = normalize(
          `${p.name} ${p.style} ${p.description} ${CATEGORY_LABEL[p.category]} ${p.colors
            .map((c) => c.name)
            .join(" ")}`,
        );
        if (!tokens.every((t) => haystack.includes(t))) return false;
      }
      return true;
    });

  matched.sort((a, b) => {
    switch (f.sort) {
      case "price-asc":
        return a.product.price - b.product.price;
      case "price-desc":
        return b.product.price - a.product.price;
      case "newest":
        return Number(b.product.isNew) - Number(a.product.isNew) || a.index - b.index;
      default:
        return b.product.popularity - a.product.popularity;
    }
  });

  return matched.map((m) => m.product);
}
