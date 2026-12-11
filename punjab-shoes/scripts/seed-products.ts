import fs from 'fs';
import path from 'path';
import { connectDB } from '../src/lib/db';
import { Category, Product } from '../src/models';

const imgDir = path.join(process.cwd(), 'public', 'images', 'products');
fs.mkdirSync(imgDir, { recursive: true });

function makeShoeSvg(title: string, subtitle: string, bg: string, accent: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
  <rect width="800" height="800" fill="${bg}"/>
  <circle cx="400" cy="360" r="220" fill="${accent}" opacity="0.14"/>
  <path d="M180 460 C210 380, 310 350, 410 370 C500 388, 560 420, 625 435 C645 440, 650 470, 635 485 L175 485 C165 485, 170 470, 180 460 Z" fill="${accent}"/>
  <rect x="170" y="485" width="470" height="22" rx="6" fill="#1a1412"/>
  <rect x="175" y="505" width="110" height="24" rx="4" fill="#1a1412"/>
  <text x="400" y="615" text-anchor="middle" font-family="Georgia, serif" font-size="34" font-weight="bold" fill="#2c221e">${title}</text>
  <text x="400" y="655" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="#6b5b52">${subtitle}</text>
</svg>`;
}

const assets = [
  { file: 'oxford-black.svg', title: 'Classic Oxford', sub: 'Full-Grain Black Leather', bg: '#f4f1ee', accent: '#1f1f1f' },
  { file: 'loafer-brown.svg', title: 'Penny Loafer', sub: 'Hand-Burnished Brown', bg: '#f6f0ea', accent: '#6f4228' },
  { file: 'peshawari-tan.svg', title: 'Peshawari Chappal', sub: 'Traditional Tan Leather', bg: '#f7f2e8', accent: '#9c6234' },
  { file: 'chelsea-boot.svg', title: 'Chelsea Boot', sub: 'Suede & Calfskin', bg: '#f2efec', accent: '#3c2a21' },
  { file: 'derby-burgundy.svg', title: 'Brogue Derby', sub: 'Deep Burgundy Finish', bg: '#f6eff0', accent: '#5e1f24' },
  { file: 'monk-cognac.svg', title: 'Double Monk Strap', sub: 'Cognac Italian Leather', bg: '#f8f2ea', accent: '#a85a2a' },
];

for (const a of assets) {
  fs.writeFileSync(path.join(imgDir, a.file), makeShoeSvg(a.title, a.sub, a.bg, a.accent));
}

async function seed() {
  await connectDB();

  const categoriesData = [
    {
      name: 'Oxfords',
      slug: 'oxfords',
      description: 'Timeless formal leather oxfords',
      image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=80',
      sortOrder: 1,
      active: true,
    },
    {
      name: 'Loafers',
      slug: 'loafers',
      description: 'Slip-on leather loafers for smart casual wear',
      image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80',
      sortOrder: 2,
      active: true,
    },
    {
      name: 'Peshawari Chappal',
      slug: 'peshawari-chappal',
      description: 'Handcrafted traditional Peshawari chappals',
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80',
      sortOrder: 3,
      active: true,
    },
    {
      name: 'Boots',
      slug: 'boots',
      description: 'Durable handcrafted leather boots',
      image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80',
      sortOrder: 4,
      active: true,
    },
  ];

  const catMap: Record<string, any> = {};
  for (const c of categoriesData) {
    const doc = await Category.findOneAndUpdate({ slug: c.slug }, c, { upsert: true, new: true });
    catMap[c.slug] = doc._id;
  }

  const productsData = [
    {
      name: 'Royal Cap-Toe Oxford',
      slug: 'royal-cap-toe-oxford',
      description: 'Handcrafted full-grain black calfskin oxford with Goodyear welted leather sole.',
      price: 8500,
      category: catMap['oxfords'],
      images: ['https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=80'],
      sizes: [
        { size: '40', stock: 8 },
        { size: '41', stock: 10 },
        { size: '42', stock: 12 },
        { size: '43', stock: 6 },
        { size: '44', stock: 4 },
      ],
      colors: ['Black'],
      featured: true,
      bestSeller: true,
      newArrival: false,
      active: true,
    },
    {
      name: 'Heritage Penny Loafer',
      slug: 'heritage-penny-loafer',
      description: 'Supple hand-burnished brown leather penny loafer with cushioned insole.',
      price: 7200,
      category: catMap['loafers'],
      images: ['https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80'],
      sizes: [
        { size: '40', stock: 5 },
        { size: '41', stock: 9 },
        { size: '42', stock: 11 },
        { size: '43', stock: 7 },
      ],
      colors: ['Brown', 'Tan'],
      featured: true,
      bestSeller: false,
      newArrival: true,
      active: true,
    },
    {
      name: 'Charsadda Classic Peshawari',
      slug: 'charsadda-classic-peshawari',
      description: 'Authentic double-sole tan leather Peshawari chappal stitched by master artisans.',
      price: 4500,
      category: catMap['peshawari-chappal'],
      images: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80'],
      sizes: [
        { size: '40', stock: 15 },
        { size: '41', stock: 15 },
        { size: '42', stock: 15 },
        { size: '43', stock: 10 },
        { size: '44', stock: 8 },
      ],
      colors: ['Tan', 'Black'],
      featured: true,
      bestSeller: true,
      newArrival: false,
      active: true,
    },
    {
      name: 'Lahore Chelsea Boot',
      slug: 'lahore-chelsea-boot',
      description: 'Sleek dark brown leather Chelsea boot with elastic side gussets and grippy sole.',
      price: 11500,
      category: catMap['boots'],
      images: ['https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80'],
      sizes: [
        { size: '41', stock: 6 },
        { size: '42', stock: 8 },
        { size: '43', stock: 5 },
        { size: '44', stock: 4 },
      ],
      colors: ['Dark Brown', 'Black'],
      featured: false,
      bestSeller: true,
      newArrival: true,
      active: true,
    },
    {
      name: 'Wingtip Brogue Derby',
      slug: 'wingtip-brogue-derby',
      description: 'Detailed wingtip brogue derby in rich burgundy calfskin.',
      price: 9200,
      category: catMap['oxfords'],
      images: ['https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?auto=format&fit=crop&w=800&q=80'],
      sizes: [
        { size: '40', stock: 4 },
        { size: '41', stock: 7 },
        { size: '42', stock: 9 },
        { size: '43', stock: 5 },
      ],
      colors: ['Burgundy'],
      featured: false,
      bestSeller: false,
      newArrival: true,
      active: true,
    },
    {
      name: 'Executive Double Monk Strap',
      slug: 'executive-double-monk-strap',
      description: 'Cognac leather double monk strap with brushed brass buckles.',
      price: 9800,
      category: catMap['loafers'],
      images: ['https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=800&q=80'],
      sizes: [
        { size: '40', stock: 5 },
        { size: '41', stock: 8 },
        { size: '42', stock: 10 },
        { size: '43', stock: 6 },
      ],
      colors: ['Cognac'],
      featured: true,
      bestSeller: false,
      newArrival: true,
      active: true,
    },
  ];

  for (const p of productsData) {
    await Product.findOneAndUpdate({ slug: p.slug }, p, { upsert: true, new: true });
  }

  console.log('Seeded 4 categories and 6 products with images in public/images/products/');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
