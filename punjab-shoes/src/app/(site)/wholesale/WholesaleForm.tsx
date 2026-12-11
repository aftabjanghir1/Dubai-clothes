'use client';
import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { waLink } from '@/lib/utils';

export default function WholesaleForm({ waPhone }: { waPhone: string }) {
  const [v, setV] = useState({ name: '', phone: '', businessName: '', city: '', message: '' });
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [err, setErr] = useState('');
  const set = (k: string) => (e: any) => setV({ ...v, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setState('busy'); setErr('');
    const r = await fetch('/api/inquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...v, type: 'wholesale' }) });
    if (r.ok) return setState('done');
    setErr((await r.json()).error || 'Could not send. Try again.'); setState('idle');
  }
  if (state === 'done') return (
    <div className="space-y-4"><p className="text-xl">Inquiry received. We will contact you on {v.phone}.</p>
      <a className="btn-wa" target="_blank" rel="noopener" href={waLink(waPhone, `Hello Punjab Shoes, I sent a wholesale inquiry.\nName: ${v.name}\nBusiness: ${v.businessName}\n${v.message}`)}><MessageCircle size={16} /> Also message us on WhatsApp</a></div>
  );
  return (
    <form onSubmit={submit} className="space-y-4">
      <input className="input" required placeholder="Your name" value={v.name} onChange={set('name')} aria-label="Your name" />
      <input className="input" required type="tel" placeholder="Phone number" value={v.phone} onChange={set('phone')} aria-label="Phone number" />
      <input className="input" placeholder="Business name (optional)" value={v.businessName} onChange={set('businessName')} aria-label="Business name" />
      <input className="input" placeholder="City" value={v.city} onChange={set('city')} aria-label="City" />
      <textarea className="input" required rows={5} placeholder="What footwear do you need, and roughly how many pairs?" value={v.message} onChange={set('message')} aria-label="Message" />
      {err && <p role="alert" className="text-red-700">{err}</p>}
      <button className="btn-dark" disabled={state === 'busy'}>{state === 'busy' ? 'Sending…' : 'Send inquiry'}</button>
    </form>
  );
}
