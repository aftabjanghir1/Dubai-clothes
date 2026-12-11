import Link from 'next/link';
import { connectDB } from '@/lib/db';
import { Product, Order, Customer, Inquiry } from '@/models';
import { formatPrice, ser } from '@/lib/utils';

export default async function Overview() {
  await connectDB();
  const [products, orders, pending, customers, inquiries, recent, low] = await Promise.all([
    Product.countDocuments(), Order.countDocuments(), Order.countDocuments({ status: 'pending' }), Customer.countDocuments(), Inquiry.countDocuments({ handled: false }),
    Order.find().sort({ createdAt: -1 }).limit(6).lean().then(ser) as Promise<any[]>,
    Product.find({ active: true }).select('name sizes').lean().then(ser) as Promise<any[]>,
  ]);
  const lowStock = low.filter((p) => p.sizes.reduce((a: number, s: any) => a + s.stock, 0) <= 5);
  const stats = [['Products', products, '/admin/products'], ['Orders', orders, '/admin/orders'], ['Pending orders', pending, '/admin/orders'], ['Customers', customers, '/admin/customers'], ['Open inquiries', inquiries, '/admin/inquiries']];
  return (
    <div className="space-y-10">
      <h1 className="text-4xl">Overview</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        {stats.map(([l, n, h]: any) => <Link key={l} href={h} className="border border-charcoal/15 bg-white p-4"><p className="text-3xl font-serif">{n}</p><p className="text-sm text-charcoal/60">{l}</p></Link>)}
      </div>
      <section><h2 className="mb-3 text-2xl">Recent orders</h2>
        {recent.length === 0 ? <p className="text-charcoal/60">No orders yet.</p> : (
          <ul className="divide-y divide-charcoal/10 border border-charcoal/15 bg-white text-sm">
            {recent.map((o) => <li key={o._id} className="flex justify-between gap-4 p-3"><span>{o.trackingId} · {o.customer.name}</span><span className="capitalize">{o.status} · {formatPrice(o.total)}</span></li>)}
          </ul>)}
      </section>
      <section><h2 className="mb-3 text-2xl">Low or no stock</h2>
        {lowStock.length === 0 ? <p className="text-charcoal/60">Nothing is running low.</p> : <ul className="text-sm">{lowStock.map((p) => <li key={p._id}>{p.name}: {p.sizes.reduce((a: number, s: any) => a + s.stock, 0)} pairs left</li>)}</ul>}
      </section>
    </div>
  );
}
