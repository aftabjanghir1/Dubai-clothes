import type { Metadata } from 'next';
import { getSettings } from '@/lib/settings';
import CheckoutForm from './CheckoutForm';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Checkout', robots: { index: false } };

export default async function Checkout() {
  const s = await getSettings();
  return (
    <div className="container-x py-12">
      <h1 className="mb-8 text-5xl">Checkout</h1>
      <CheckoutForm waPhone={s.whatsapp} shippingFee={s.shippingFee} freeOver={s.freeShippingOver} />
    </div>
  );
}
