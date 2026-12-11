export const site = {
  name: "Mutalib's Leather Factory",
  tagline: "Crafted in Leather. Made to Last.",
  address: "Qadri Street, Opposite Al-Arafat Marriage Club, Near Qasim Fort Metro Station, Chungi 9, Multan, Pakistan",
  phone: "+92 334 7214721",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923347214721",
  rating: "4.8",
  reviewCount: "29",
  // Replace these demo Unsplash URLs with original factory/product photography.
  images: {
    hero: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=1800&q=85",
    jacket: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=85",
    biker: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=85",
    wallet: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1000&q=85",
    belt: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=1000&q=85",
    shoes: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85"
  }
};
export const categories = [
  { name: "Leather Jackets", slug: "leather-jackets", image: site.images.jacket },
  { name: "Biker Jackets", slug: "biker-jackets", image: site.images.biker },
  { name: "Wallets", slug: "wallets", image: site.images.wallet },
  { name: "Belts", slug: "belts", image: site.images.belt }
];
export const demoProducts = [
  { _id: "demo-1", name: "Classic Brown Leather Jacket", slug: "classic-brown-leather-jacket", category: "Leather Jackets", price: 18500, images: [site.images.jacket], sizes: ["S","M","L","XL"], colors: ["Brown","Black"], stock: 8, description: "A timeless everyday jacket silhouette. Confirm leather type and specifications with the factory before purchase.", featured: true },
  { _id: "demo-2", name: "Urban Biker Jacket", slug: "urban-biker-jacket", category: "Biker Jackets", price: 22000, images: [site.images.biker], sizes: ["S","M","L","XL"], colors: ["Black"], stock: 5, description: "A clean biker-inspired profile. Actual materials and measurements are confirmed by the seller.", featured: true },
  { _id: "demo-3", name: "Classic Leather Wallet", slug: "classic-leather-wallet", category: "Wallets", price: 3500, images: [site.images.wallet], sizes: [], colors: ["Brown","Black"], stock: 12, description: "Minimal everyday wallet. Confirm product material and dimensions with the factory.", featured: true },
  { _id: "demo-4", name: "Leather Belt", slug: "leather-belt", category: "Belts", price: 2800, images: [site.images.belt], sizes: ["32","34","36","38","40"], colors: ["Brown","Black"], stock: 10, description: "Classic belt style. Confirm sizing and specifications before ordering.", featured: false }
];