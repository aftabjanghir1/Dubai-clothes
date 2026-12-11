"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { PackageSearch, Search, SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS } from "@/src/data/products";
import { applyFilters, CATEGORIES, DEFAULT_FILTERS, PRICE_RANGES, SORT_OPTIONS } from "@/src/lib/catalog";
import { useStore } from "@/src/lib/store";
import type { Department, PriceRange, SortKey } from "@/src/types";
import ProductCard from "./ProductCard";

const departments: { id: Department | "all"; label: string }[] = [
  { id: "all", label: "All products" },
  { id: "footwear", label: "Shoes" },
  { id: "clothing", label: "Clothing" },
];

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt ${
        active ? "border-cobalt bg-cobalt text-white" : "border-ink/15 bg-white text-ink/75 hover:border-cobalt/50"
      }`}
    >
      {children}
    </button>
  );
}

function SkeletonGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4" aria-hidden="true">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-2xl border border-ink/10 bg-white">
          <div className="aspect-square bg-mist" />
          <div className="space-y-2 p-4">
            <div className="h-3 w-1/3 rounded bg-mist" />
            <div className="h-4 w-4/5 rounded bg-mist" />
            <div className="h-4 w-1/2 rounded bg-mist" />
            <div className="h-9 rounded-full bg-mist" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Catalog() {
  const { filters, setFilters, resetFilters } = useStore();
  const [mounted, setMounted] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => setMounted(true), []);

  const results = useMemo(() => applyFilters(PRODUCTS, filters), [filters]);
  const categoryOptions = CATEGORIES.filter((c) => filters.department === "all" || c.department === filters.department);

  const isFiltered =
    filters.department !== DEFAULT_FILTERS.department ||
    filters.category !== DEFAULT_FILTERS.category ||
    filters.winter ||
    filters.seasonal ||
    filters.search !== "" ||
    filters.price !== "all" ||
    filters.inStockOnly;

  return (
    <section id="shop" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">Shop the collection</h2>
          <p className="mt-2 max-w-2xl text-ink/70">
            Browse shoes and clothing, filter by size range, price or season, then order on WhatsApp.
          </p>
        </div>
        <p className="rounded-xl bg-marigold-soft px-3 py-2 text-xs text-ink/75 sm:text-sm">
          Sample products, prices and availability are demonstration data. Confirm details with the shop.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1" role="search">
          <label htmlFor="catalog-search" className="sr-only">
            Search products
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <input
            id="catalog-search"
            type="search"
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            placeholder="Search by name, type or color, e.g. loafers, lawn, black"
            className="w-full rounded-full border border-ink/15 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-cobalt focus:ring-2 focus:ring-cobalt/20"
          />
        </div>
        <div className="flex gap-3">
          <label className="sr-only" htmlFor="sort">
            Sort products
          </label>
          <select
            id="sort"
            value={filters.sort}
            onChange={(e) => setFilters({ sort: e.target.value as SortKey })}
            className="flex-1 rounded-full border border-ink/15 bg-white px-4 py-3 text-sm outline-none focus:border-cobalt sm:flex-none"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setShowFilters((s) => !s)}
            aria-expanded={showFilters}
            aria-controls="filter-panel"
            className="flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-3 text-sm font-medium md:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
        </div>
      </div>

      <div id="filter-panel" className={`mt-4 space-y-4 rounded-2xl border border-ink/10 bg-mist p-4 sm:p-5 ${showFilters ? "block" : "hidden md:block"}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-semibold text-ink">Department</span>
          {departments.map((d) => (
            <Chip key={d.id} active={filters.department === d.id} onClick={() => setFilters({ department: d.id, category: "all" })}>
              {d.label}
            </Chip>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-semibold text-ink">{filters.department === "footwear" ? "Shoe type" : filters.department === "clothing" ? "Clothing type" : "Category"}</span>
          <Chip active={filters.category === "all"} onClick={() => setFilters({ category: "all" })}>
            All
          </Chip>
          {categoryOptions.map((c) => (
            <Chip key={c.id} active={filters.category === c.id} onClick={() => setFilters({ category: c.id })}>
              {c.label}
            </Chip>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-semibold text-ink">Season</span>
          <Chip active={filters.winter} onClick={() => setFilters({ winter: !filters.winter })}>
            Winter collection
          </Chip>
          <Chip active={filters.seasonal} onClick={() => setFilters({ seasonal: !filters.seasonal })}>
            Seasonal
          </Chip>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex items-center gap-2">
            <label htmlFor="price" className="text-sm font-semibold text-ink">
              Price
            </label>
            <select
              id="price"
              value={filters.price}
              onChange={(e) => setFilters({ price: e.target.value as PriceRange })}
              className="rounded-full border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-cobalt"
            >
              {PRICE_RANGES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={(e) => setFilters({ inStockOnly: e.target.checked })}
              className="h-4 w-4 rounded border-ink/30 accent-cobalt"
            />
            In stock only
          </label>
          {isFiltered && (
            <button type="button" onClick={resetFilters} className="ml-auto flex items-center gap-1 text-sm font-semibold text-rose hover:underline">
              <X className="h-4 w-4" /> Clear all filters
            </button>
          )}
        </div>
      </div>

      <p className="mt-5 text-sm text-ink/65" aria-live="polite">
        {mounted ? `Showing ${results.length} of ${PRODUCTS.length} products` : "Loading products..."}
      </p>

      <div className="mt-4">
        {!mounted ? (
          <SkeletonGrid />
        ) : results.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-ink/20 bg-white px-6 py-16 text-center">
            <PackageSearch className="h-10 w-10 text-ink/30" />
            <h3 className="text-lg font-semibold text-ink">No products match these filters</h3>
            <p className="max-w-sm text-sm text-ink/65">Try a different search word, widen the price range or clear the filters.</p>
            <button type="button" onClick={resetFilters} className="rounded-full bg-cobalt px-5 py-2.5 text-sm font-semibold text-white hover:bg-cobalt-dark">
              Show all products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
