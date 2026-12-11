"use client";
import { useState } from "react";
import { useCart } from "@/store/cart";
import { whatsappUrl } from "@/lib/whatsapp";
import type { Product } from "@/types";
export default function ProductActions({product}:{product:Product}) {
 const [size,setSize]=useState(product.sizes[0]||""); const [color,setColor]=useState(product.colors[0]||""); const add=useCart(s=>s.add);
 const message=`Hello Mutalib's Leather Factory. I am interested in ${product.name}. Price: Rs. ${product.price}. Size: ${size||"Not selected"}. Color: ${color||"Not selected"}. Please confirm availability.`;
 return <div className="mt-8 space-y-5">{product.sizes.length>0&&<div><label className="text-xs uppercase tracking-widest">Size</label><div className="mt-2 flex flex-wrap gap-2">{product.sizes.map(x=><button key={x} onClick={()=>setSize(x)} className={`border px-4 py-2 text-xs ${size===x?"border-[#493326] bg-[#493326] text-white":"border-[#cdbdac]"}`}>{x}</button>)}</div></div>}{product.colors.length>0&&<div><label className="text-xs uppercase tracking-widest">Color</label><select value={color} onChange={e=>setColor(e.target.value)} className="mt-2 block w-full border border-[#cdbdac] bg-transparent p-3 text-sm">{product.colors.map(x=><option key={x}>{x}</option>)}</select></div>}<button onClick={()=>add({id:product._id,name:product.name,price:product.price,image:product.images[0],quantity:1,size,color})} className="btn-dark w-full">Add to cart</button><a href={whatsappUrl(message)} target="_blank" rel="noreferrer" className="btn-outline w-full">Ask / order on WhatsApp</a></div>;
}