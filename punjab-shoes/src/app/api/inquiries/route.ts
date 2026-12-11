import { NextResponse } from 'next/server';
import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { Inquiry } from '@/models';

const schema = z.object({
  type: z.enum(['wholesale', 'contact']).default('wholesale'),
  name: z.string().trim().min(2).max(80), phone: z.string().trim().min(10).max(20),
  businessName: z.string().max(100).optional(), city: z.string().max(60).optional(),
  message: z.string().trim().min(10).max(1000),
});
export async function POST(req: Request) {
  const p = schema.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: p.error.issues[0]?.message || 'Check the form and try again.' }, { status: 400 });
  await connectDB();
  await Inquiry.create(p.data);
  return NextResponse.json({ ok: true }, { status: 201 });
}
