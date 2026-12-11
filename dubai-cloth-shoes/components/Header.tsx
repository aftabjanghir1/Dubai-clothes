"use client";

import { useState, type FormEvent } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/src/lib/store";
import { STORE } from "@/src/lib/store-info";
import { generalInquiryLink } from "@/src/lib/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Header() {
  const { itemCount, setCartOpen, goToCatalog, filters } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const closeMenu = () => setMenuOpen(false);

  const linkClass =
    "rounded-full px-3 py-2 text-sm font-medium text-ink/80 transition hover:bg-cobalt-soft hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt";

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    goToCatalog({ search: query.trim() });
    closeMenu();
  };

  const navItems = (
    <>
      <a href="#top" className={linkClass} onClick={closeMenu}>
        Home
      </a>
      <button type="button" className={linkClass} onClick={() => { goToCatalog({ department: "footwear" }); closeMenu(); }}>
        Shoes
      </button>
      <button type="button" className={linkClass} onClick={() => { goToCatalog({ department: "clothing" }); closeMenu(); }}>
        Cloth &amp; Garments
      </button>
      <button type="button" className={linkClass} onClick={() => { goToCatalog({ winter: true }); closeMenu(); }}>
        Winter Collection
      </button>
      <a href="#reviews" className={linkClass} onClick={closeMenu}>
        Customer Reviews
      </a>
      <a href="#visit" className={linkClass} onClick={closeMenu}>
        Visit Store
      </a>
    </>
  );

  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label={`${STORE.name} home`}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-t-full rounded-b-lg bg-cobalt font-display text-lg font-bold text-marigold">
            D
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-bold tracking-tight text-ink sm:text-lg">{STORE.name}</span>
            <span className="block text-xs text-ink/60" dir="rtl" lang="ur">
              {STORE.urduName}
            </span>
          </span>
        </a>

        <nav className="ml-4 hidden items-center gap-0.5 xl:flex" aria-label="Main navigation">
          {navItems}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <form onSubmit={onSearch} className="hidden lg:block" role="search">
            <label htmlFor="header-search" className="sr-only">
              Search products
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
              <input
                id="header-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={filters.search ? `Searching: ${filters.search}` : "Search shoes, suits, kurtas"}
                className="w-56 rounded-full border border-ink/15 bg-mist py-2 pl-9 pr-3 text-sm outline-none transition focus:border-cobalt focus:bg-white focus:ring-2 focus:ring-cobalt/20"
              />
            </div>
          </form>

          <a
            href={generalInquiryLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-white transition hover:bg-whatsapp-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-whatsapp/40 sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp us
          </a>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition hover:border-cobalt hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
            aria-label={`Open shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
          >
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-marigold px-1 text-[11px] font-bold text-ink">
                {itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink xl:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="animate-fade-in border-t border-ink/10 bg-white px-4 pb-5 pt-3 xl:hidden">
          <form onSubmit={onSearch} role="search" className="mb-3">
            <label htmlFor="mobile-search" className="sr-only">
              Search products
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
              <input
                id="mobile-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search shoes, suits, kurtas"
                className="w-full rounded-full border border-ink/15 bg-mist py-2.5 pl-9 pr-3 text-sm outline-none focus:border-cobalt focus:bg-white"
              />
            </div>
          </form>
          <nav className="flex flex-col items-stretch [&>*]:rounded-xl [&>*]:px-3 [&>*]:py-3 [&>*]:text-left [&>*]:text-base" aria-label="Mobile navigation">
            {navItems}
          </nav>
          <a
            href={generalInquiryLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-sm font-semibold text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
