import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { COOKIE, verifyToken } from './jwt';

export async function requireAdmin() {
  const t = cookies().get(COOKIE)?.value;
  return t ? verifyToken(t) : null;
}
export const unauthorized = () => NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
