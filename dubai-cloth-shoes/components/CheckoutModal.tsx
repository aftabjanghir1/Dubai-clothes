"use client";

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Loader2, X } from "lucide-react";
import { formatPKR } from "@/src/lib/format";
import { useStore } from "@/src/lib/store";
import { orderLink } from "@/src/lib/whatsapp";
import type { CustomerDetails } from "@/src/types";
import Overlay from "./Overlay";
import ProductImage from "./ProductImage";
import WhatsAppIcon from "./WhatsAppIcon";

type Errors = Partial<Record<keyof CustomerDetails, string>>;

const EMPTY: CustomerDetails = { fullName: "", phone: "", whatsapp: "", address: "", city: "Multan", notes: "" };

// Accepts 03XXXXXXXXX, +923XXXXXXXXX, 923XXXXXXXXX and 00923XXXXXXXXX (spaces and dashes allowed).
const PK_MOBILE = /^(?:\+92|0092|92|0)3\d{9}$/;
const cleanPhone = (v: string) => v.replace(/[\s-]/g, "");

function validate(v: CustomerDetails): Errors {
  const e: Errors = {};
  if (v.fullName.trim().length < 3) e.fullName = "Enter your full name (at least 3 characters).";
  if (!PK_MOBILE.test(cleanPhone(v.phone))) e.phone = "Enter a valid mobile number, e.g. 0300-1234567.";
  if (v.whatsapp.trim() && !PK_MOBILE.test(cleanPhone(v.whatsapp))) e.whatsapp = "Enter a valid WhatsApp number or leave this empty.";
  if (v.address.trim().length < 10) e.address = "Enter the complete delivery address (house, street, area).";
  if (v.city.trim().length < 2) e.city = "Enter your city.";
  return e;
}

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-ink">
        {label} {optional && <span className="font-normal text-ink/50">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs font-medium text-rose">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass = (hasError: boolean) =>
  `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 ${
    hasError ? "border-rose focus:ring-rose/20" : "border-ink/15 focus:border-cobalt focus:ring-cobalt/20"
  }`;

export default function CheckoutModal() {
  const { checkoutOpen, setCheckoutOpen, items, subtotal, clearCart, notify } = useStore();
  const [values, setValues] = useState<CustomerDetails>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const close = () => {
    setCheckoutOpen(false);
    setSentUrl(null);
    setSubmitting(false);
  };

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof CustomerDetails]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      notify("Please fix the highlighted fields.", "error");
      const firstKey = (Object.keys(found) as (keyof CustomerDetails)[])[0];
      document.getElementById(`checkout-${firstKey}`)?.focus();
      return;
    }
    if (items.length === 0) {
      notify("Your cart is empty.", "error");
      return;
    }
    setSubmitting(true);
    const url = orderLink(
      items.map(({ line, product }) => ({ line, product })),
      values,
    );
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitting(false);
  };

  return (
    <Overlay open={checkoutOpen} onClose={close} label="Cash on Delivery checkout">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink/10 bg-white px-5 py-4">
        <h2 className="font-display text-xl font-bold text-ink">Cash on Delivery checkout</h2>
        <button type="button" onClick={close} aria-label="Close checkout" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-mist">
          <X className="h-5 w-5" />
        </button>
      </div>

      {sentUrl ? (
        <div className="flex flex-col items-center gap-4 px-6 py-12 text-center">
          <CheckCircle2 className="h-14 w-14 text-turquoise" />
          <h3 className="font-display text-2xl font-bold text-ink">Your order message is ready</h3>
          <p className="max-w-md text-sm leading-relaxed text-ink/70">
            WhatsApp should have opened with your order details. <strong>Press send in WhatsApp</strong> to share it with the shop.
            Your order is not confirmed yet. Dubai Cloth &amp; Shoes will reply to confirm availability, delivery charges and timing.
          </p>
          <a
            href={sentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 font-semibold text-white hover:bg-whatsapp-dark"
          >
            <WhatsAppIcon className="h-5 w-5" /> Open WhatsApp again
          </a>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <button
              type="button"
              onClick={() => {
                clearCart();
                close();
                notify("Cart cleared");
              }}
              className="font-semibold text-cobalt hover:underline"
            >
              I sent it, clear my cart
            </button>
            <button type="button" onClick={close} className="font-semibold text-ink/60 hover:underline">
              Keep my cart
            </button>
          </div>
        </div>
      ) : items.length === 0 ? (
        <div className="px-6 py-14 text-center">
          <p className="text-ink/70">Your cart is empty. Add a product before checking out.</p>
          <button type="button" onClick={close} className="mt-4 rounded-full bg-cobalt px-6 py-2.5 text-sm font-semibold text-white">
            Back to shop
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="grid gap-6 p-5 md:grid-cols-[1.2fr_1fr] md:p-6">
          <div className="space-y-4">
            <Field id="checkout-fullName" label="Full name" error={errors.fullName}>
              <input id="checkout-fullName" name="fullName" value={values.fullName} onChange={onChange} autoComplete="name" aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? "checkout-fullName-error" : undefined} className={inputClass(Boolean(errors.fullName))} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="checkout-phone" label="Phone number" error={errors.phone}>
                <input id="checkout-phone" name="phone" type="tel" inputMode="tel" value={values.phone} onChange={onChange} autoComplete="tel" placeholder="0300-1234567" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "checkout-phone-error" : undefined} className={inputClass(Boolean(errors.phone))} />
              </Field>
              <Field id="checkout-whatsapp" label="WhatsApp number" optional error={errors.whatsapp}>
                <input id="checkout-whatsapp" name="whatsapp" type="tel" inputMode="tel" value={values.whatsapp} onChange={onChange} placeholder="If different" aria-invalid={Boolean(errors.whatsapp)} aria-describedby={errors.whatsapp ? "checkout-whatsapp-error" : undefined} className={inputClass(Boolean(errors.whatsapp))} />
              </Field>
            </div>
            <Field id="checkout-address" label="Complete delivery address" error={errors.address}>
              <textarea id="checkout-address" name="address" rows={3} value={values.address} onChange={onChange} autoComplete="street-address" placeholder="House no., street, area, landmark" aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? "checkout-address-error" : undefined} className={inputClass(Boolean(errors.address))} />
            </Field>
            <Field id="checkout-city" label="City" error={errors.city}>
              <input id="checkout-city" name="city" value={values.city} onChange={onChange} autoComplete="address-level2" aria-invalid={Boolean(errors.city)} aria-describedby={errors.city ? "checkout-city-error" : undefined} className={inputClass(Boolean(errors.city))} />
            </Field>
            <Field id="checkout-notes" label="Additional order notes" optional>
              <textarea id="checkout-notes" name="notes" rows={2} value={values.notes} onChange={onChange} placeholder="Preferred delivery time, alternative color, etc." className={inputClass(false)} />
            </Field>
          </div>

          <aside className="h-fit rounded-2xl bg-mist p-4" aria-label="Order summary">
            <h3 className="font-semibold text-ink">Order summary</h3>
            <ul className="mt-3 divide-y divide-ink/10">
              {items.map(({ key, line, product }) => (
                <li key={key} className="flex gap-3 py-3">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white">
                    <ProductImage src={product.images[0]} alt="" sizes="56px" />
                  </div>
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="font-medium leading-snug text-ink">{product.name}</p>
                    <p className="text-xs text-ink/60">
                      {product.sizeLabel === "Fabric" ? "Fabric" : "Size"}: {line.size} · {line.color} · Qty {line.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-ink">{formatPKR(product.price * line.quantity)}</p>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex justify-between border-t border-ink/10 pt-3 text-base font-bold text-ink">
              <span>Total</span>
              <span>{formatPKR(subtotal)}</span>
            </div>
            <p className="mt-2 text-xs text-ink/60">Payment: Cash on Delivery. Delivery charges, if any, are confirmed by the shop on WhatsApp.</p>
            <button
              type="submit"
              disabled={submitting}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-semibold text-white transition hover:bg-whatsapp-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-whatsapp/40 disabled:opacity-60"
            >
              {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <WhatsAppIcon className="h-5 w-5" />}
              {submitting ? "Preparing message..." : "Send order on WhatsApp"}
            </button>
            <p className="mt-2 text-center text-xs text-ink/55">This opens WhatsApp with your order. Nothing is saved on a server.</p>
          </aside>
        </form>
      )}
    </Overlay>
  );
}
