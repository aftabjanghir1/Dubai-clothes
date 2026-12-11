import type { Metadata } from 'next';
import { getSettings } from '@/lib/settings';
export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Policies' };

export default async function Policies() {
  const s = await getSettings();
  const sections = [['Shipping', s.shippingPolicy], ['Returns and exchanges', s.returnPolicy], ['Privacy', s.privacyPolicy]];
  return (
    <div className="container-x max-w-3xl py-12">
      <h1 className="text-5xl">Policies</h1>
      {sections.map(([t, body]) => (
        <section key={t} className="mt-10"><h2 className="text-3xl">{t}</h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed">{body || 'This policy has not been published yet. Please contact the shop for details.'}</p></section>
      ))}
    </div>
  );
}
