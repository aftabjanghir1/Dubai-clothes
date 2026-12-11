import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { applyCoupon } from '@/lib/coupons';

export async function POST(req: Request) {
  const { code, subtotal } = await req.json().catch(() => ({}));
  try {
    await connectDB();
    const r = await applyCoupon(String(code || ''), Number(subtotal) || 0);
    return NextResponse.json({ code: r.code, discount: r.discount });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
