import type { Metadata } from 'next';
import { connectDB } from '@/lib/db';
import { Category, Product } from '@/models';
import { getSettings } from '@/lib/settings';
import { ser, siteUrl } from '@/lib/utils';
import ProductCard from '@/components/ProductCard';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Shop Footwear in Multan', description: 'Browse Punjab Shoes footwear by category, size, colour and price.' };

type SP = { q?: string; category?: string; min?: string; max?: string; size?: string; color?: string; sort?: string; tag?: string };
const sorts: Record<string, any> = { newest: { createdAt: -1 }, 'price-asc': { price: 1 }, 'price-desc': { price: -1 }, name: { name: 1 } };

export default async function Shop({ searchParams: sp }: { searchParams: SP }) {
  const s = await getSettings();
  await connectDB();
  const cats: any[] = ser(await Category.find({ active: true }).sort({ sortOrder: 1, name: 1 }).lean());
  const picked = cats.find((c) => c.slug === sp.category);
  const q: any = { active: true, category: picked ? picked._id : { $in: cats.map((c) => c._id) } };
  if (sp.q) q.$text = { $search: sp.q };
  if (sp.min || sp.max) q.price = { ...(sp.min ? { $gte: Number(sp.min) } : {}), ...(sp.max ? { $lte: Number(sp.max) } : {}) };
  if (sp.size) q.sizes = { $elemMatch: { size: sp.size, stock: { $gt: 0 } } };
  if (sp.color) q.colors = sp.color;
  if (sp.tag === 'new') q.newArrival = true;
  if (sp.tag === 'featured') q.featured = true;
  if (sp.tag === 'best') q.bestSeller = true;

  const [products, allSizes, allColors] = await Promise.all([
    Product.find(q).populate('category', 'name').sort(sorts[sp.sort || 'newest'] || sorts.newest).limit(60).lean().then(ser) as Promise<any[]>,
    Product.distinct('sizes.size', { active: true }),
    Product.distinct('colors', { active: true }),
  ]);
  const sizeList = (allSizes as string[]).sort((a, b) => Number(a) - Number(b));

  return (
    <div className="container-x py-12">
      <h1 className="text-5xl">{picked ? picked.name : 'Shop footwear'}</h1>
      <form className="mt-8 grid gap-3 border-y border-charcoal/10 py-5 sm:grid-cols-2 lg:grid-cols-4" method="get">
        <input name="q" defaultValue={sp.q} placeholder="Search footwear" className="input sm:col-span-2" aria-label="Search" />
        <select name="category" defaultValue={sp.category || ''} className="input" aria-label="Category">
          <option value="">All categories</option>{cats.map((c) => <option key={c._id} value={c.slug}>{c.name}</option>)}
        </select>
        <select name="sort" defaultValue={sp.sort || 'newest'} className="input" aria-label="Sort">
          <option value="newest">Newest first</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name">Name</option>
        </select>
        <input name="min" type="number" min="0" defaultValue={sp.min} placeholder="Min price (Rs.)" className="input" aria-label="Minimum price" />
        <input name="max" type="number" min="0" defaultValue={sp.max} placeholder="Max price (Rs.)" className="input" aria-label="Maximum price" />
        <select name="size" defaultValue={sp.size || ''} className="input" aria-label="Size"><option value="">Any size</option>{sizeList.map((z) => <option key={z}>{z}</option>)}</select>
        <select name="color" defaultValue={sp.color || ''} className="input" aria-label="Colour"><option value="">Any colour</option>{(allColors as string[]).map((c) => <option key={c}>{c}</option>)}</select>
        <select name="tag" defaultValue={sp.tag || ''} className="input" aria-label="Collection">
          <option value="">All products</option><option value="new">New arrivals</option><option value="featured">Featured</option><option value="best">Best sellers</option>
        </select>
        <div className="flex gap-2"><button className="btn-dark flex-1">Apply</button><a href="/shop" className="btn-line">Reset</a></div>
      </form>
      {products.length === 0 ? (
        <p className="py-20 text-center text-charcoal/60">No footwear matches these filters. Try resetting them, or message us on WhatsApp.</p>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {products.map((p) => <ProductCard key={p._id} p={p} waPhone={s.whatsapp} siteUrl={siteUrl} />)}
        </div>
      )}
    </div>
  );
}
