import type { Metadata } from 'next';
import { MessageCircle } from 'lucide-react';
import { getSettings } from '@/lib/settings';
import { waLink } from '@/lib/utils';
import LocationSection from '@/components/LocationSection';
export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Contact & Store Location in Multan', description: 'Find Punjab Shoes inside Haram Gate, Inner City, Multan. Call or WhatsApp 0300 6308916.' };

export default async function Contact() {
  const s = await getSettings();
  return (
    <div className="container-x pt-12">
      <h1 className="text-5xl">Contact us</h1>
      <p className="mt-4 max-w-xl text-lg">Ask about a pair, check availability or plan a visit. WhatsApp is the fastest way to reach us.</p>
      <a href={waLink(s.whatsapp, 'Hello Punjab Shoes, I have a question.')} target="_blank" rel="noopener" className="btn-wa mt-6"><MessageCircle size={16} /> Chat on WhatsApp</a>
      <LocationSection s={s} />
    </div>
  );
}
