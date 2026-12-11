'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { useCart } from '@/store/cart';
import { formatPrice, waLink } from '@/lib/utils';

const schema = z.object({
  name: z.string().trim().min(2, 'Enter your full name'),
  phone: z.string().transform((s) => s.replace(/[\s-]/g, '')).refine((s) => /^(?:\+?92|0)?3\d{9}$/.test(s), 'Enter a valid mobile number, e.g. 0300 1234567'),
  city: z.string().trim().min(2, 'Enter your city'),
  address: z.string().trim().min(10, 'Enter the complete address (house, street, area)'),
  notes: z.string().max(300).optional(),
});
type F = z.input<typeof schema>;
type Done = { trackingId: string; total: number };

export default function CheckoutForm({ waPhone, shippingFee, freeOver }: { waPhone: string; shippingFee: number; freeOver: number }) {
  const { items, clear } = useCart();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<(Done & { name: string; lines: string }) | null>(null);
  const [code, setCode] = useState('');
  const [coupon, setCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponMsg, setCouponMsg] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm<F>({ resolver: zodResolver(schema) });
  useEffect(() => setReady(true), []);

  const subtotal = items.reduce((a, i) => a + i.price * i.qty, 0);
  const shipping = freeOver > 0 && subtotal >= freeOver ? 0 : shippingFee;
  const total = subtotal - (coupon?.discount || 0) + shipping;

  async function applyCoupon() {
    setCouponMsg('');
    const r = await fetch('/api/coupons/validate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code, subtotal }) });
    const d = await r.json();
    if (!r.ok) { setCoupon(null); return setCouponMsg(d.error); }
    setCoupon({ code: d.code, discount: d.discount });
  }

  async function onSubmit(v: F) {
    setBusy(true); setError('');
    try {
      const r = await fetch('/api/orders', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customer: { name: v.name, phone: v.phone, city: v.city, address: v.address }, notes: v.notes, couponCode: coupon?.code,
          items: items.map((i) => ({ productId: i.productId, size: i.size, color: i.color, qty: i.qty })) }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Order could not be placed.');
      // Only now is the order confirmed as saved.
      setDone({ ...d, name: v.name, lines: items.map((i) => `- ${i.name}, size ${i.size}${i.color ? `, ${i.color}` : ''}, qty ${i.qty}`).join('\n') });
      clear();
    } catch (e: any) { setError(e.message); } finally { setBusy(false); }
  }

  if (!ready) return null;
  if (done) {
    const msg = `Hello Punjab Shoes, I placed an order.\nOrder ID: ${done.trackingId}\nName: ${done.name}\n${done.lines}\nTotal (COD): ${formatPrice(done.total)}`;
    return (
      <div className="max-w-xl space-y-5">
        <CheckCircle2 className="text-green-700" size={40} />
        <h2 className="text-4xl">Order placed</h2>
        <p>Your order ID is <strong>{done.trackingId}</strong>. Keep it to track your order. You will pay {formatPrice(done.total)} in cash on delivery.</p>
        <div className="flex flex-wrap gap-3">
          <a href={waLink(waPhone, msg)} target="_blank" rel="noopener" className="btn-wa"><MessageCircle size={16} /> Confirm on WhatsApp</a>
          <Link href="/track" className="btn-line">Track order</Link>
        </div>
      </div>
    );
  }
  if (!items.length) return <div><p className="text-charcoal/70">Your cart is empty.</p><Link href="/shop" className="btn-dark mt-6">Browse footwear</Link></div>;

  const field = (name: keyof F, label: string, props: any = {}) => (
    <label className="block text-sm"><span className="mb-1 block font-medium">{label}</span>
      {props.area ? <textarea rows={3} className="input" {...register(name)} /> : <input className="input" {...register(name)} {...props} />}
      {errors[name] && <span role="alert" className="mt-1 block text-red-700">{errors[name]?.message as string}</span>}
    </label>
  );
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-10 lg:grid-cols-3" noValidate>
      <div className="space-y-4 lg:col-span-2">
        {field('name', 'Full name', { autoComplete: 'name' })}
        {field('phone', 'Mobile number', { type: 'tel', autoComplete: 'tel', placeholder: '0300 1234567' })}
        {field('city', 'City', { autoComplete: 'address-level2' })}
        {field('address', 'Complete shipping address', { area: true })}
        {field('notes', 'Order notes (optional)', { area: true })}
        <p className="border border-charcoal/20 p-4 text-sm">Payment method: <strong>Cash on Delivery</strong></p>
      </div>
      <aside className="h-fit space-y-4 bg-beige/50 p-6">
        <h2 className="text-2xl">Order summary</h2>
        <ul className="space-y-2 text-sm">{items.map((i) => <li key={`${i.productId}${i.size}${i.color}`} className="flex justify-between gap-3"><span>{i.name} ({i.size}{i.color ? `, ${i.color}` : ''}) × {i.qty}</span><span>{formatPrice(i.price * i.qty)}</span></li>)}</ul>
        <div className="flex gap-2"><input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon code" className="input" aria-label="Coupon code" /><button type="button" onClick={applyCoupon} className="btn-line !px-4">Apply</button></div>
        {couponMsg && <p role="alert" className="text-sm text-red-700">{couponMsg}</p>}
        <div className="space-y-1 border-t border-charcoal/15 pt-3 text-sm">
          <p className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></p>
          {coupon && <p className="flex justify-between"><span>Discount ({coupon.code})</span><span>−{formatPrice(coupon.discount)}</span></p>}
          <p className="flex justify-between"><span>Delivery</span><span>{shipping ? formatPrice(shipping) : 'Free'}</span></p>
          <p className="flex justify-between pt-2 text-lg font-medium"><span>Total</span><span>{formatPrice(total)}</span></p>
        </div>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <button disabled={busy} className="btn-dark w-full">{busy ? 'Placing order…' : 'Place order'}</button>
      </aside>
    </form>
  );
}
