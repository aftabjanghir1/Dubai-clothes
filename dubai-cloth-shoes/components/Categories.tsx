import { Footprints, Shirt, Snowflake, Sparkles, Baby, Layers, Heart } from "lucide-react";
import type { ReactNode } from "react";
import { PRODUCTS } from "@/src/data/products";
import type { CatalogFilters } from "@/src/types";
import CatalogLink from "./CatalogLink";

interface Tile {
  label: string;
  hint: string;
  icon: ReactNode;
  patch: Partial<CatalogFilters>;
  count: number;
  tone: string;
}

const icon = "h-6 w-6";

const footwear: Tile[] = [
  { label: "Men's Shoes", hint: "Sneakers, joggers, loafers", icon: <Footprints className={icon} />, patch: { category: "mens-shoes" }, count: PRODUCTS.filter((p) => p.category === "mens-shoes").length, tone: "bg-cobalt-soft text-cobalt" },
  { label: "Women's Shoes", hint: "Sneakers, slip-ons, moccasins", icon: <Heart className={icon} />, patch: { category: "womens-shoes" }, count: PRODUCTS.filter((p) => p.category === "womens-shoes").length, tone: "bg-rose-soft text-rose" },
  { label: "Kids' Shoes", hint: "School and play", icon: <Baby className={icon} />, patch: { category: "kids-shoes" }, count: PRODUCTS.filter((p) => p.category === "kids-shoes").length, tone: "bg-marigold-soft text-marigold-dark" },
  { label: "Winter Collection", hint: "Closed shoes and warm wear", icon: <Snowflake className={icon} />, patch: { winter: true }, count: PRODUCTS.filter((p) => p.winter).length, tone: "bg-turquoise-soft text-turquoise-dark" },
];

const clothing: Tile[] = [
  { label: "Unstitched Suits", hint: "Lawn, khaddar, cotton", icon: <Layers className={icon} />, patch: { category: "unstitched-suits" }, count: PRODUCTS.filter((p) => p.category === "unstitched-suits").length, tone: "bg-turquoise-soft text-turquoise-dark" },
  { label: "Ready-to-Wear", hint: "Kurtas, kurtis, sets", icon: <Shirt className={icon} />, patch: { category: "ready-to-wear" }, count: PRODUCTS.filter((p) => p.category === "ready-to-wear").length, tone: "bg-cobalt-soft text-cobalt" },
  { label: "Seasonal Collection", hint: "Picks for the season", icon: <Sparkles className={icon} />, patch: { seasonal: true }, count: PRODUCTS.filter((p) => p.seasonal).length, tone: "bg-marigold-soft text-marigold-dark" },
];

function Group({ title, tiles }: { title: string; tiles: Tile[] }) {
  return (
    <div>
      <h3 className="mb-3 font-display text-xl font-bold text-ink">{title}</h3>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {tiles.map((t) => (
          <CatalogLink
            key={t.label}
            patch={t.patch}
            className="group flex flex-col items-start gap-3 rounded-2xl border border-ink/10 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-cobalt/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt sm:p-5"
          >
            <span className={`flex h-12 w-12 items-center justify-center rounded-t-full rounded-b-xl ${t.tone}`}>{t.icon}</span>
            <span>
              <span className="block font-semibold text-ink">{t.label}</span>
              <span className="block text-sm text-ink/60">{t.hint}</span>
            </span>
            <span className="mt-auto text-sm font-medium text-cobalt group-hover:underline">
              View {t.count} {t.count === 1 ? "item" : "items"}
            </span>
          </CatalogLink>
        ))}
      </div>
    </div>
  );
}

export default function Categories() {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">Find what you need</h2>
      <p className="mt-2 max-w-2xl text-ink/70">Choose a section and the catalog below filters to match.</p>
      <div className="mt-8 space-y-9">
        <Group title="Footwear" tiles={footwear} />
        <Group title="Clothing" tiles={clothing} />
      </div>
    </section>
  );
}
