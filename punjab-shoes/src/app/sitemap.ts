import type { MetadataRoute } from 'next';
import { connectDB } from '@/lib/db';
import { Product } from '@/models';
import { siteUrl } from '@/lib/utils';
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = ['', '/shop', '/collections', '/about', '/contact', '/wholesale', '/policies'].map((p) => ({ url: siteUrl + p, changeFrequency: 'weekly' as const }));
  try {
    await connectDB();
    const ps: any[] = await Product.find({ active: true }).select('slug updatedAt').lean();
    return [...base, ...ps.map((p) => ({ url: `${siteUrl}/product/${p.slug}`, lastModified: p.updatedAt, changeFrequency: 'weekly' as const }))];
  } catch { return base; }
}
