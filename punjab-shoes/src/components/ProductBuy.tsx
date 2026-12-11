'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MessageCircle, Minus, Plus, Check } from 'lucide-react';
import { useCart } from '@/store/cart';
import { formatPrice, waLink, stockStatus, type Size } from '@/lib/utils';

export type P = { _id: string; name: string; slug: string; price: number; images: string[]; sizes: Size[]; colors: string[] };

export default function ProductBuy({ p, waPhone, siteUrl }: { p: P; waPhone: string; siteUrl: string }) {
  const router = useRouter();
  const add = useCart((s) => s.add);
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState('');
  const [added, setAdded] = useState(false);
  const status = stockStatus(p.sizes);
  const max = p.sizes.find((s) => s.size === size)?.stock ?? 20;

  const text = `Hello Punjab Shoes, I am interested in:\n${p.name}\nSize: ${size || 'not selected'}\n${p.colors.length ? `Color: ${color || 'not selected'}\n` : ''}Price: ${formatPrice(p.price)}\n${siteUrl}/product/${p.slug}`;

  function put(): boolean {
    if (!size) { setMsg('Select a size first.'); return false; }
    if (p.colors.length && !color) { setMsg('Select a colour first.'); return false; }
    setMsg('');
    add({ productId: p._id, slug: p.slug, name: p.name, price: p.price, image: p.images[0], size, color: color || undefined, qty });
    return true;
  }

  return (
    <div className="space-y-5">
      <p className={`text-sm ${status === 'Out of stock' ? 'text-red-700' : status === 'Low stock' ? 'text-bronze-dark' : 'text-green-800'}`}>{status}</p>
      <div>
        <p className="mb-2 text-sm font-medium">Size</p>
        <div className="flex flex-wrap gap-2">
          {p.sizes.map((s) => (
            <button key={s.size} disabled={s.stock <= 0} onClick={() => { setSize(s.size); setQty(1); }} aria-pressed={size === s.size}
              className={`h-11 min-w-11 border px-3 text-sm ${size === s.size ? 'border-charcoal bg-charcoal text-ivory' : 'border-charcoal/30'} disabled:text-charcoal/30 disabled:line-through`}>{s.size}</button>
          ))}
        </div>
      </div>
      {p.colors.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-medium">Colour</p>
          <div className="flex flex-wrap gap-2">
            {p.colors.map((c) => (
              <button key={c} onClick={() => setColor(c)} aria-pressed={color === c} className={`border px-4 py-2 text-sm ${color === c ? 'border-charcoal bg-charcoal text-ivory' : 'border-charcoal/30'}`}>{c}</button>
            ))}
          </div>
        </div>
      )}
      <div className="flex items-center gap-3">
        <div className="flex items-center border border-charcoal/30">
          <button aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))} className="p-3"><Minus size={14} /></button>
          <span className="w-8 text-center text-sm">{qty}</span>
          <button aria-label="Increase" onClick={() => setQty(Math.min(max, qty + 1))} className="p-3"><Plus size={14} /></button>
        </div>
      </div>
      {msg && <p role="alert" className="text-sm text-red-700">{msg}</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        <button className="btn-line" disabled={status === 'Out of stock'} onClick={() => { if (put()) { setAdded(true); setTimeout(() => setAdded(false), 1800); } }}>
          {added ? <><Check size={16} /> Added to cart</> : 'Add to cart'}
        </button>
        <button className="btn-dark" disabled={status === 'Out of stock'} onClick={() => put() && router.push('/checkout')}>Buy now</button>
      </div>
      <a href={waLink(waPhone, text)} target="_blank" rel="noopener" className="btn-wa w-full"><MessageCircle size={16} /> Ask about this on WhatsApp</a>
    </div>
  );
}
