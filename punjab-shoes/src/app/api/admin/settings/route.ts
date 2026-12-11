import { NextResponse } from 'next/server';
import { requireAdmin, unauthorized } from '@/lib/auth';
import { getSettings } from '@/lib/settings';
import { connectDB } from '@/lib/db';
import { StoreSettings } from '@/models';

export async function GET() {
  if (!(await requireAdmin())) return unauthorized();
  return NextResponse.json(await getSettings());
}
export async function PUT(req: Request) {
  if (!(await requireAdmin())) return unauthorized();
  const body = await req.json();
  delete body._id; delete body.key;
  await connectDB();
  await StoreSettings.findOneAndUpdate({ key: 'main' }, { $set: body }, { upsert: true });
  return NextResponse.json(await getSettings());
}
