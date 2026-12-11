import Link from 'next/link';
import { Phone, MapPin, MessageCircle } from 'lucide-react';
import { waLink } from '@/lib/utils';
import type { Settings } from '@/lib/settings';

export default function Footer({ s, cats }: { s: Settings; cats: { name: string; slug: string }[] }) {
  const social = [['Instagram', s.instagram], ['Facebook', s.facebook], ['TikTok', s.tiktok]].filter(([, u]) => u);
  return (
    <footer className="mt-24 bg-charcoal text-beige">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-serif text-2xl font-bold text-ivory">{s.businessName}</p>
          <p className="mt-3 text-sm leading-relaxed text-beige/70">Footwear shop in Haram Gate, Multan. Order online or visit us in the Inner City.</p>
        </div>
        <div>
          <p className="mb-3 font-serif text-lg text-ivory">Shop</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/shop" className="hover:text-bronze">All footwear</Link></li>
            {cats.map((c) => <li key={c.slug}><Link href={`/shop?category=${c.slug}`} className="hover:text-bronze">{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-serif text-lg text-ivory">Help</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/track" className="hover:text-bronze">Track your order</Link></li>
            <li><Link href="/wholesale" className="hover:text-bronze">Wholesale inquiries</Link></li>
            <li><Link href="/policies" className="hover:text-bronze">Policies</Link></li>
            <li><Link href="/contact" className="hover:text-bronze">Contact</Link></li>
          </ul>
        </div>
        <div className="space-y-3 text-sm">
          <p className="font-serif text-lg text-ivory">Visit or call</p>
          <p className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0" />{s.address}, {s.city}</p>
          <a href={`tel:${s.phone.replace(/\s/g, '')}`} className="flex gap-2 hover:text-bronze"><Phone size={16} className="mt-0.5" />{s.phone}</a>
          <a href={waLink(s.whatsapp, 'Hello Punjab Shoes')} className="flex gap-2 hover:text-bronze"><MessageCircle size={16} className="mt-0.5" />Chat on WhatsApp</a>
          {social.length > 0 && <p className="flex gap-4 pt-1">{social.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-bronze">{n}</a>)}</p>}
        </div>
      </div>
      <p className="border-t border-beige/10 py-5 text-center text-xs text-beige/50">© {new Date().getFullYear()} {s.businessName}, Multan</p>
    </footer>
  );
}
