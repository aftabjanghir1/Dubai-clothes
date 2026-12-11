import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle, Star, Footprints, PackageCheck, Headphones, Layers } from 'lucide-react';
import { getSettings } from '@/lib/settings';
import { connectDB } from '@/lib/db';
import { Category, Product, Review } from '@/models';
import { ser, siteUrl, waLink } from '@/lib/utils';
import ProductCard from '@/components/ProductCard';
import LocationSection from '@/components/LocationSection';
import JsonLd from '@/components/JsonLd';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const s = await getSettings();
  let cats: any[] = [], products: any[] = [], reviews: any[] = [];
  try {
    await connectDB();
    cats = ser(await Category.find({ active: true }).sort({ sortOrder: 1, name: 1 }).lean());
    const ids = cats.map((c) => c._id);
    products = ser(await Product.find({ active: true, category: { $in: ids }, $or: [{ featured: true }, { bestSeller: true }, { newArrival: true }] }).sort({ createdAt: -1 }).limit(8).lean());
    reviews = ser(await Review.find({ approved: true }).sort({ createdAt: -1 }).limit(6).lean());
  } catch {}

  const wa = waLink(s.whatsapp, `Hello ${s.businessName}, I would like to see your footwear collection.`);
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'ShoeStore', name: s.businessName, url: siteUrl, telephone: s.phone,
        address: { '@type': 'PostalAddress', streetAddress: s.address, addressLocality: 'Multan', addressRegion: 'Punjab', addressCountry: 'PK' },
        aggregateRating: { '@type': 'AggregateRating', ratingValue: s.googleRating, reviewCount: s.googleReviewCount },
        ...(s.googleBusinessUrl ? { sameAs: [s.googleBusinessUrl] } : {}),
      }} />

      <section className="relative isolate overflow-hidden bg-charcoal text-ivory">
        {s.heroImage && <Image src={s.heroImage} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />}
        <div className="container-x py-24 sm:py-36">
          <h1 className="max-w-4xl text-6xl font-semibold leading-[0.95] sm:text-8xl">
            Step Into Style.<br /><span className="italic text-beige">Walk With Confidence.</span>
          </h1>
          <div className="mt-8 h-px w-40 bg-bronze" />
          <p className="mt-6 max-w-md text-lg text-beige/80">Explore footwear collections at Punjab Shoes, Multan.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-bronze">Explore Collection <ArrowRight size={16} /></Link>
            <a href={wa} target="_blank" rel="noopener" className="btn-wa"><MessageCircle size={16} /> Contact on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <h2 className="text-4xl">Shop by category</h2>
        {cats.length === 0 ? <p className="mt-6 text-charcoal/60">Categories will appear here once they are added in the admin dashboard.</p> : (
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {cats.map((c) => (
              <Link key={c._id} href={`/shop?category=${c.slug}`} className="group relative flex aspect-[4/3] items-end overflow-hidden bg-brown p-4 text-ivory">
                {c.image && <Image src={c.image} alt="" fill sizes="25vw" className="object-cover opacity-70 transition-transform duration-500 group-hover:scale-105" />}
                <span className="relative font-serif text-2xl">{c.name}</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="container-x">
        <div className="flex items-end justify-between"><h2 className="text-4xl">Featured footwear</h2><Link href="/shop" className="text-sm underline underline-offset-4">View all</Link></div>
        {products.length === 0 ? <p className="mt-6 text-charcoal/60">Products marked as featured, best seller or new arrival will appear here.</p> : (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
            {products.map((p) => <ProductCard key={p._id} p={p} waPhone={s.whatsapp} siteUrl={siteUrl} />)}
          </div>
        )}
      </section>

      <section className="mt-24 bg-beige/60 py-20">
        <div className="container-x">
          <h2 className="text-4xl">Why shop with Punjab Shoes</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[[Layers, 'A growing range', 'Browse the footwear we stock online, with sizes and colours listed for each pair.'],
              [Headphones, 'Talk to us directly', 'Message or call the shop to ask about a pair before you order.'],
              [PackageCheck, 'Cash on Delivery', 'Place your order online and pay when it arrives.'],
              [Star, 'Rated by customers', `${s.googleRating}/5 from ${s.googleReviewCount} Google reviews.`]].map(([Icon, t, d]: any) => (
              <div key={t}><Icon className="text-bronze" size={28} /><h3 className="mt-4 text-2xl">{t}</h3><p className="mt-2 text-sm leading-relaxed text-charcoal/75">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="flex flex-wrap items-center gap-4">
          <h2 className="text-4xl">What customers say</h2>
          <p className="flex items-center gap-2 text-sm"><Star size={18} className="fill-bronze text-bronze" />
            {s.googleBusinessUrl ? <a href={s.googleBusinessUrl} target="_blank" rel="noopener" className="underline underline-offset-4">{s.googleRating}/5 on Google ({s.googleReviewCount} reviews)</a> : <span>{s.googleRating}/5 on Google ({s.googleReviewCount} reviews)</span>}
          </p>
        </div>
        {reviews.length > 0 && (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <blockquote key={r._id} className="border-l-2 border-bronze pl-5">
                <p className="flex gap-0.5">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={14} className="fill-bronze text-bronze" />)}</p>
                <p className="mt-2 leading-relaxed">{r.comment}</p>
                <footer className="mt-3 text-sm text-charcoal/60">{r.name}</footer>
              </blockquote>
            ))}
          </div>
        )}
      </section>

      <LocationSection s={s} />
    </>
  );
}
