export type Category =
  | "Men" | "Women" | "Kids" | "Casual" | "Sneakers" | "Formal" | "Seasonal";

export interface Product {
  id: string;
  name: string;
  category: Category;
  audience: "Men" | "Women" | "Kids";
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  sizes: string[];
  colors: string[];
  inStock: boolean;
  featured: boolean;
  isNew: boolean;
}
export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}
export interface CheckoutDetails {
  fullName: string;
  phone: string;
  whatsapp: string;
  address: string;
  city: string;
  notes: string;
}
