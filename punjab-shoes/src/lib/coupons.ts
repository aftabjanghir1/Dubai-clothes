import { Coupon } from '@/models';

export async function applyCoupon(code: string | undefined, subtotal: number) {
  if (!code) return { discount: 0, code: undefined as string | undefined };
  const c = await Coupon.findOne({ code: code.trim().toUpperCase(), active: true });
  if (!c) throw new Error('Coupon code is not valid.');
  if (c.expiresAt && c.expiresAt < new Date()) throw new Error('This coupon has expired.');
  if (c.usageLimit && c.used >= c.usageLimit) throw new Error('This coupon has reached its usage limit.');
  if (subtotal < c.minOrder) throw new Error(`Coupon needs a minimum order of Rs. ${c.minOrder}.`);
  const raw = c.type === 'percent' ? (subtotal * c.value) / 100 : c.value;
  return { discount: Math.min(Math.round(raw), subtotal), code: c.code as string | undefined, id: c._id };
}
