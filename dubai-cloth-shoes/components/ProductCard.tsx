"use client";

import { discountPercent, formatPKR } from "@/src/lib/format";
import { useStore } from "@/src/lib/store";
import type { Product } from "@/src/types";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }: { product: Product }) {
  const { openQuickView } = useStore();
  const off = discountPercent(product);
  const shownSizes = product.sizes.slice(0, 4);
  const extraSizes = product.sizes.length - shownSizes.length;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <button
        type="button"
        onClick={() => openQuickView(product.id)}
        className="relative block aspect-square overflow-hidden bg-mist text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cobalt"
        aria-label={`Quick view: ${product.name}`}
      >
        <ProductImage src={product.images[0]} alt={product.name} className="object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-2 top-2 flex flex-col items-start gap-1">
          {off > 0 && <span className="rounded-full bg-rose px-2.5 py-1 text-xs font-bold text-white">{off}% off</span>}
          {product.isNew && <span className="rounded-full bg-marigold px-2.5 py-1 text-xs font-bold text-ink">New</span>}
          {product.winter && <span className="rounded-full bg-turquoise px-2.5 py-1 text-xs font-bold text-white">Winter</span>}
        </span>
        {!product.inStock && (
          <span className="absolute inset-0 flex items-center justify-center bg-white/70 text-sm font-bold text-ink">Out of stock</span>
        )}
      </button>

      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <p className="text-xs text-ink/55">{product.style}</p>
        <h3 className="text-sm font-semibold leading-snug text-ink sm:text-base">{product.name}</h3>

        <div className="flex items-baseline gap-2">
          <span className="text-base font-bold text-cobalt sm:text-lg">{formatPKR(product.price)}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs text-ink/45 line-through sm:text-sm">{formatPKR(product.originalPrice)}</span>
          )}
        </div>

        <div className="flex items-center gap-1.5" aria-label={`Colors: ${product.colors.map((c) => c.name).join(", ")}`}>
          {product.colors.slice(0, 5).map((c) => (
            <span key={c.name} title={c.name} className="h-4 w-4 rounded-full border border-ink/15" style={{ backgroundColor: c.hex }} />
          ))}
        </div>

        <div className="flex flex-wrap gap-1 text-[11px] text-ink/65">
          {shownSizes.map((s) => (
            <span key={s} className="rounded-md bg-mist px-1.5 py-0.5">
              {s}
            </span>
          ))}
          {extraSizes > 0 && <span className="px-1 py-0.5">+{extraSizes}</span>}
        </div>

        <p className={`text-xs font-medium ${product.inStock ? (product.lowStock ? "text-marigold-dark" : "text-turquoise-dark") : "text-rose"}`}>
          {product.inStock ? (product.lowStock ? "Few left" : "In stock") : "Out of stock"}
        </p>

        <button
          type="button"
          onClick={() => openQuickView(product.id)}
          disabled={!product.inStock}
          className="mt-auto rounded-full bg-cobalt px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cobalt-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cobalt/30 disabled:cursor-not-allowed disabled:bg-ink/20"
        >
          {product.inStock ? "Choose size & add" : "Unavailable"}
        </button>
      </div>
    </article>
  );
}
