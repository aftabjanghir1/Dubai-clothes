'use client';
import { useState } from 'react';
import { formatPrice } from '@/lib/utils';

export default function TrackForm() {
  const [id, setId] = useState(''); const [phone, setPhone] = useState('');
  const [res, setRes] = useState<any>(null); const [err, setErr] = useState('');
  async function go(e: React.FormEvent) {
    e.preventDefault(); setErr(''); setRes(null);
    const r = await fetch(`/api/track?id=${encodeURIComponent(id)}&phone=${encodeURIComponent(phone)}`);
    const d = await r.json();
    r.ok ? setRes(d) : setErr(d.error);
  }
  return (
    <div className="space-y-6">
      <form onSubmit={go} className="space-y-4">
        <input className="input" placeholder="Order ID, e.g. PS-XXXXXXXX" value={id} onChange={(e) => setId(e.target.value)} aria-label="Order ID" />
        <input className="input" type="tel" placeholder="Phone number used on the order" value={phone} onChange={(e) => setPhone(e.target.value)} aria-label="Phone number" />
        <button className="btn-dark">Track order</button>
      </form>
      {err && <p role="alert" className="text-red-700">{err}</p>}
      {res && (
        <div className="space-y-3 bg-beige/50 p-6">
          <p>Order <strong>{res.trackingId}</strong></p>
          <p className="text-xl capitalize">Status: {res.status}</p>
          <ul className="text-sm">{res.items.map((i: any, n: number) => <li key={n}>{i.name}, size {i.size}{i.color ? `, ${i.color}` : ''} × {i.qty}</li>)}</ul>
          <p>Total: {formatPrice(res.total)} (Cash on Delivery)</p>
        </div>
      )}
    </div>
  );
}
