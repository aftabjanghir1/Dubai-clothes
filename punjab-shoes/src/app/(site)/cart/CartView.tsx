'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, Trash2 } from 'lucide-react';
import { itemKey, useCart } from '@/store/cart';
import { formatPrice, waLink } from '@/lib/utils';

export default function CartView({ waPhone, siteUrl }: { waPhone: string; siteUrl: string }) {
  const { items, setQty, remove } = useCart();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return null;
  if (!items.length) return <div><p className="text-charcoal/70">Your cart is empty.</p><Link href="/shop" className="btn-dark mt-6">Browse footwear</Link></div>;

  const subtotal = items.reduce((a, i) => a + i.price * i.qty, 0);
  const msg = `Hello Punjab Shoes, I would like to order:\n` + items.map((i) => `- ${i.name}, size ${i.size}${i.color ? `, ${i.color}` : ''}, qty ${i.qty}, ${formatPrice(i.price * i.qty)}\n  ${siteUrl}/product/${i.slug}`).join('\n') + `\nSubtotal: ${formatPrice(subtotal)}`;

  return (
    <div className="grid gap-10 lg:grid-cols-3">
      <ul className="divide-y divide-charcoal/10 lg:col-span-2">
        {items.map((i) => (
          <li key={itemKey(i)} className="flex gap-4 py-5">
            <div className="relative h-24 w-24 shrink-0 bg-beige/50">{i.image && <Image src={i.image} alt={i.name} fill sizes="96px" className="object-cover" />}</div>
            <div className="flex-1">
              <Link href={`/product/${i.slug}`} className="font-serif text-xl hover:text-bronze">{i.name}</Link>
              <p className="text-sm text-charcoal/60">Size {i.size}{i.color ? ` · ${i.color}` : ''}</p>
              <p className="mt-1">{formatPrice(i.price)}</p>
              <div className="mt-2 flex items-center gap-4">
                <div className="flex items-center border border-charcoal/30">
                  <button aria-label="Decrease" className="p-2" onClick={() => setQty(itemKey(i), i.qty - 1)}><Minus size={14} /></button>
                  <span className="w-8 text-center text-sm">{i.qty}</span>
                  <button aria-label="Increase" className="p-2" onClick={() => setQty(itemKey(i), i.qty + 1)}><Plus size={14} /></button>
                </div>
                <button onClick={() => remove(itemKey(i))} className="flex items-center gap-1 text-sm text-charcoal/60 hover:text-red-700"><Trash2 size={14} /> Remove</button>
              </div>
            </div>
            <p className="font-medium">{formatPrice(i.price * i.qty)}</p>
          </li>
        ))}
      </ul>
      <aside className="h-fit space-y-4 bg-beige/50 p-6">
        <h2 className="text-2xl">Order summary</h2>
        <p className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></p>
        <p className="text-sm text-charcoal/60">Delivery charges and coupons are applied at checkout.</p>
        <Link href="/checkout" className="btn-dark w-full">Checkout with Cash on Delivery</Link>
        <a href={waLink(waPhone, msg)} target="_blank" rel="noopener" className="btn-wa w-full"><MessageCircle size={16} /> Send cart on WhatsApp</a>
      </aside>
    </div>
  );
}
