import type { Metadata } from 'next';
import { getSettings } from '@/lib/settings';
import WholesaleForm from './WholesaleForm';
export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Wholesale & Bulk Inquiries', description: 'Send a wholesale or bulk footwear inquiry to Punjab Shoes, Multan.' };

export default async function Wholesale() {
  const s = await getSettings();
  return (
    <div className="container-x max-w-xl py-12">
      <h1 className="text-5xl">Wholesale inquiries</h1>
      <p className="mb-8 mt-4">Tell us what you are looking for and we will get back to you.</p>
      <WholesaleForm waPhone={s.whatsapp} />
    </div>
  );
}
