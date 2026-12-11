import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { connectDB } from '@/lib/db';
import { Category } from '@/models';
import { ser } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Collections', description: 'Footwear collections at Punjab Shoes, Multan.' };

export default async function Collections() {
  await connectDB();
  const cats: any[] = ser(await Category.find({ active: true }).sort({ sortOrder: 1, name: 1 }).lean());
  return (
    <div className="container-x py-12">
      <h1 className="text-5xl">Collections</h1>
      {cats.length === 0 ? <p className="mt-8 text-charcoal/60">Collections will appear here once they are added.</p> : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cats.map((c) => (
            <Link key={c._id} href={`/shop?category=${c.slug}`} className="group">
              <div className="relative aspect-[4/3] overflow-hidden bg-brown">{c.image && <Image src={c.image} alt="" fill sizes="33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />}</div>
              <h2 className="mt-3 text-2xl">{c.name}</h2>
              {c.description && <p className="text-sm text-charcoal/70">{c.description}</p>}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
