"use client";

import { useState } from "react";
import { Check, Minus, Plus, Ruler, ShoppingBag, X } from "lucide-react";
import { getProduct } from "@/src/data/products";
import { CATEGORY_LABEL } from "@/src/lib/catalog";
import { discountPercent, formatPKR } from "@/src/lib/format";
import { MAX_QTY, useStore } from "@/src/lib/store";
import { orderLink } from "@/src/lib/whatsapp";
import type { Product } from "@/src/types";
import Overlay from "./Overlay";
import ProductImage from "./ProductImage";
import SizeGuide from "./SizeGuide";
import WhatsAppIcon from "./WhatsAppIcon";

function Details({ product }: { product: Product }) {
  const { addToCart, closeQuickView, setCartOpen, notify } = useStore();
  const [imageIndex, setImageIndex] = useState(0);
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : "");
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const [guideOpen, setGuideOpen] = useState(false);

  const off = discountPercent(product);
  const optionNoun = product.sizeLabel === "Fabric" ? "fabric" : "size";

  const validate = (): boolean => {
    if (!size) {
      setError(`Please select a ${optionNoun} first.`);
      return false;
    }
    setError("");
    return true;
  };

  const handleAdd = () => {
    if (!validate()) return;
    addToCart({ productId: product.id, size, color, quantity });
    notify(`${product.name} added to cart`);
    closeQuickView();
    setCartOpen(true);
  };

  const handleWhatsApp = () => {
    if (!validate()) return;
    const url = orderLink([{ product, line: { productId: product.id, size, color, quantity } }]);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid md:grid-cols-2">
      <div className="relative p-4 md:p-6">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-mist">
          <ProductImage src={product.images[imageIndex]} alt={`${product.name}, image ${imageIndex + 1}`} priority sizes="(min-width: 768px) 40vw, 90vw" />
          {off > 0 && <span className="absolute left-3 top-3 rounded-full bg-rose px-3 py-1 text-xs font-bold text-white">{off}% off</span>}
        </div>
        {product.images.length > 1 && (
          <div className="mt-3 flex gap-2">
            {product.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setImageIndex(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === imageIndex}
                className={`relative h-16 w-16 overflow-hidden rounded-xl border-2 ${i === imageIndex ? "border-cobalt" : "border-transparent opacity-70 hover:opacity-100"}`}
              >
                <ProductImage src={src} alt="" sizes="64px" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4 p-5 pt-2 md:p-6 md:pl-2">
        <div>
          <p className="text-sm text-ink/60">
            {CATEGORY_LABEL[product.category]} · {product.style}
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold leading-tight text-ink">{product.name}</h2>
          <div className="mt-2 flex items-baseline gap-3">
            <span className="text-2xl font-bold text-cobalt">{formatPKR(product.price)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-base text-ink/45 line-through">{formatPKR(product.originalPrice)}</span>
            )}
          </div>
          <p className={`mt-1 text-sm font-medium ${product.inStock ? (product.lowStock ? "text-marigold-dark" : "text-turquoise-dark") : "text-rose"}`}>
            {product.inStock ? (product.lowStock ? "Only a few left (demo data)" : "In stock (demo data)") : "Out of stock (demo data)"}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-ink/75">{product.description}</p>

        <fieldset>
          <legend className="mb-2 flex w-full items-center justify-between text-sm font-semibold text-ink">
            <span>{product.sizeLabel}</span>
            {product.department === "footwear" && (
              <button type="button" onClick={() => setGuideOpen((o) => !o)} aria-expanded={guideOpen} className="flex items-center gap-1 text-xs font-semibold text-cobalt hover:underline">
                <Ruler className="h-3.5 w-3.5" /> Size guide
              </button>
            )}
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSize(s);
                  setError("");
                }}
                aria-pressed={size === s}
                className={`min-w-11 rounded-xl border px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt ${
                  size === s ? "border-cobalt bg-cobalt text-white" : "border-ink/15 bg-white text-ink hover:border-cobalt/60"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {guideOpen && product.department === "footwear" && <SizeGuide kidsSizes={product.category === "kids-shoes"} />}
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-ink">
            Color: <span className="font-normal text-ink/70">{color}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setColor(c.name)}
                aria-label={c.name}
                aria-pressed={color === c.name}
                title={c.name}
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt ${color === c.name ? "border-cobalt" : "border-ink/15"}`}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-ink/10" style={{ backgroundColor: c.hex }}>
                  {color === c.name && <Check className="h-3.5 w-3.5" style={{ color: ["#f4f4f2", "#e9dcc3", "#e8a9b5", "#d9a21b", "#c19a6b"].includes(c.hex) ? "#0e1a33" : "#ffffff" }} />}
                </span>
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <p className="mb-2 text-sm font-semibold text-ink">Quantity</p>
          <div className="inline-flex items-center rounded-full border border-ink/15">
            <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-mist">
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-10 text-center font-semibold" aria-live="polite">
              {quantity}
            </span>
            <button type="button" onClick={() => setQuantity((q) => Math.min(MAX_QTY, q + 1))} aria-label="Increase quantity" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-mist">
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        {error && (
          <p role="alert" className="rounded-xl bg-rose-soft px-3 py-2 text-sm font-medium text-rose">
            {error}
          </p>
        )}

        <div className="mt-auto flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={handleAdd}
            disabled={!product.inStock}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-cobalt px-5 py-3 font-semibold text-white transition hover:bg-cobalt-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cobalt/30 disabled:cursor-not-allowed disabled:bg-ink/20"
          >
            <ShoppingBag className="h-5 w-5" /> Add to cart
          </button>
          <button
            type="button"
            onClick={handleWhatsApp}
            disabled={!product.inStock}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-semibold text-white transition hover:bg-whatsapp-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-whatsapp/40 disabled:cursor-not-allowed disabled:bg-ink/20"
          >
            <WhatsAppIcon className="h-5 w-5" /> Order via WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductModal() {
  const { quickViewId, closeQuickView } = useStore();
  const product = quickViewId ? getProduct(quickViewId) : undefined;

  return (
    <Overlay open={Boolean(product)} onClose={closeQuickView} label={product ? `${product.name} details` : "Product details"}>
      {product && (
        <>
          <button
            type="button"
            onClick={closeQuickView}
            aria-label="Close product details"
            className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow hover:bg-mist"
          >
            <X className="h-5 w-5" />
          </button>
          <Details key={product.id} product={product} />
        </>
      )}
    </Overlay>
  );
}
