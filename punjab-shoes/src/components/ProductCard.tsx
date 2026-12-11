'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Eye, Footprints, MessageCircle, X } from 'lucide-react';
import ProductBuy, { type P } from './ProductBuy';
import { formatPrice, stockStatus, waLink } from '@/lib/utils';

export type CardProduct = P & { newArrival?: boolean; bestSeller?: boolean; category?: { name: string } };

export default function ProductCard({ p, waPhone, siteUrl }: { p: CardProduct; waPhone: string; siteUrl: string }) {
  const [open, setOpen] = useState(false);
  const status = stockStatus(p.sizes);
  useEffect(() => {
    if (!open) return;
    const f = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [open]);
  const sizes = p.sizes.filter((s) => s.stock > 0).map((s) => s.size);

  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden bg-beige/50">
        <Link href={`/product/${p.slug}`} aria-label={p.name}>
          {p.images[0]
            ? <Image src={p.images[0]} alt={p.name} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            : <span className="grid h-full place-items-center text-bronze"><Footprints size={44} /></span>}
        </Link>
        {(p.newArrival || p.bestSeller) && <span className="absolute left-2 top-2 bg-charcoal px-2 py-1 text-xs text-ivory">{p.newArrival ? 'New' : 'Best seller'}</span>}
        <button onClick={() => setOpen(true)} className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-charcoal/90 py-3 text-sm text-ivory transition-transform md:translate-y-full md:group-hover:translate-y-0 md:group-focus-within:translate-y-0">
          <Eye size={16} /> Quick view
        </button>
      </div>
      <div className="mt-3 space-y-1">
        <Link href={`/product/${p.slug}`} className="block font-serif text-lg leading-tight hover:text-bronze">{p.name}</Link>
        <p className="font-medium">{formatPrice(p.price)}</p>
        <p className="text-xs text-charcoal/60">{sizes.length ? `Sizes ${sizes.join(', ')}` : status}{p.colors.length ? ` · ${p.colors.join(', ')}` : ''}</p>
        <p className={`text-xs ${status === 'Out of stock' ? 'text-red-700' : 'text-green-800'}`}>{status}</p>
        <div className="flex gap-2 pt-1">
          <button onClick={() => setOpen(true)} disabled={status === 'Out of stock'} className="btn-dark flex-1 !px-3 !py-2">Add to cart</button>
          <a aria-label="Ask on WhatsApp" href={waLink(waPhone, `Hello Punjab Shoes, is this available?\n${p.name} - ${formatPrice(p.price)}\n${siteUrl}/product/${p.slug}`)} target="_blank" rel="noopener" className="btn-wa !px-3 !py-2"><MessageCircle size={16} /></a>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-charcoal/60 p-4" role="dialog" aria-modal="true" aria-label={p.name} onClick={() => setOpen(false)}>
          <div className="relative grid max-h-[90vh] w-full max-w-3xl gap-6 overflow-y-auto bg-ivory p-5 sm:grid-cols-2" onClick={(e) => e.stopPropagation()}>
            <button aria-label="Close" onClick={() => setOpen(false)} className="absolute right-3 top-3 z-10 bg-ivory p-1"><X size={20} /></button>
            <div className="relative aspect-square bg-beige/50">{p.images[0] && <Image src={p.images[0]} alt={p.name} fill sizes="400px" className="object-cover" />}</div>
            <div className="space-y-4">
              <h3 className="pr-8 font-serif text-2xl">{p.name}</h3>
              <p className="text-lg">{formatPrice(p.price)}</p>
              <ProductBuy p={p} waPhone={waPhone} siteUrl={siteUrl} />
              <Link href={`/product/${p.slug}`} className="block text-sm underline underline-offset-4">See full details</Link>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
