export type Department = "footwear" | "clothing";

export type CategoryId =
  | "mens-shoes"
  | "womens-shoes"
  | "kids-shoes"
  | "unstitched-suits"
  | "ready-to-wear"
  | "kids-clothing";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  department: Department;
  category: CategoryId;
  /** Short product type, e.g. "Sneakers", "Slip-ons", "Lawn suit". */
  style: string;
  description: string;
  /** Price in PKR. */
  price: number;
  /** Original price in PKR, shown struck through when higher than price. */
  originalPrice?: number;
  images: string[];
  /** Label for the option picker: shoe size, garment size or fabric. */
  sizeLabel: "Shoe size" | "Size" | "Fabric";
  sizes: string[];
  colors: ProductColor[];
  inStock: boolean;
  lowStock?: boolean;
  featured: boolean;
  isNew: boolean;
  winter: boolean;
  seasonal: boolean;
  /** Higher = more popular. Used for "Popular" sorting. */
  popularity: number;
}

export interface CartLine {
  productId: string;
  size: string;
  color: string;
  quantity: number;
}

export type SortKey = "popular" | "price-asc" | "price-desc" | "newest";
export type PriceRange = "all" | "under-2000" | "2000-4000" | "4000-plus";

export interface CatalogFilters {
  department: Department | "all";
  category: CategoryId | "all";
  winter: boolean;
  seasonal: boolean;
  search: string;
  price: PriceRange;
  sort: SortKey;
  inStockOnly: boolean;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  whatsapp: string;
  address: string;
  city: string;
  notes: string;
}
