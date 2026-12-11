'use client';
import { useEffect, useState } from 'react';

const groups: [string, [string, string, ('text' | 'number' | 'textarea')?][]][] = [
  ['Business', [['businessName', 'Business name'], ['phone', 'Phone number'], ['whatsapp', 'WhatsApp number (e.g. 03006308916)'], ['address', 'Street address'], ['city', 'City / region'], ['mapQuery', 'Google Maps search text'], ['googleBusinessUrl', 'Google Business Profile link'], ['googleRating', 'Google rating', 'number'], ['googleReviewCount', 'Google review count', 'number']]],
  ['Website', [['heroImage', 'Hero image URL (upload in a product/category first, or paste a Cloudinary URL)'], ['aboutText', 'About text', 'textarea'], ['instagram', 'Instagram link'], ['facebook', 'Facebook link'], ['tiktok', 'TikTok link']]],
  ['Delivery', [['shippingFee', 'Delivery fee (Rs.)', 'number'], ['freeShippingOver', 'Free delivery over (Rs., 0 = never)', 'number']]],
  ['Policies', [['shippingPolicy', 'Shipping policy', 'textarea'], ['returnPolicy', 'Returns and exchange policy', 'textarea'], ['privacyPolicy', 'Privacy policy', 'textarea']]],
];

export default function Settings() {
  const [v, setV] = useState<Record<string, any> | null>(null);
  const [msg, setMsg] = useState('');
  useEffect(() => { fetch('/api/admin/settings').then((r) => r.json()).then(setV); }, []);
  if (!v) return <p>Loading…</p>;
  async function save() {
    const r = await fetch('/api/admin/settings', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) });
    setMsg(r.ok ? 'Settings saved.' : 'Could not save settings.');
  }
  return (
    <div className="max-w-2xl space-y-10">
      <h1 className="text-4xl">Business settings</h1>
      {groups.map(([g, fs]) => (
        <section key={g} className="space-y-4"><h2 className="text-2xl">{g}</h2>
          {fs.map(([k, label, t]) => (
            <label key={k} className="block text-sm"><span className="mb-1 block font-medium">{label}</span>
              {t === 'textarea' ? <textarea rows={4} className="input" value={v[k] ?? ''} onChange={(e) => setV({ ...v, [k]: e.target.value })} />
                : <input type={t || 'text'} step="any" className="input" value={v[k] ?? ''} onChange={(e) => setV({ ...v, [k]: t === 'number' ? Number(e.target.value) : e.target.value })} />}
            </label>
          ))}
        </section>
      ))}
      <div className="flex items-center gap-4"><button className="btn-dark" onClick={save}>Save settings</button>{msg && <p role="status">{msg}</p>}</div>
    </div>
  );
}
