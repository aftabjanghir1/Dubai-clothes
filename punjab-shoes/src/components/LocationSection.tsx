import { MapPin, Phone, Navigation } from 'lucide-react';
import type { Settings } from '@/lib/settings';

export default function LocationSection({ s }: { s: Settings }) {
  const q = encodeURIComponent(s.mapQuery);
  return (
    <section className="container-x grid gap-8 py-20 md:grid-cols-2">
      <div className="space-y-5">
        <h2 className="text-4xl">Visit the shop</h2>
        <p className="flex gap-3"><MapPin className="mt-1 shrink-0 text-bronze" size={20} /><span>{s.businessName}<br />{s.address},<br />{s.city}</span></p>
        <p className="flex gap-3"><Phone className="mt-1 shrink-0 text-bronze" size={20} /><a href={`tel:${s.phone.replace(/\s/g, '')}`} className="underline underline-offset-4">{s.phone}</a></p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener" className="btn-dark"><Navigation size={16} /> Get directions</a>
          <a href={`tel:${s.phone.replace(/\s/g, '')}`} className="btn-line"><Phone size={16} /> Call the shop</a>
        </div>
      </div>
      <iframe title="Punjab Shoes on Google Maps" loading="lazy" className="h-80 w-full border-0 md:h-full md:min-h-80"
        src={`https://www.google.com/maps?q=${q}&output=embed`} referrerPolicy="no-referrer-when-downgrade" />
    </section>
  );
}
