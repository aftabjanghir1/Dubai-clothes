import Link from 'next/link';
import { Menu, MessageCircle } from 'lucide-react';
import CartLink from './CartLink';
import { waLink } from '@/lib/utils';
import type { Settings } from '@/lib/settings';

const nav = [['Home', '/'], ['Shop', '/shop'], ['Collections', '/collections'], ['About', '/about'], ['Contact', '/contact']];

export default function Header({ s }: { s: Settings }) {
  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-ivory/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="font-serif text-2xl font-bold tracking-tight">{s.businessName}</Link>
        <nav className="hidden items-center gap-8 text-sm md:flex">
          {nav.map(([l, h]) => <Link key={h} href={h} className="hover:text-bronze">{l}</Link>)}
        </nav>
        <div className="flex items-center gap-1">
          <a href={waLink(s.whatsapp, `Hello ${s.businessName}, I have a question.`)} target="_blank" rel="noopener" className="btn-wa hidden !py-2 sm:inline-flex"><MessageCircle size={16} /> WhatsApp</a>
          <CartLink />
          <details className="relative md:hidden">
            <summary className="cursor-pointer list-none p-2" aria-label="Menu"><Menu size={22} /></summary>
            <div className="absolute right-0 top-11 w-56 rounded-sm border border-charcoal/10 bg-ivory p-3 shadow-lg">
              {nav.map(([l, h]) => <Link key={h} href={h} className="block px-2 py-2.5 hover:text-bronze">{l}</Link>)}
              <a href={waLink(s.whatsapp, `Hello ${s.businessName}, I have a question.`)} className="block px-2 py-2.5 text-[#1f8f4e]">WhatsApp us</a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
