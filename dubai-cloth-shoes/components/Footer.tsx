import { MapPin, Phone } from "lucide-react";
import { MAPS_DIRECTIONS_URL, STORE } from "@/src/lib/store-info";
import { generalInquiryLink } from "@/src/lib/whatsapp";
import CatalogLink from "./CatalogLink";
import WhatsAppIcon from "./WhatsAppIcon";

const link = "text-left text-sm text-white/70 transition hover:text-marigold hover:underline";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-t-full rounded-b-lg bg-marigold font-display text-lg font-bold text-ink">D</span>
            <span>
              <span className="block font-display text-lg font-bold">{STORE.name}</span>
              <span className="block text-sm text-white/60" dir="rtl" lang="ur">
                {STORE.urduName}
              </span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            A clothing and footwear store in Multan offering affordable shoes, unstitched suits and ready-to-wear garments for men, women and kids.
          </p>
          <a
            href={generalInquiryLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white hover:bg-whatsapp-dark"
          >
            <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <nav aria-label="Quick links">
          <h2 className="font-semibold">Quick links</h2>
          <ul className="mt-4 space-y-2.5">
            <li><a href="#top" className={link}>Home</a></li>
            <li><CatalogLink patch={{ department: "footwear" }} className={link}>Shoes</CatalogLink></li>
            <li><CatalogLink patch={{ department: "clothing" }} className={link}>Cloth &amp; Garments</CatalogLink></li>
            <li><CatalogLink patch={{ winter: true }} className={link}>Winter Collection</CatalogLink></li>
            <li><a href="#reviews" className={link}>Customer Reviews</a></li>
            <li><a href="#visit" className={link}>Visit Store</a></li>
          </ul>
        </nav>

        <nav aria-label="Product categories">
          <h2 className="font-semibold">Categories</h2>
          <ul className="mt-4 space-y-2.5">
            <li><CatalogLink patch={{ category: "mens-shoes" }} className={link}>Men&apos;s Shoes</CatalogLink></li>
            <li><CatalogLink patch={{ category: "womens-shoes" }} className={link}>Women&apos;s Shoes</CatalogLink></li>
            <li><CatalogLink patch={{ category: "kids-shoes" }} className={link}>Kids&apos; Shoes</CatalogLink></li>
            <li><CatalogLink patch={{ category: "unstitched-suits" }} className={link}>Unstitched Suits</CatalogLink></li>
            <li><CatalogLink patch={{ category: "ready-to-wear" }} className={link}>Ready-to-Wear</CatalogLink></li>
            <li><CatalogLink patch={{ category: "kids-clothing" }} className={link}>Kids&apos; Clothing</CatalogLink></li>
          </ul>
        </nav>

        <div>
          <h2 className="font-semibold">Contact</h2>
          <address className="mt-4 space-y-3 text-sm not-italic text-white/70">
            <p className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
              <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-marigold hover:underline">
                {STORE.addressLine1}, {STORE.addressLine2}
              </a>
            </p>
            <p className="flex gap-2">
              <Phone className="h-4 w-4 shrink-0 text-marigold" aria-hidden="true" />
              <a href={STORE.phoneHref} className="hover:text-marigold hover:underline">{STORE.phoneDisplay}</a>
            </p>
            <p className="flex gap-2">
              <WhatsAppIcon className="h-4 w-4 shrink-0 text-marigold" />
              {STORE.whatsappDisplay}
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/55 sm:px-6">
        <p>© {new Date().getFullYear()} {STORE.name}, Multan. All rights reserved.</p>
        <p className="mt-1">Product images, prices and availability shown are sample demonstration data and not verified live inventory.</p>
      </div>
    </footer>
  );
}
