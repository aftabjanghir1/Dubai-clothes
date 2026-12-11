import { NextResponse } from 'next/server';
import { requireAdmin, unauthorized } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { ser, slugify } from '@/lib/utils';
import { Product, Category, Order, Customer, Review, Coupon, Inquiry } from '@/models';

const map: Record<string, any> = { products: Product, categories: Category, orders: Order, customers: Customer, reviews: Review, coupons: Coupon, inquiries: Inquiry };
const creatable = ['products', 'categories', 'reviews', 'coupons'];

export async function GET(_: Request, { params }: { params: { resource: string } }) {
  if (!(await requireAdmin())) return unauthorized();
  const M = map[params.resource];
  if (!M) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  await connectDB();
  let q = M.find().sort({ createdAt: -1 }).limit(500);
  if (params.resource === 'products') q = q.populate('category', 'name');
  return NextResponse.json(ser(await q.lean()));
}

export async function POST(req: Request, { params }: { params: { resource: string } }) {
  if (!(await requireAdmin())) return unauthorized();
  const M = map[params.resource];
  if (!M || !creatable.includes(params.resource)) return NextResponse.json({ error: 'Not allowed' }, { status: 405 });
  const body = await req.json();
  if (['products', 'categories'].includes(params.resource)) body.slug = slugify(body.slug || body.name || '');
  try {
    await connectDB();
    return NextResponse.json(ser(await M.create(body)), { status: 201 });
  } catch (e: any) {
    const msg = e?.code === 11000 ? 'That name/code already exists.' : e?.message || 'Could not save.';
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
