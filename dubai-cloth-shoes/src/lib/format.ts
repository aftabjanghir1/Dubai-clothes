import type { Product } from "@/src/types";

/** Formats an amount as "Rs. 2,500". Uses en-US grouping so server and client output match. */
export function formatPKR(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString("en-US")}`;
}

export function discountPercent(product: Pick<Product, "price" | "originalPrice">): number {
  if (!product.originalPrice || product.originalPrice <= product.price) return 0;
  return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
}
