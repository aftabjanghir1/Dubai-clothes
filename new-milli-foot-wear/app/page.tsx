"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight,
  Filter, Heart, MapPin, Menu, Minus, Plus, Search, ShoppingBag, SlidersHorizontal,
  Star, Truck, X, MessageCircle, Phone, Footprints, ShieldCheck, Store
} from "lucide-react";
import { products } from "@/src/data/products";
import type { CartItem, Category, CheckoutDetails, Product } from "@/src/types";
import { buildCartMessage, buildCheckoutMessage, buildWhatsAppUrl, formatPKR } from "@/src/lib/utils";

const categories: { label: string; value: Category | "All"; subtitle: string }[] = [
  { label: "All footwear", value: "All", subtitle: "The full edit" },
  { label: "Men", value: "Men", subtitle: "Everyday essentials" },
  { label: "Women", value: "Women", subtitle: "Made for your rhythm" },
  { label: "Kids", value: "Kids", subtitle: "Little steps" },
  { label: "Sneakers", value: "Sneakers", subtitle: "Off-duty favorites" },
  { label: "Formal", value: "Formal", subtitle: "A sharper finish" },
  { label: "Seasonal", value: "Seasonal", subtitle: "In-season styles" }
];
const emptyDetails: CheckoutDetails = { fullName: "", phone: "", whatsapp: "", address: "", city: "Multan", notes: "" };

function openWhatsApp(message: string) {
  window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}

function ProductCard({ product, onOpen, onAdd }: { product: Product; onOpen: (p: Product) => void; onAdd: (p: Product) => void }) {
  const [saved, setSaved] = useState(false);
  return (
    <article className="product-card group">
      <button className="product-image" onClick={() => onOpen(product)} aria-label={`View ${product.name}`}>
        <Image src={product.images[0]} alt={product.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" />
        <div className="product-tags">
          {product.isNew && <span className="tag tag-dark">New arrival</span>}
          {product.originalPrice && <span className="tag tag-sale">Special price</span>}
        </div>
      </button>
      <button className={`save-btn ${saved ? "saved" : ""}`} onClick={() => setSaved(!saved)} aria-label={saved ? "Remove from saved" : "Save product"}><Heart size={17} fill={saved ? "currentColor" : "none"} /></button>
      <div className="product-info">
        <div className="product-meta"><span>{product.audience}</span><span className={product.inStock ? "stock" : "out-stock"}>{product.inStock ? "Available to enquire" : "Check availability"}</span></div>
        <button className="product-name" onClick={() => onOpen(product)}>{product.name}</button>
        <div className="product-bottom"><div><strong>{formatPKR(product.price)}</strong>{product.originalPrice && <del>{formatPKR(product.originalPrice)}</del>}</div><button className="quick-add" onClick={() => onOpen(product)} aria-label={`Choose options for ${product.name}`}><Plus size={18}/></button></div>
      </div>
    </article>
  );
}

function ProductModal({ product, onClose, onAdd, onOrder }: { product: Product; onClose: () => void; onAdd: (p: Product, size: string, color: string, quantity: number) => void; onOrder: (p: Product, size: string, color: string, quantity: number) => void }) {
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  return <div className="overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <section className="product-modal" role="dialog" aria-modal="true" aria-label={`${product.name} details`}>
      <button className="modal-close" onClick={onClose} aria-label="Close"><X/></button>
      <div className="modal-image"><Image src={product.images[0]} alt={product.name} fill sizes="(max-width: 700px) 100vw, 50vw"/></div>
      <div className="modal-content">
        <p className="eyebrow">{product.audience} / {product.category}</p>
        <h2>{product.name}</h2>
        <div className="modal-price">{formatPKR(product.price)} {product.originalPrice && <del>{formatPKR(product.originalPrice)}</del>}</div>
        <p className="muted">{product.description}</p>
        <p className="field-label">Select size <button className="size-guide" onClick={() => alert("Shoe sizes are shown as supplied in this demonstration catalog. Please confirm fit and availability with the shop.")}>Size guide</button></p>
        <div className="choice-row">{product.sizes.map(s => <button key={s} className={`choice ${size === s ? "active" : ""}`} onClick={() => setSize(s)}>{s}</button>)}</div>
        <p className="field-label">Color</p>
        <div className="choice-row">{product.colors.map(c => <button key={c} className={`choice color-choice ${color === c ? "active" : ""}`} onClick={() => setColor(c)}>{c}</button>)}</div>
        <p className="availability"><span className={product.inStock ? "dot" : "dot muted-dot"}/>{product.inStock ? "Listed as available to enquire" : "Please ask the shop about availability"}</p>
        <div className="modal-actions">
          <div className="quantity"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Minus size={15}/></button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity"><Plus size={15}/></button></div>
          <button className="btn btn-dark grow" onClick={() => { onAdd(product, size, color, quantity); onClose(); }}>Add to bag <ShoppingBag size={16}/></button>
        </div>
        <button className="btn btn-whatsapp full" onClick={() => onOrder(product, size, color, quantity)}><MessageCircle size={17}/> Order via WhatsApp</button>
      </div>
    </section>
  </div>;
}

function CartDrawer({ items, onClose, onUpdate, onRemove, onCheckout }: { items: CartItem[]; onClose: () => void; onUpdate: (id: string, size: string, color: string, qty: number) => void; onRemove: (id: string, size: string, color: string) => void; onCheckout: () => void }) {
  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  return <div className="overlay drawer-overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <aside className="cart-drawer" aria-label="Shopping bag">
      <div className="drawer-head"><div><p className="eyebrow">YOUR SELECTION</p><h2>Your bag <span>({items.reduce((n, i) => n + i.quantity, 0)})</span></h2></div><button className="icon-btn" onClick={onClose} aria-label="Close cart"><X/></button></div>
      {items.length === 0 ? <div className="empty-cart"><div className="empty-icon"><ShoppingBag size={28}/></div><h3>Your bag is waiting</h3><p className="muted">Find a pair that feels like you.</p><button className="btn btn-dark" onClick={onClose}>Explore collection <ArrowRight size={16}/></button></div> :
      <>
        <div className="cart-items">{items.map(item => <div className="cart-item" key={`${item.product.id}-${item.size}-${item.color}`}>
          <div className="cart-thumb"><Image src={item.product.images[0]} alt={item.product.name} fill sizes="100px"/></div>
          <div className="cart-item-info"><strong>{item.product.name}</strong><span>Size {item.size} · {item.color}</span><b>{formatPKR(item.product.price * item.quantity)}</b>
            <div className="cart-controls"><button onClick={() => onUpdate(item.product.id,item.size,item.color,item.quantity-1)} aria-label="Decrease"><Minus size={13}/></button><span>{item.quantity}</span><button onClick={() => onUpdate(item.product.id,item.size,item.color,item.quantity+1)} aria-label="Increase"><Plus size={13}/></button><button className="remove" onClick={() => onRemove(item.product.id,item.size,item.color)}>Remove</button></div>
          </div>
        </div>)}</div>
        <div className="cart-summary"><div className="summary-line"><span>Subtotal</span><strong>{formatPKR(total)}</strong></div><p className="tiny muted">Delivery details and any applicable charges can be confirmed with the shop.</p><button className="btn btn-dark full" onClick={onCheckout}>Continue to checkout <ArrowRight size={16}/></button><button className="btn btn-whatsapp full" onClick={() => openWhatsApp(buildCartMessage(items))}><MessageCircle size={16}/> Order via WhatsApp</button></div>
      </>}
    </aside>
  </div>;
}

function CheckoutModal({ items, onClose }: { items: CartItem[]; onClose: () => void }) {
  const [details, setDetails] = useState<CheckoutDetails>(emptyDetails);
  const [error, setError] = useState("");
  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const update = (key: keyof CheckoutDetails, value: string) => setDetails(prev => ({ ...prev, [key]: value }));
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!details.fullName.trim() || !details.phone.trim() || !details.address.trim() || !details.city.trim()) {
      setError("Please complete your name, phone, delivery address and city."); return;
    }
    if (!/^[+\d\s()-]{7,20}$/.test(details.phone.trim())) { setError("Please enter a valid phone number."); return; }
    setError("");
    openWhatsApp(buildCheckoutMessage(items, details));
  }
  return <div className="overlay" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}><section className="checkout-modal" role="dialog" aria-modal="true" aria-label="Cash on Delivery request">
    <div className="drawer-head"><div><p className="eyebrow">CASH ON DELIVERY</p><h2>Delivery details</h2></div><button className="icon-btn" onClick={onClose}><X/></button></div>
    <p className="muted checkout-intro">Send your order request to the shop through WhatsApp. Your request is not confirmed until the shop replies.</p>
    <form onSubmit={submit} className="checkout-form">
      <label>Full name *<input value={details.fullName} onChange={e => update("fullName",e.target.value)} required placeholder="Your full name"/></label>
      <div className="form-grid"><label>Phone number *<input value={details.phone} onChange={e => update("phone",e.target.value)} required placeholder="03XX XXXXXXX"/></label><label>WhatsApp (optional)<input value={details.whatsapp} onChange={e => update("whatsapp",e.target.value)} placeholder="If different"/></label></div>
      <label>Complete delivery address *<textarea value={details.address} onChange={e => update("address",e.target.value)} required rows={2} placeholder="House, street, area"/></label>
      <label>City *<input value={details.city} onChange={e => update("city",e.target.value)} required/></label>
      <label>Additional notes (optional)<textarea value={details.notes} onChange={e => update("notes",e.target.value)} rows={2} placeholder="Landmark or delivery instructions"/></label>
      {error && <p className="form-error">{error}</p>}
      <div className="checkout-total"><span>Order total</span><strong>{formatPKR(total)}</strong></div>
      <button className="btn btn-whatsapp full" type="submit"><MessageCircle size={17}/> Send COD request on WhatsApp</button>
    </form>
  </section></div>;
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [maxPrice, setMaxPrice] = useState(6000);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartReady, setCartReady] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("new-milli-cart");
      if (stored) {
        const parsed = JSON.parse(stored) as CartItem[];
        if (Array.isArray(parsed)) setCart(parsed);
      }
    } catch {
      window.localStorage.removeItem("new-milli-cart");
    } finally {
      setCartReady(true);
    }
  }, []);

  useEffect(() => {
    if (cartReady) window.localStorage.setItem("new-milli-cart", JSON.stringify(cart));
  }, [cart, cartReady]);

  const filtered = useMemo(() => {
    let list = products.filter(p => (activeCategory === "All" || p.category === activeCategory || p.audience === activeCategory)
      && p.price <= maxPrice
      && `${p.name} ${p.category} ${p.audience} ${p.description}`.toLowerCase().includes(query.toLowerCase()));
    if (sort === "low") list = [...list].sort((a,b) => a.price-b.price);
    if (sort === "high") list = [...list].sort((a,b) => b.price-a.price);
    if (sort === "new") list = [...list].sort((a,b) => Number(b.isNew)-Number(a.isNew));
    if (sort === "featured") list = [...list].sort((a,b) => Number(b.featured)-Number(a.featured));
    return list;
  }, [activeCategory, query, sort, maxPrice]);

  const cartCount = cart.reduce((n, i) => n + i.quantity, 0);
  function addToCart(product: Product, size: string, color: string, quantity: number) {
    setCart(prev => {
      const found = prev.find(i => i.product.id === product.id && i.size === size && i.color === color);
      return found ? prev.map(i => i === found ? {...i, quantity: i.quantity + quantity} : i) : [...prev, {product,size,color,quantity}];
    });
    setToast("Added to your bag");
    window.setTimeout(() => setToast(""), 2200);
  }
  function updateCart(id: string, size: string, color: string, qty: number) {
    setCart(prev => qty <= 0 ? prev.filter(i => !(i.product.id===id && i.size===size && i.color===color)) : prev.map(i => i.product.id===id && i.size===size && i.color===color ? {...i,quantity:qty} : i));
  }
  function orderSingle(product: Product, size: string, color: string, quantity: number) {
    openWhatsApp(buildCartMessage([{product,size,color,quantity}]));
  }

  return <main>
    <div className="announcement"><span>EXPLORE YOUR STYLE</span><i/> QUALITY FOOTWEAR <i/> NEW MILLI FOOT WEAR <a href="https://wa.me/923137346568" target="_blank" rel="noreferrer">Chat with us <ArrowUpRight size={13}/></a></div>
    <header className="site-header">
      <a className="brand" href="#home"><span className="brand-mark"><Footprints size={23}/></span><span>NEW MILLI <b>FOOT WEAR</b><small>MULTAN · PAKISTAN</small></span></a>
      <nav className={`main-nav ${mobileMenu ? "nav-open" : ""}`}>
        <a href="#home" onClick={() => setMobileMenu(false)}>Home</a><a href="#collection" onClick={() => {setActiveCategory("Men");setMobileMenu(false)}}>Men</a><a href="#collection" onClick={() => {setActiveCategory("Women");setMobileMenu(false)}}>Women</a><a href="#collection" onClick={() => {setActiveCategory("Kids");setMobileMenu(false)}}>Kids</a><a href="#collection" onClick={() => {setSort("new");setMobileMenu(false)}}>New arrivals</a><a href="#reviews" onClick={() => setMobileMenu(false)}>Reviews</a><a href="#visit" onClick={() => setMobileMenu(false)}>Visit store</a>
      </nav>
      <div className="header-actions"><a className="header-whatsapp" href="https://wa.me/923137346568" target="_blank" rel="noreferrer"><MessageCircle size={15}/> WhatsApp</a><button className="bag-button" onClick={() => setCartOpen(true)} aria-label={`Open shopping bag, ${cartCount} items`}><ShoppingBag size={20}/><span>Bag</span><em>{cartCount}</em></button><button className="mobile-menu-btn" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle navigation">{mobileMenu ? <X/> : <Menu/>}</button></div>
    </header>

    <section className="hero" id="home">
      <div className="hero-copy"><p className="eyebrow light-eyebrow"><span/> THE EVERYDAY FOOTWEAR EDIT</p><h1>Find your<br/><em>own</em> footing.</h1><p className="hero-desc">Step into styles that move with you. Explore footwear for every day, every plan and every version of you.</p><div className="hero-actions"><a className="btn btn-cream" href="#collection">Shop collection <ArrowRight size={17}/></a><a className="hero-link" href="#new-arrivals">Explore new arrivals <ArrowUpRight size={16}/></a></div><div className="hero-footnote"><span>01 / 03</span><div/><span>STYLE STARTS HERE</span></div></div>
      <div className="hero-visual"><div className="hero-photo"><Image src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=90" alt="Red statement sneaker" fill priority sizes="(max-width: 800px) 100vw, 55vw"/></div><div className="hero-stamp">WALK<br/>YOUR<br/><i>WAY.</i></div><div className="hero-caption"><span>NEW SEASON / NEW STEPS</span><ArrowUpRight size={17}/></div></div>
    </section>

    <section className="benefit-strip"><div><Footprints/><span>Styles for every step</span></div><div><ShoppingBag/><span>Easy shopping experience</span></div><div><MessageCircle/><span>Order directly on WhatsApp</span></div><div><Store/><span>Visit us in Multan</span></div></section>

    <section className="category-section section-wrap"><div className="section-heading"><div><p className="eyebrow">FIND YOUR FIT</p><h2>Explore by <em>category.</em></h2></div><p className="section-note">A starting point for wherever<br/>the day takes you.</p></div><div className="category-grid">
      {[
        {name:"Men's edit",cat:"Men" as Category,sub:"Everyday to occasion",img:"photo-1600185365483-26d7a4cc7519"},
        {name:"Women's edit",cat:"Women" as Category,sub:"A style of your own",img:"photo-1543163521-1bf539c55dd2"},
        {name:"Little steps",cat:"Kids" as Category,sub:"For their next adventure",img:"photo-1608231387042-66d1773070a5"}
      ].map((c,i)=><button className={`category-card category-${i}`} key={c.name} onClick={() => {setActiveCategory(c.cat);document.getElementById("collection")?.scrollIntoView({behavior:"smooth"})}}><div className="category-img"><Image src={`https://images.unsplash.com/${c.img}?auto=format&fit=crop&w=900&q=85`} alt={c.name} fill sizes="(max-width: 700px) 100vw, 33vw"/></div><div className="category-overlay"><span>{c.sub}</span><strong>{c.name}</strong><i><ArrowUpRight size={18}/></i></div></button>)}
    </div></section>

    <section className="collection-section" id="collection"><div className="section-wrap"><div className="section-heading collection-heading"><div><p className="eyebrow">THE COLLECTION</p><h2>Good shoes.<br/><em>Good days.</em></h2></div><p className="section-note">Explore the demo collection and find<br/>a pair that fits your everyday.</p></div>
      <div className="catalog-toolbar"><div className="category-tabs">{categories.map(c=><button key={c.value} className={activeCategory===c.value?"active":""} onClick={()=>setActiveCategory(c.value)}>{c.label}</button>)}</div><div className="catalog-tools"><label className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search styles"/></label><button className={`filter-toggle ${showFilters?"active":""}`} onClick={()=>setShowFilters(!showFilters)}><SlidersHorizontal size={16}/> Filter</button><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="new">New arrivals</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div></div>
      {showFilters && <div className="filter-panel"><div><strong>Price range</strong><span>Up to {formatPKR(maxPrice)}</span></div><input type="range" min="1000" max="6000" step="250" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))}/><button onClick={()=>{setMaxPrice(6000);setActiveCategory("All");setQuery("")}}>Clear filters</button></div>}
      <div className="results-line"><span>{filtered.length} styles to explore</span><span>DEMO CATALOG · STOCK SUBJECT TO CONFIRMATION</span></div>
      {filtered.length ? <div className="product-grid">{filtered.map(p=><ProductCard key={p.id} product={p} onOpen={setModalProduct} onAdd={p=>setModalProduct(p)}/>)}</div> : <div className="no-results"><Search size={28}/><h3>No styles found</h3><p>Try another search or clear your filters.</p><button className="btn btn-dark" onClick={()=>{setQuery("");setActiveCategory("All");setMaxPrice(6000)}}>Reset collection</button></div>}
    </div></section>

    <section className="new-arrivals section-wrap" id="new-arrivals"><div className="new-arrival-image"><Image src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1200&q=85" alt="Neutral footwear close-up" fill sizes="(max-width: 700px) 100vw, 50vw"/></div><div className="new-arrival-copy"><p className="eyebrow">FRESH FINDS</p><h2>A fresh pair.<br/><em>A fresh perspective.</em></h2><p>New looks are waiting in the collection. Browse the latest demonstration styles and ask us about current sizes and colors.</p><a href="#collection" className="btn btn-dark">Explore new arrivals <ArrowRight size={17}/></a><span className="arrival-number">Nº 02 — NEW SEASON</span></div></section>

    <section className="why-section"><div className="section-wrap"><div className="section-heading"><div><p className="eyebrow light-eyebrow">THE MILLI EXPERIENCE</p><h2>Made for the<br/><em>way you move.</em></h2></div><p className="section-note light-note">A straightforward way to discover<br/>footwear and connect with our store.</p></div><div className="why-grid"><div><span>01</span><ShoppingBag/><h3>Footwear variety</h3><p>Browse a range of suggested styles across men's, women's and kids' categories.</p></div><div><span>02</span><MessageCircle/><h3>Easy WhatsApp ordering</h3><p>Share your selection and confirm product details directly with the shop.</p></div><div><span>03</span><Store/><h3>In-store experience</h3><p>Prefer to visit? Find New Milli Foot Wear on Rosy Street, Multan.</p></div></div></div></section>

    <section className="reviews-section section-wrap" id="reviews"><div className="review-mark"><Star size={27} fill="currentColor"/></div><div><p className="eyebrow">A LOCAL STORE IN MULTAN</p><h2>Good to know.<br/><em>Good to go.</em></h2><p className="muted">The supplied Google listing shows the following rating information.</p></div><div className="rating-card"><div className="rating-number">4.0<span>/5</span></div><div className="stars">{[1,2,3,4,5].map(n=><Star key={n} size={17} fill={n<=4?"currentColor":"none"}/>)}</div><p>Google rating</p><strong>7 customer reviews</strong><span className="tiny muted">Rating and review count supplied by the business.</span></div></section>

    <section className="visit-section" id="visit"><div className="visit-copy"><p className="eyebrow light-eyebrow">COME SAY HELLO</p><h2>See you<br/><em>around.</em></h2><p>Drop by New Milli Foot Wear in Multan, or get in touch before your visit to ask about a style.</p><div className="visit-details"><div><MapPin/><span>6FGF+CXG, Rosy Street,<br/>C Block, Multan, Pakistan</span></div><div><Phone/><a href="tel:03137346568">0313 7346568</a></div><div><MessageCircle/><a href="https://wa.me/923137346568" target="_blank" rel="noreferrer">+92 313 7346568</a></div></div><div className="visit-actions"><a className="btn btn-cream" href="https://www.google.com/maps/search/?api=1&query=6FGF%2BCXG%2C%20Rosy%20Street%2C%20C%20Block%2C%20Multan%2C%20Pakistan" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={17}/></a><a className="visit-whatsapp" href="https://wa.me/923137346568" target="_blank" rel="noreferrer">Message on WhatsApp <ArrowUpRight size={16}/></a></div></div><div className="map-panel"><div className="map-art"><div className="map-road road-one"/><div className="map-road road-two"/><div className="map-road road-three"/><div className="map-block block-one"/><div className="map-block block-two"/><div className="map-block block-three"/><div className="map-pin"><MapPin size={24} fill="currentColor"/></div><div className="map-label">NEW MILLI<br/>FOOT WEAR</div></div><a className="map-link" href="https://www.google.com/maps/search/?api=1&query=6FGF%2BCXG%2C%20Rosy%20Street%2C%20C%20Block%2C%20Multan%2C%20Pakistan" target="_blank" rel="noreferrer">Open location in Google Maps <ArrowUpRight size={15}/></a></div></section>

    <footer className="footer"><div className="footer-main"><div className="footer-brand"><a className="brand brand-light" href="#home"><span className="brand-mark"><Footprints size={23}/></span><span>NEW MILLI <b>FOOT WEAR</b><small>MULTAN · PAKISTAN</small></span></a><p>Explore your style. Find your everyday pair at New Milli Foot Wear.</p></div><div><h4>EXPLORE</h4><a href="#collection">All footwear</a><a href="#collection" onClick={()=>setActiveCategory("Men")}>Men</a><a href="#collection" onClick={()=>setActiveCategory("Women")}>Women</a><a href="#collection" onClick={()=>setActiveCategory("Kids")}>Kids</a></div><div><h4>INFORMATION</h4><a href="#reviews">Customer reviews</a><a href="#visit">Visit store</a><a href="tel:03137346568">Call the store</a><a href="https://wa.me/923137346568" target="_blank" rel="noreferrer">WhatsApp</a></div><div className="footer-contact"><h4>FIND US</h4><p>6FGF+CXG, Rosy Street,<br/>C Block, Multan, Pakistan</p><a href="tel:03137346568">0313 7346568</a><a href="https://www.google.com/maps/search/?api=1&query=6FGF%2BCXG%2C%20Rosy%20Street%2C%20C%20Block%2C%20Multan%2C%20Pakistan" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={13}/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} New Milli Foot Wear. All rights reserved.</span><span>DEMO CATALOG · PRICES & AVAILABILITY SUBJECT TO CONFIRMATION</span><a href="#home">BACK TO TOP ↑</a></div></footer>

    <a className="floating-whatsapp" href="https://wa.me/923137346568" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={23}/></a>
    {toast && <div className="toast"><Check size={16}/>{toast}</div>}
    {modalProduct && <ProductModal product={modalProduct} onClose={()=>setModalProduct(null)} onAdd={addToCart} onOrder={orderSingle}/>}
    {cartOpen && <CartDrawer items={cart} onClose={()=>setCartOpen(false)} onUpdate={updateCart} onRemove={(id,size,color)=>setCart(prev=>prev.filter(i=>!(i.product.id===id&&i.size===size&&i.color===color)))} onCheckout={()=>{setCartOpen(false);setCheckoutOpen(true)}}/>}
    {checkoutOpen && <CheckoutModal items={cart} onClose={()=>setCheckoutOpen(false)}/>}
  </main>;
}
