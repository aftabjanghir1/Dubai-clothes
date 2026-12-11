import Image from "next/image";
import { notFound } from "next/navigation";
import { demoProducts, site } from "@/lib/site";
import ProductActions from "@/components/ProductActions";
export default async function ProductPage({ params }: { params: Promise<{slug:string}> }) {
 const {slug}=await params; const p=demoProducts.find(x=>x.slug===slug); if(!p) notFound();
 return <main className="container-wide grid gap-10 py-14 md:grid-cols-2"><div className="relative aspect-[4/5] bg-[#e8ded1]"><Image src={p.images[0]} alt={p.name} fill className="object-cover" priority/></div><div className="py-4"><p className="eyebrow text-[#98704d]">{p.category}</p><h1 className="mt-4 text-4xl font-light">{p.name}</h1><p className="mt-4 text-xl">Rs. {p.price.toLocaleString("en-PK")}</p><p className="mt-6 text-sm leading-7 text-[#76685b]">{p.description}</p><p className="mt-5 text-xs text-[#76685b]">In stock (demo catalog): {p.stock}</p><ProductActions product={p}/><div className="mt-10 border-t border-[#e4d9cc] pt-6 text-sm leading-7 text-[#76685b]"><p>Product details and care instructions will be confirmed by the factory. Please contact us before ordering if you need specific leather, fit or sizing information.</p><p className="mt-3">Business: {site.name}, Multan, Pakistan.</p></div></div></main>;
}