import type { Product } from "@/src/types";

// Demonstration catalog only. Replace sample prices, sizes, colors and stock with verified shop inventory.
export const products: Product[] = [
  {
    "id": "m-sneaker-01",
    "name": "Urban Motion Sneakers",
    "category": "Sneakers",
    "audience": "Men",
    "description": "Everyday sneakers with a clean, versatile profile.",
    "price": 3250,
    "originalPrice": 3990,
    "images": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "42",
      "43",
      "44",
      "45"
    ],
    "colors": [
      "Black",
      "White"
    ],
    "inStock": true,
    "featured": true,
    "isNew": true
  },
  {
    "id": "m-casual-02",
    "name": "Everyday Casual Loafers",
    "category": "Casual",
    "audience": "Men",
    "description": "Easy-going casual footwear for daily wear.",
    "price": 2890,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1614252369475-53145fc6e1b7?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "40",
      "41",
      "42",
      "43"
    ],
    "colors": [
      "Tan",
      "Brown"
    ],
    "inStock": true,
    "featured": true,
    "isNew": false
  },
  {
    "id": "m-formal-03",
    "name": "Classic Formal Lace-ups",
    "category": "Formal",
    "audience": "Men",
    "description": "A timeless formal silhouette for smart occasions.",
    "price": 4650,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1614252369475-53145fc6e1b7?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "41",
      "42",
      "43",
      "44"
    ],
    "colors": [
      "Black"
    ],
    "inStock": true,
    "featured": false,
    "isNew": false
  },
  {
    "id": "m-sport-04",
    "name": "Active Street Runners",
    "category": "Men",
    "audience": "Men",
    "description": "Sport-inspired shoes for an active everyday look.",
    "price": 3790,
    "originalPrice": 4290,
    "images": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "41",
      "42",
      "43",
      "44"
    ],
    "colors": [
      "Grey",
      "Black"
    ],
    "inStock": true,
    "featured": false,
    "isNew": true
  },
  {
    "id": "m-slip-05",
    "name": "Comfort Slip-ons",
    "category": "Casual",
    "audience": "Men",
    "description": "Simple slip-on styling for relaxed days.",
    "price": 2450,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "40",
      "41",
      "42",
      "43"
    ],
    "colors": [
      "Navy",
      "Black"
    ],
    "inStock": true,
    "featured": false,
    "isNew": false
  },
  {
    "id": "m-canvas-06",
    "name": "Canvas Low Tops",
    "category": "Sneakers",
    "audience": "Men",
    "description": "Minimal canvas-inspired low-top shoes.",
    "price": 2200,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44"
    ],
    "colors": [
      "White",
      "Navy"
    ],
    "inStock": true,
    "featured": false,
    "isNew": true
  },
  {
    "id": "w-sneaker-01",
    "name": "City Walk Sneakers",
    "category": "Sneakers",
    "audience": "Women",
    "description": "Fresh everyday sneakers with a streamlined shape.",
    "price": 3150,
    "originalPrice": 3690,
    "images": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "inStock": true,
    "featured": true,
    "isNew": true
  },
  {
    "id": "w-flat-02",
    "name": "Soft Step Flats",
    "category": "Women",
    "audience": "Women",
    "description": "Versatile flats for a simple, polished outfit.",
    "price": 1850,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39"
    ],
    "colors": [
      "Black",
      "Nude"
    ],
    "inStock": true,
    "featured": true,
    "isNew": false
  },
  {
    "id": "w-casual-03",
    "name": "Weekend Casual Shoes",
    "category": "Casual",
    "audience": "Women",
    "description": "Casual footwear designed for everyday outfits.",
    "price": 2690,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "37",
      "38",
      "39",
      "40"
    ],
    "colors": [
      "White",
      "Pink"
    ],
    "inStock": true,
    "featured": false,
    "isNew": false
  },
  {
    "id": "w-heel-04",
    "name": "Evening Block Heels",
    "category": "Women",
    "audience": "Women",
    "description": "A smart block-heel look for special plans.",
    "price": 3350,
    "originalPrice": 3890,
    "images": [
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39"
    ],
    "colors": [
      "Black",
      "Maroon"
    ],
    "inStock": true,
    "featured": false,
    "isNew": true
  },
  {
    "id": "w-slip-05",
    "name": "Easy Day Slip-ons",
    "category": "Women",
    "audience": "Women",
    "description": "An easy-wearing option for daily routines.",
    "price": 1990,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40"
    ],
    "colors": [
      "Grey",
      "Pink"
    ],
    "inStock": true,
    "featured": false,
    "isNew": false
  },
  {
    "id": "w-sandal-06",
    "name": "Summer Strap Sandals",
    "category": "Seasonal",
    "audience": "Women",
    "description": "Open and airy styling for warmer days.",
    "price": 1750,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39"
    ],
    "colors": [
      "Tan",
      "Black"
    ],
    "inStock": true,
    "featured": false,
    "isNew": true
  },
  {
    "id": "k-run-01",
    "name": "Junior Active Runners",
    "category": "Kids",
    "audience": "Kids",
    "description": "Sporty everyday shoes for little explorers.",
    "price": 2100,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "28",
      "29",
      "30",
      "31",
      "32"
    ],
    "colors": [
      "Blue",
      "Black"
    ],
    "inStock": true,
    "featured": true,
    "isNew": true
  },
  {
    "id": "k-school-02",
    "name": "School Day Shoes",
    "category": "Kids",
    "audience": "Kids",
    "description": "A neat, practical school-shoe style.",
    "price": 1950,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "29",
      "30",
      "31",
      "32",
      "33"
    ],
    "colors": [
      "Black"
    ],
    "inStock": true,
    "featured": false,
    "isNew": false
  },
  {
    "id": "k-light-03",
    "name": "Little Steps Sneakers",
    "category": "Kids",
    "audience": "Kids",
    "description": "Light-looking sneakers for everyday adventures.",
    "price": 2250,
    "originalPrice": 2590,
    "images": [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "27",
      "28",
      "29",
      "30",
      "31"
    ],
    "colors": [
      "White",
      "Blue"
    ],
    "inStock": true,
    "featured": false,
    "isNew": true
  },
  {
    "id": "k-sandal-04",
    "name": "Kids Summer Sandals",
    "category": "Seasonal",
    "audience": "Kids",
    "description": "Comfortable-looking open style for sunny days.",
    "price": 1450,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "27",
      "28",
      "29",
      "30"
    ],
    "colors": [
      "Blue",
      "Pink"
    ],
    "inStock": true,
    "featured": false,
    "isNew": false
  },
  {
    "id": "m-sandal-07",
    "name": "Weekend Slides",
    "category": "Seasonal",
    "audience": "Men",
    "description": "Relaxed slides for casual off-duty moments.",
    "price": 1350,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44"
    ],
    "colors": [
      "Black",
      "Olive"
    ],
    "inStock": true,
    "featured": false,
    "isNew": true
  },
  {
    "id": "m-boot-08",
    "name": "Rugged Casual Boots",
    "category": "Men",
    "audience": "Men",
    "description": "Boot-inspired style for a bold casual outfit.",
    "price": 5200,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "41",
      "42",
      "43",
      "44"
    ],
    "colors": [
      "Brown"
    ],
    "inStock": false,
    "featured": false,
    "isNew": false
  },
  {
    "id": "w-trainer-07",
    "name": "Studio Move Trainers",
    "category": "Women",
    "audience": "Women",
    "description": "A sporty profile for active everyday styling.",
    "price": 3550,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "37",
      "38",
      "39",
      "40"
    ],
    "colors": [
      "Lavender",
      "White"
    ],
    "inStock": true,
    "featured": false,
    "isNew": true
  },
  {
    "id": "w-mule-08",
    "name": "Modern Everyday Mules",
    "category": "Women",
    "audience": "Women",
    "description": "Easy slip-on style with a modern shape.",
    "price": 2150,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39"
    ],
    "colors": [
      "Tan",
      "Black"
    ],
    "inStock": true,
    "featured": false,
    "isNew": false
  },
  {
    "id": "k-light-05",
    "name": "Playtime Velcro Shoes",
    "category": "Kids",
    "audience": "Kids",
    "description": "Easy fastening style for busy little days.",
    "price": 1850,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "26",
      "27",
      "28",
      "29",
      "30"
    ],
    "colors": [
      "Red",
      "Navy"
    ],
    "inStock": true,
    "featured": false,
    "isNew": false
  },
  {
    "id": "m-formal-09",
    "name": "Smart Office Shoes",
    "category": "Formal",
    "audience": "Men",
    "description": "A clean formal option for work and occasions.",
    "price": 4250,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44"
    ],
    "colors": [
      "Black",
      "Dark Brown"
    ],
    "inStock": true,
    "featured": true,
    "isNew": false
  },
  {
    "id": "w-sandal-09",
    "name": "Everyday Comfort Sandals",
    "category": "Seasonal",
    "audience": "Women",
    "description": "A versatile sandal for relaxed daily wear.",
    "price": 1650,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40"
    ],
    "colors": [
      "Black",
      "Tan"
    ],
    "inStock": true,
    "featured": false,
    "isNew": false
  },
  {
    "id": "k-sneaker-06",
    "name": "Mini Street Sneakers",
    "category": "Kids",
    "audience": "Kids",
    "description": "A playful sneaker look for everyday outfits.",
    "price": 2050,
    "originalPrice": null,
    "images": [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85"
    ],
    "sizes": [
      "27",
      "28",
      "29",
      "30",
      "31"
    ],
    "colors": [
      "White",
      "Green"
    ],
    "inStock": true,
    "featured": false,
    "isNew": true
  }
];
