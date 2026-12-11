import Link from "next/link";
import { ShoppingBag } from "lucide-react";
export default function Header() {
 return <header className="sticky top-0 z-40 border-b border-[#e4d9cc] bg-[#F6F1E9]/95 backdrop-blur">
  <div className="container-wide flex h-[76px] items-center justify-between">
   <Link href="/" className="leading-tight"><span className="block text-[17px] font-semibold tracking-[.16em]">MUTALIB'S</span><span className="block text-[9px] tracking-[.34em] text-[#8c6a4e]">LEATHER FACTORY</span></Link>
   <nav className="hidden items-center gap-7 text-[11px] uppercase tracking-[.13em] md:flex"><Link href="/shop">Shop</Link><Link href="/custom-orders">Custom Orders</Link><Link href="/wholesale">Wholesale</Link><Link href="/about">Our Story</Link><Link href="/contact">Contact</Link></nav>
   <Link href="/cart" aria-label="Shopping cart" className="flex items-center gap-2 text-xs"><ShoppingBag size={19}/><span className="hidden sm:inline">Cart</span></Link>
  </div>
 </header>;
}