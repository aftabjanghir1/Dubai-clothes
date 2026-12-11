export const ser = <T,>(d: T): T => JSON.parse(JSON.stringify(d));
export const formatPrice = (n: number) => `Rs. ${Math.round(n).toLocaleString('en-PK')}`;
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');
export const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export function toWaNumber(p: string) {
  const d = p.replace(/\D/g, '');
  if (d.startsWith('92')) return d;
  if (d.startsWith('0')) return '92' + d.slice(1);
  return d;
}
export const waLink = (phone: string, text: string) => `https://wa.me/${toWaNumber(phone)}?text=${encodeURIComponent(text)}`;
export const newTrackingId = () =>
  'PS-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();

export type Size = { size: string; stock: number };
export const totalStock = (sizes: Size[] = []) => sizes.reduce((a, s) => a + (s.stock || 0), 0);
export function stockStatus(sizes: Size[] = []) {
  const t = totalStock(sizes);
  return t <= 0 ? 'Out of stock' : t <= 5 ? 'Low stock' : 'In stock';
}
