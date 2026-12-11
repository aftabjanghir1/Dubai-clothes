export const STORE = {
  name: "Dubai Cloth & Shoes",
  mapsListing: "Dubai Shoes",
  urduName: "دبئی کلاتھ اینڈ شوز",
  announcement: "Affordable Fashion | Shoes & Clothing | Multan",
  addressLine1: "Mumtazabad Market Road",
  addressLine2: "Mumtazabad Colony, Multan, Pakistan",
  phoneDisplay: "0300-6335494",
  phoneHref: "tel:+923006335494",
  whatsappNumber: "923006335494",
  whatsappDisplay: "+92 300 6335494",
  googleRating: 4.4,
  reviewCountLabel: "20+",
} as const;

const mapsQuery = encodeURIComponent(
  "Dubai Shoes, Mumtazabad Market Road, Mumtazabad Colony, Multan, Pakistan",
);

export const MAPS_VIEW_URL = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;

/** Builds a WhatsApp click-to-chat link with a pre-filled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
