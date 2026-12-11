'use client';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from '@/store/cart';

export default function CartLink() {
  const count = useCart((s) => s.items.reduce((a, i) => a + i.qty, 0));
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <Link href="/cart" aria-label="Shopping cart" className="relative p-2 hover:text-bronze">
      <ShoppingBag size={22} />
      {mounted && count > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-bronze px-1 text-[11px] font-semibold text-white">{count}</span>}
    </Link>
  );
}
