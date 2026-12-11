import type { Metadata } from 'next';
import Link from 'next/link';
import { getSettings } from '@/lib/settings';
export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'About Punjab Shoes', description: 'Punjab Shoes is a footwear shop inside Haram Gate, Inner City, Multan.' };

export default async function About() {
  const s = await getSettings();
  return (
    <div className="container-x max-w-3xl py-12">
      <h1 className="text-5xl">About {s.businessName}</h1>
      <div className="mt-8 space-y-4 text-lg leading-relaxed">
        <p>{s.aboutText || `${s.businessName} is a footwear shop inside Haram Gate, Inner City, Multan. Customers can visit the shop, message us on WhatsApp, or order online with Cash on Delivery.`}</p>
      </div>
      <div className="mt-8 flex gap-3"><Link href="/shop" className="btn-dark">Shop footwear</Link><Link href="/contact" className="btn-line">Contact us</Link></div>
    </div>
  );
}
