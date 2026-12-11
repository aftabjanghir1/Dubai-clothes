import { SignJWT, jwtVerify } from 'jose';

export const COOKIE = 'ps_admin';
const key = () => {
  const s = process.env.JWT_SECRET;
  if (!s || s.length < 16) throw new Error('JWT_SECRET must be set (16+ chars)');
  return new TextEncoder().encode(s);
};
export const signToken = (payload: Record<string, unknown>) =>
  new SignJWT(payload).setProtectedHeader({ alg: 'HS256' }).setExpirationTime('7d').sign(key());
export async function verifyToken(token: string) {
  try { return (await jwtVerify(token, key())).payload; } catch { return null; }
}
