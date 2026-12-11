import { NextResponse } from 'next/server';
import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { Product, Order, Customer, Coupon } from '@/models';
import { newTrackingId } from '@/lib/utils';
import { getSettings } from '@/lib/settings';
import { applyCoupon } from '@/lib/coupons';

const phoneRegex = /^(?:\+?92|0)?3\d{9}$/;
const schema = z.object({
  customer: z.object({
    name: z.string().trim().min(2).max(80),
    phone: z.string().transform((s) => s.replace(/[\s-]/g, '')).refine((s) => phoneRegex.test(s), 'Enter a valid Pakistani mobile number'),
    city: z.string().trim().min(2).max(60),
    address: z.string().trim().min(10).max(300),
  }),
  items: z.array(z.object({ productId: z.string(), size: z.string(), color: z.string().optional(), qty: z.number().int().min(1).max(20) })).min(1).max(30),
  couponCode: z.string().optional(),
  notes: z.string().max(300).optional(),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid order details.' }, { status: 400 });
  const { customer, items, couponCode, notes } = parsed.data;

  const reserved: { id: string; size: string; qty: number }[] = [];
  const rollback = () => Promise.all(reserved.map((r) => Product.updateOne({ _id: r.id, 'sizes.size': r.size }, { $inc: { 'sizes.$.stock': r.qty } })));

  try {
    await connectDB();
    const lines: any[] = [];
    for (const it of items) {
      const p = await Product.findOne({ _id: it.productId, active: true });
      if (!p) throw new Error('A product in your cart is no longer available.');
      if (p.colors.length && (!it.color || !p.colors.includes(it.color))) throw new Error(`Choose a colour for ${p.name}.`);
      // Atomic stock reservation: only succeeds if enough stock remains.
      const res = await Product.updateOne(
        { _id: p._id, sizes: { $elemMatch: { size: it.size, stock: { $gte: it.qty } } } },
        { $inc: { 'sizes.$.stock': -it.qty } });
      if (!res.modifiedCount) throw new Error(`${p.name} (size ${it.size}) does not have enough stock.`);
      reserved.push({ id: String(p._id), size: it.size, qty: it.qty });
      lines.push({ product: p._id, name: p.name, price: p.price, size: it.size, color: it.color, qty: it.qty, image: p.images[0] });
    }
    const subtotal = lines.reduce((a, l) => a + l.price * l.qty, 0);
    const c = await applyCoupon(couponCode, subtotal);
    const s = await getSettings();
    const shipping = s.freeShippingOver > 0 && subtotal >= s.freeShippingOver ? 0 : s.shippingFee;
    const total = subtotal - c.discount + shipping;

    const order = await Order.create({
      trackingId: newTrackingId(), customer, items: lines, subtotal, discount: c.discount, shipping, total,
      couponCode: c.code, notes, paymentMethod: 'COD',
    });
    if (c.code) await Coupon.updateOne({ code: c.code }, { $inc: { used: 1 } });
    await Customer.findOneAndUpdate({ phone: customer.phone },
      { $set: { name: customer.name, city: customer.city, address: customer.address }, $inc: { orderCount: 1, totalSpent: total } }, { upsert: true });
    return NextResponse.json({ trackingId: order.trackingId, subtotal, discount: c.discount, shipping, total }, { status: 201 });
  } catch (e: any) {
    await rollback();
    return NextResponse.json({ error: e.message || 'Order could not be saved. Please try again.' }, { status: 400 });
  }
}
