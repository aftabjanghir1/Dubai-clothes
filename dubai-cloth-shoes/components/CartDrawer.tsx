"use client";

import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatPKR } from "@/src/lib/format";
import { MAX_QTY, useStore } from "@/src/lib/store";
import { orderLink } from "@/src/lib/whatsapp";
import Overlay from "./Overlay";
import ProductImage from "./ProductImage";
import WhatsAppIcon from "./WhatsAppIcon";

export default function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    setCheckoutOpen,
    items,
    hydrated,
    itemCount,
    subtotal,
    updateQuantity,
    updateSize,
    removeLine,
    clearCart,
    goToCatalog,
  } = useStore();

  const close = () => setCartOpen(false);

  const whatsappUrl = orderLink(items.map(({ line, product }) => ({ line, product })));

  return (
    <Overlay open={cartOpen} onClose={close} label="Shopping cart" variant="right">
      <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
          <ShoppingBag className="h-5 w-5 text-cobalt" /> Your cart
          {itemCount > 0 && <span className="rounded-full bg-marigold px-2 py-0.5 text-xs font-bold text-ink">{itemCount}</span>}
        </h2>
        <button type="button" onClick={close} aria-label="Close cart" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-mist">
          <X className="h-5 w-5" />
        </button>
      </div>

      {!hydrated ? (
        <div className="flex-1 space-y-4 p-5" aria-label="Loading cart">
          {[0, 1].map((i) => (
            <div key={i} className="flex animate-pulse gap-3">
              <div className="h-20 w-20 rounded-xl bg-mist" />
              <div className="flex-1 space-y-2 pt-1">
                <div className="h-4 w-3/4 rounded bg-mist" />
                <div className="h-3 w-1/2 rounded bg-mist" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-t-full rounded-b-2xl bg-cobalt-soft text-cobalt">
            <ShoppingBag className="h-7 w-7" />
          </span>
          <h3 className="text-lg font-semibold text-ink">Your cart is empty</h3>
          <p className="text-sm text-ink/65">Pick a pair of shoes or an outfit and it will show up here.</p>
          <button
            type="button"
            onClick={() => {
              close();
              goToCatalog();
            }}
            className="rounded-full bg-cobalt px-6 py-2.5 text-sm font-semibold text-white hover:bg-cobalt-dark"
          >
            Browse products
          </button>
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-5">
            {items.map(({ key, line, product }) => (
              <li key={key} className="flex gap-3 py-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-mist">
                  <ProductImage src={product.images[0]} alt={product.name} sizes="96px" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold leading-snug text-ink">{product.name}</h3>
                    <button type="button" onClick={() => removeLine(key)} aria-label={`Remove ${product.name} from cart`} className="text-ink/40 hover:text-rose">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs text-ink/60">Color: {line.color}</p>
                  <div className="flex items-center gap-2 text-xs text-ink/60">
                    <label htmlFor={`size-${key}`}>{product.sizeLabel}:</label>
                    <select
                      id={`size-${key}`}
                      value={line.size}
                      onChange={(e) => updateSize(key, e.target.value)}
                      className="rounded-lg border border-ink/15 bg-white px-2 py-1 text-xs font-medium text-ink outline-none focus:border-cobalt"
                    >
                      {product.sizes.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-ink/15">
                      <button type="button" onClick={() => updateQuantity(key, line.quantity - 1)} aria-label="Decrease quantity" className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-mist">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-7 text-center text-sm font-semibold">{line.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(key, line.quantity + 1)}
                        disabled={line.quantity >= MAX_QTY}
                        aria-label="Increase quantity"
                        className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-mist disabled:opacity-30"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-sm font-bold text-cobalt">{formatPKR(product.price * line.quantity)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="space-y-3 border-t border-ink/10 bg-mist px-5 py-4">
            <dl className="space-y-1 text-sm">
              <div className="flex justify-between text-ink/70">
                <dt>Subtotal</dt>
                <dd>{formatPKR(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-ink/70">
                <dt>Delivery</dt>
                <dd>Confirmed on WhatsApp</dd>
              </div>
              <div className="flex justify-between border-t border-ink/10 pt-2 text-base font-bold text-ink">
                <dt>Total</dt>
                <dd>{formatPKR(subtotal)}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() => {
                close();
                setCheckoutOpen(true);
              }}
              className="w-full rounded-full bg-cobalt px-5 py-3 font-semibold text-white transition hover:bg-cobalt-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cobalt/30"
            >
              Checkout with Cash on Delivery
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-semibold text-white transition hover:bg-whatsapp-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-whatsapp/40"
            >
              <WhatsAppIcon className="h-5 w-5" /> Order via WhatsApp
            </a>
            <button type="button" onClick={clearCart} className="w-full text-center text-xs font-medium text-ink/55 hover:text-rose hover:underline">
              Empty cart
            </button>
          </div>
        </>
      )}
    </Overlay>
  );
}
