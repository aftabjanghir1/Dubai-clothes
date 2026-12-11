import { ArrowRight } from "lucide-react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Catalog from "@/components/Catalog";
import CatalogLink from "@/components/CatalogLink";
import Categories from "@/components/Categories";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Location from "@/components/Location";
import ProductStrip from "@/components/ProductStrip";
import Providers from "@/components/Providers";
import Reviews from "@/components/Reviews";
import { PRODUCTS } from "@/src/data/products";
import { STORE } from "@/src/lib/store-info";

const featured = PRODUCTS.filter((p) => p.featured).sort((a, b) => b.popularity - a.popularity).slice(0, 8);
const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
const winter = PRODUCTS.filter((p) => p.winter).slice(0, 4);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: STORE.name,
  alternateName: STORE.mapsListing,
  telephone: "+923006335494",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${STORE.addressLine1}, Mumtazabad Colony`,
    addressLocality: "Multan",
    addressCountry: "PK",
  },
};

const seeAll = "inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:underline";

export default function HomePage() {
  return (
    <Providers>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <Categories />
        <ProductStrip
          title="Featured products"
          subtitle="Popular picks from our shoes and clothing sections."
          products={featured}
          tinted
        />
        <ProductStrip
          title="New arrivals"
          subtitle="Recently added to the catalog."
          products={newArrivals}
          action={
            <CatalogLink patch={{ sort: "newest" }} className={seeAll}>
              See newest first <ArrowRight className="h-4 w-4" />
            </CatalogLink>
          }
        />
        <ProductStrip
          title="Winter collection"
          subtitle="Warm closed shoes and cold-season clothing."
          products={winter}
          tinted
          action={
            <CatalogLink patch={{ winter: true }} className={seeAll}>
              View full winter collection <ArrowRight className="h-4 w-4" />
            </CatalogLink>
          }
        />
        <Catalog />
        <Highlights />
        <Reviews />
        <Location />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </Providers>
  );
}
