import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { AdminUser } from '@/models';
import { COOKIE, signToken } from '@/lib/jwt';

const tries = new Map<string, { n: number; t: number }>(); // basic per-instance brute-force limiter
const schema = z.object({ email: z.string().email(), password: z.string().min(1) });

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'local';
  const rec = tries.get(ip);
  if (rec && Date.now() - rec.t < 15 * 60_000 && rec.n >= 8) return NextResponse.json({ error: 'Too many attempts. Try again in 15 minutes.' }, { status: 429 });

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Enter a valid email and password.' }, { status: 400 });
  await connectDB();
  const user = await AdminUser.findOne({ email: parsed.data.email.toLowerCase() });
  const ok = user && (await bcrypt.compare(parsed.data.password, user.passwordHash));
  if (!ok) {
    tries.set(ip, { n: (rec && Date.now() - rec.t < 15 * 60_000 ? rec.n : 0) + 1, t: Date.now() });
    return NextResponse.json({ error: 'Email or password is incorrect.' }, { status: 401 });
  }
  tries.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, await signToken({ sub: String(user._id), email: user.email }), {
    httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
