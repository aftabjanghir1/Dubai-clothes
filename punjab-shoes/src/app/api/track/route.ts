import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Order } from '@/models';
import { ser } from '@/lib/utils';

export async function GET(req: Request) {
  const u = new URL(req.url);
  const id = (u.searchParams.get('id') || '').trim().toUpperCase();
  const phone = (u.searchParams.get('phone') || '').replace(/\D/g, '').slice(-10);
  if (!id || phone.length < 10) return NextResponse.json({ error: 'Enter your tracking ID and phone number.' }, { status: 400 });
  await connectDB();
  const o: any = await Order.findOne({ trackingId: id }).lean();
  if (!o || !String(o.customer.phone).replace(/\D/g, '').endsWith(phone)) return NextResponse.json({ error: 'No order found for those details.' }, { status: 404 });
  return NextResponse.json(ser({ trackingId: o.trackingId, status: o.status, total: o.total, createdAt: o.createdAt, items: o.items.map((i: any) => ({ name: i.name, size: i.size, color: i.color, qty: i.qty })) }));
}
