import Link from 'next/link';
import LogoutButton from '@/components/admin/LogoutButton';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin | Punjab Shoes', robots: { index: false, follow: false } };
const links = [['Overview', '/admin'], ['Products', '/admin/products'], ['Categories', '/admin/categories'], ['Orders', '/admin/orders'], ['Customers', '/admin/customers'],
  ['Reviews', '/admin/reviews'], ['Coupons', '/admin/coupons'], ['Inquiries', '/admin/inquiries'], ['Settings', '/admin/settings']];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen md:flex">
      <aside className="bg-charcoal p-4 text-beige md:w-56 md:shrink-0">
        <p className="mb-4 font-serif text-xl font-bold text-ivory">Punjab Shoes</p>
        <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm md:flex-col">
          {links.map(([l, h]) => <Link key={h} href={h} className="py-1.5 hover:text-bronze">{l}</Link>)}
          <Link href="/" target="_blank" className="py-1.5 text-beige/60 hover:text-bronze">View website</Link>
          <LogoutButton />
        </nav>
      </aside>
      <div className="min-w-0 flex-1 p-4 sm:p-8">{children}</div>
    </div>
  );
}
