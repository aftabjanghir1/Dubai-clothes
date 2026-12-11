import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { connectDB } from '@/lib/db';
import { Product } from '@/models';
import { getSettings } from '@/lib/settings';
import { formatPrice, ser, siteUrl, totalStock } from '@/lib/utils';
import Gallery from '@/components/Gallery';
import ProductBuy from '@/components/ProductBuy';
import JsonLd from '@/components/JsonLd';

export const dynamic = 'force-dynamic';

async function load(slug: string) {
  await connectDB();
  return ser(await Product.findOne({ slug, active: true }).populate('category', 'name slug active').lean()) as any;
}
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const p = await load(params.slug).catch(() => null);
  if (!p) return { title: 'Product not found' };
  const desc = (p.description || `${p.name} at Punjab Shoes, Multan.`).slice(0, 155);
  return { title: p.name, description: desc, alternates: { canonical: `/product/${p.slug}` }, openGraph: { title: p.name, description: desc, images: p.images[0] ? [p.images[0]] : [] } };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const [p, s] = await Promise.all([load(params.slug), getSettings()]);
  if (!p || p.category?.active === false) notFound();
  return (
    <div className="container-x grid gap-10 py-12 lg:grid-cols-2">
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.description, image: p.images, url: `${siteUrl}/product/${p.slug}`,
        offers: { '@type': 'Offer', priceCurrency: 'PKR', price: p.price, availability: totalStock(p.sizes) > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock' },
      }} />
      <Gallery images={p.images} name={p.name} />
      <div className="space-y-6">
        <div>
          <p className="text-sm text-charcoal/60">{p.category?.name}</p>
          <h1 className="mt-1 text-4xl sm:text-5xl">{p.name}</h1>
          <p className="mt-3 text-2xl">{formatPrice(p.price)}</p>
        </div>
        {p.description && <p className="max-w-prose leading-relaxed text-charcoal/80">{p.description}</p>}
        <ProductBuy p={p} waPhone={s.whatsapp} siteUrl={siteUrl} />
        {p.specifications?.length > 0 && (
          <div><h2 className="mb-2 text-2xl">Specifications</h2>
            <dl className="divide-y divide-charcoal/10 border-y border-charcoal/10 text-sm">
              {p.specifications.map((x: any) => <div key={x.key} className="flex justify-between gap-4 py-2"><dt className="text-charcoal/60">{x.key}</dt><dd>{x.value}</dd></div>)}
            </dl></div>
        )}
        {p.careInstructions && <div><h2 className="mb-2 text-2xl">Care</h2><p className="text-sm leading-relaxed text-charcoal/80">{p.careInstructions}</p></div>}
      </div>
    </div>
  );
}
