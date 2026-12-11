import type { Metadata } from 'next';
import { getSettings } from '@/lib/settings';
import { siteUrl } from '@/lib/utils';
import CartView from './CartView';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Your cart', robots: { index: false } };

export default async function CartPage() {
  const s = await getSettings();
  return <div className="container-x py-12"><h1 className="mb-8 text-5xl">Your cart</h1><CartView waPhone={s.whatsapp} siteUrl={siteUrl} /></div>;
}
