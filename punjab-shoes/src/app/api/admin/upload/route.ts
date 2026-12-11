import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';
import { requireAdmin, unauthorized } from '@/lib/auth';

export async function POST(req: Request) {
  if (!(await requireAdmin())) return unauthorized();
  if (!process.env.CLOUDINARY_CLOUD_NAME) return NextResponse.json({ error: 'Cloudinary is not configured.' }, { status: 500 });
  cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });
  const file = (await req.formData()).get('file');
  if (!(file instanceof File) || !file.type.startsWith('image/')) return NextResponse.json({ error: 'Upload an image file.' }, { status: 400 });
  if (file.size > 8 * 1024 * 1024) return NextResponse.json({ error: 'Image must be under 8 MB.' }, { status: 400 });
  const buf = Buffer.from(await file.arrayBuffer());
  try {
    const url = await new Promise<string>((resolve, reject) =>
      cloudinary.uploader.upload_stream({ folder: 'punjab-shoes', resource_type: 'image' }, (e, r) => (e || !r ? reject(e) : resolve(r.secure_url))).end(buf));
    return NextResponse.json({ url });
  } catch {
    return NextResponse.json({ error: 'Upload failed. Check your Cloudinary keys.' }, { status: 502 });
  }
}
