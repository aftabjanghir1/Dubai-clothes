import { ArrowRight, Star } from "lucide-react";
import { getProduct } from "@/src/data/products";
import { STORE } from "@/src/lib/store-info";
import { generalInquiryLink } from "@/src/lib/whatsapp";
import CatalogLink from "./CatalogLink";
import ProductImage from "./ProductImage";
import WhatsAppIcon from "./WhatsAppIcon";

const heroIds = ["mens-urban-white-sneakers", "unstitched-floral-lawn-suit", "womens-blush-sneakers"] as const;

export default function Hero() {
  const [a, b, c] = heroIds.map((id) => getProduct(id));
  const shots = [
    { p: a, className: "col-span-1 row-span-2 translate-y-6" },
    { p: b, className: "col-span-1" },
    { p: c, className: "col-span-1" },
  ];

  return (
    <section id="top" className="relative overflow-hidden bg-cobalt text-white">
      {/* Tile-like pattern, a nod to Multan's blue pottery */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, transparent 0 8px, #fff 8px 10px, transparent 10px 22px, #fff 22px 24px, transparent 24px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <div>
          <p className="text-sm font-medium text-marigold">Mumtazabad Market Road, Multan</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Shoes and clothing for the whole family, at prices that make sense.
          </h1>
          <p className="mt-3 text-xl text-white/80" dir="rtl" lang="ur">
            {STORE.urduName}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {STORE.name} brings sneakers, joggers, loafers, winter shoes, unstitched suits and ready-to-wear
            garments online. Pick your size, add to cart and send your order on WhatsApp.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <CatalogLink
              patch={{ department: "footwear" }}
              className="inline-flex items-center gap-2 rounded-full bg-marigold px-6 py-3 font-semibold text-ink transition hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold/50"
            >
              Shop Shoes <ArrowRight className="h-4 w-4" />
            </CatalogLink>
            <CatalogLink
              patch={{ department: "clothing" }}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-cobalt focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
            >
              Explore Clothing
            </CatalogLink>
            <a
              href={generalInquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 font-semibold text-white transition hover:bg-whatsapp-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-whatsapp/50"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp Order
            </a>
          </div>

          <p className="mt-7 flex items-center gap-2 text-sm text-white/80">
            <span className="flex items-center gap-1 font-semibold text-white">
              <Star className="h-4 w-4 fill-marigold text-marigold" aria-hidden="true" />
              {STORE.googleRating}
            </span>
            Google rating from {STORE.reviewCountLabel} customer reviews
          </p>
        </div>

        {/* Arched product windows */}
        <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-3 sm:gap-4" aria-hidden="false">
          {shots.map(({ p, className }, i) =>
            p ? (
              <div
                key={p.id}
                className={`relative overflow-hidden rounded-t-[999px] rounded-b-2xl border-4 border-white/20 bg-white shadow-2xl ${className} ${
                  i === 0 ? "aspect-[3/5]" : "aspect-[4/5]"
                }`}
              >
                <ProductImage src={p.images[0]} alt={p.name} priority sizes="(min-width: 1024px) 18vw, 40vw" />
              </div>
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}
