import { NextResponse } from 'next/server';
import { requireAdmin, unauthorized } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { ser } from '@/lib/utils';
import { Product, Category, Order, Customer, Review, Coupon, Inquiry } from '@/models';

const map: Record<string, any> = { products: Product, categories: Category, orders: Order, customers: Customer, reviews: Review, coupons: Coupon, inquiries: Inquiry };
type Ctx = { params: { resource: string; id: string } };

export async function PUT(req: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return unauthorized();
  const M = map[params.resource];
  if (!M) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  const body = await req.json();
  delete body._id; delete body.createdAt; delete body.updatedAt;
  if (params.resource === 'orders') { // only status / notes are editable on an order
    Object.keys(body).forEach((k) => { if (!['status', 'notes'].includes(k)) delete body[k]; });
  }
  try {
    await connectDB();
    const doc = await M.findByIdAndUpdate(params.id, body, { new: true, runValidators: true });
    return doc ? NextResponse.json(ser(doc)) : NextResponse.json({ error: 'Not found' }, { status: 404 });
  } catch (e: any) {
    return NextResponse.json({ error: e?.code === 11000 ? 'That name/code already exists.' : e?.message || 'Could not save.' }, { status: 400 });
  }
}
export async function DELETE(_: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return unauthorized();
  const M = map[params.resource];
  if (!M || params.resource === 'orders') return NextResponse.json({ error: 'Not allowed' }, { status: 405 });
  await connectDB();
  await M.findByIdAndDelete(params.id);
  return NextResponse.json({ ok: true });
}
