import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { getSettings } from '@/lib/settings';
import { connectDB } from '@/lib/db';
import { Category } from '@/models';
import { ser } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  let cats: { name: string; slug: string }[] = [];
  try { await connectDB(); cats = ser(await Category.find({ active: true }).sort({ sortOrder: 1, name: 1 }).select('name slug').lean()) as unknown as { name: string; slug: string }[]; } catch {}
  return (
    <>
      <Header s={s} />
      <main>{children}</main>
      <Footer s={s} cats={cats} />
      <WhatsAppFloat phone={s.whatsapp} name={s.businessName} />
    </>
  );
}
