import { MapPin, Navigation, Phone } from "lucide-react";
import { MAPS_DIRECTIONS_URL, MAPS_EMBED_URL, STORE } from "@/src/lib/store-info";
import { generalInquiryLink } from "@/src/lib/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Location() {
  return (
    <section id="visit" className="scroll-mt-20 bg-mist">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">Visit the store</h2>
          <p className="mt-2 text-ink/70">Try on shoes and feel the fabric in person, or call ahead to check availability.</p>

          <address className="mt-6 space-y-4 not-italic">
            <div className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" aria-hidden="true" />
              <p className="text-ink">
                <span className="font-semibold">{STORE.name}</span>
                <br />
                {STORE.addressLine1}
                <br />
                {STORE.addressLine2}
              </p>
            </div>
            <div className="flex gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" aria-hidden="true" />
              <p className="text-ink">
                <a href={STORE.phoneHref} className="font-semibold hover:underline">
                  {STORE.phoneDisplay}
                </a>
              </p>
            </div>
          </address>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cobalt px-5 py-3 text-sm font-semibold text-white hover:bg-cobalt-dark"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions
            </a>
            <a
              href={generalInquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-white hover:bg-whatsapp-dark"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp {STORE.whatsappDisplay}
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm">
          <iframe
            title={`Map showing ${STORE.name} on ${STORE.addressLine1}, Multan`}
            src={MAPS_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full border-0 lg:h-full lg:min-h-[22rem]"
          />
        </div>
      </div>
    </section>
  );
}
