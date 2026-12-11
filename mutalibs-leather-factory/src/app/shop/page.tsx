import ProductCard from "@/components/ProductCard";
import { demoProducts } from "@/lib/site";
export default async function Shop({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
 const { category } = await searchParams;
 const items = category ? demoProducts.filter(p => p.category.toLowerCase().replaceAll(" ","-") === category) : demoProducts;
 return <main className="container-wide min-h-[60vh] py-14"><p className="eyebrow text-[#98704d]">The collection</p><h1 className="mt-3 text-4xl font-light">Shop all pieces</h1><p className="mt-3 max-w-xl text-sm text-[#76685b]">Explore the current sample catalog. Product availability, materials, pricing and sizing must be confirmed by the factory before orders are accepted.</p><div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">{items.map(p=><ProductCard key={p._id} product={p}/>)}</div></main>;
}