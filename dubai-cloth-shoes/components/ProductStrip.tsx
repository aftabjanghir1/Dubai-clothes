import type { ReactNode } from "react";
import type { Product } from "@/src/types";
import ProductCard from "./ProductCard";

interface ProductStripProps {
  id?: string;
  title: string;
  subtitle: string;
  products: Product[];
  action?: ReactNode;
  tinted?: boolean;
}

export default function ProductStrip({ id, title, subtitle, products, action, tinted = false }: ProductStripProps) {
  if (products.length === 0) return null;
  return (
    <section id={id} className={tinted ? "bg-mist" : ""}>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h2>
            <p className="mt-1 text-ink/65">{subtitle}</p>
          </div>
          {action}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
