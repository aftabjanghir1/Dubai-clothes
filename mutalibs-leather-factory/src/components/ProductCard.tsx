import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
export default function ProductCard({ product }: { product: Product }) {
 return <article className="group">
  <Link href={`/product/${product.slug}`} className="block overflow-hidden bg-[#e8ded1]">
   <div className="relative aspect-[4/5]"><Image src={product.images[0]} alt={product.name} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(max-width:768px) 50vw, 25vw"/></div>
  </Link>
  <div className="flex items-start justify-between gap-2 pt-3"><div><Link href={`/product/${product.slug}`} className="text-sm">{product.name}</Link><p className="mt-1 text-xs text-[#806c5b]">{product.category}</p></div><p className="whitespace-nowrap text-sm">Rs. {product.price.toLocaleString("en-PK")}</p></div>
 </article>;
}