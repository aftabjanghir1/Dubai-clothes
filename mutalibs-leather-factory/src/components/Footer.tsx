import Link from "next/link";
import { MapPin, Phone, Instagram } from "lucide-react";
import { site } from "@/lib/site";
export default function Footer() {
 return <footer className="bg-[#211914] text-[#f6f1e9]">
  <div className="container-wide grid gap-10 py-14 md:grid-cols-3">
   <div><p className="text-lg tracking-[.16em]">MUTALIB'S</p><p className="mt-1 text-[9px] tracking-[.3em] text-[#c39a70]">LEATHER FACTORY</p><p className="mt-5 max-w-xs text-sm leading-6 text-[#c9bdb1]">Leather pieces selected with care. Discover the collection or speak with our team about a custom order.</p></div>
   <div><p className="eyebrow text-[#c39a70]">Explore</p><div className="mt-5 grid gap-3 text-sm text-[#ded4ca]"><Link href="/shop">Shop collection</Link><Link href="/custom-orders">Custom jacket orders</Link><Link href="/wholesale">Wholesale & private label</Link><Link href="/contact">Contact</Link></div></div>
   <div><p className="eyebrow text-[#c39a70]">Visit / Contact</p><p className="mt-5 flex gap-3 text-sm leading-6 text-[#ded4ca]"><MapPin size={17} className="mt-1 shrink-0"/>{site.address}</p><p className="mt-3 flex gap-3 text-sm text-[#ded4ca]"><Phone size={16}/>{site.phone}</p><a className="mt-4 inline-flex gap-2 text-sm text-[#ded4ca]" href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={16}/> Instagram</a></div>
  </div><div className="border-t border-white/10 py-5 text-center text-[10px] tracking-wider text-[#a99b8e]">© {new Date().getFullYear()} Mutalib's Leather Factory. All rights reserved.</div>
 </footer>;
}