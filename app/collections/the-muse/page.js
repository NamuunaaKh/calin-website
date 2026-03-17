"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// ── Collection products ───────────────────────────────────────
// Add/remove items here to curate the collection
const COLLECTION = [
  // Calin Daily
  { id: "d-11",  name: "Le Suit Blazer",        line: "Calin Daily",    category: "Blazers",        price: 285000, colors: [{ hex: "#1a1410", name: "Black" }, { hex: "#c8b89a", name: "Camel" }],  href: "/shop/calin-daily/le-suit-blazer",         images: ["/products/le-suit-black-1.jpg", "/products/le-suit-black-2.jpg"] },
  { id: "d-15",  name: "Le Suit Pants",          line: "Calin Daily",    category: "Pants",          price: 198000, colors: [{ hex: "#1a1410", name: "Black" }],                                      href: "/shop/calin-daily/le-suit-pants",           images: [] },
  { id: "d-105", name: "Power Suit 2.0 Blazer",  line: "Calin Daily",    category: "Blazers",        price: 310000, colors: [{ hex: "#1a1410", name: "Black" }],                                      href: "/shop/calin-daily/power-suit-20-blazer",    images: [] },
  { id: "d-72",  name: "Eva Vest",               line: "Calin Daily",    category: "Vests",          price: 145000, colors: [{ hex: "#ffffff", name: "White" }],                                      href: "/shop/calin-daily/eva-vest",               images: ["/products/eva-vest-1.jpg", "/products/eva-vest-2.jpg"] },
  { id: "d-217", name: "Charlotte Dress",        line: "Calin Daily",    category: "Dresses",        price: 245000, colors: [{ hex: "#1a1410", name: "Brown" }],                                      href: "/shop/calin-daily/charlotte-dress",         images: ["/products/charlotte-dress-1.jpg"] },
  // Calin Cashmere
  { id: "c-102", name: "Ribbed Turtleneck",      line: "Calin Cashmere", category: "Sweaters",       price: 310000, colors: [{ hex: "#8c7260", name: "Mocha" }, { hex: "#1a1410", name: "Black" }],  href: "/shop/calin-cashmere/ribbed-turtleneck",    images: [] },
  { id: "c-201", name: "Long Cashmere Cardigan", line: "Calin Cashmere", category: "Cardigans",      price: 365000, colors: [{ hex: "#1a1410", name: "Black" }, { hex: "#f5f0e8", name: "Ivory" }],  href: "/shop/calin-cashmere/long-cashmere-cardigan", images: [] },
  { id: "c-301", name: "Classic Cashmere Coat",  line: "Calin Cashmere", category: "Coats",          price: 895000, colors: [{ hex: "#1a1410", name: "Black" }, { hex: "#c8b89a", name: "Camel" }],  href: "/shop/calin-cashmere/classic-cashmere-coat", images: [] },
  { id: "c-501", name: "Cashmere Knit Dress",    line: "Calin Cashmere", category: "Dresses",        price: 445000, colors: [{ hex: "#1a1410", name: "Black" }, { hex: "#c8b89a", name: "Camel" }],  href: "/shop/calin-cashmere/cashmere-knit-dress",  images: [] },
  // Calin Formal
  { id: "f-2",   name: "Champagne Draped Gown",  line: "Calin Formal",   category: "Evening Gowns",  price: 1380000, colors: [{ hex: "#d4af7a", name: "Champagne" }, { hex: "#f5f0e8", name: "Ivory" }], href: "/shop/calin-formal/champagne-draped-gown", images: [] },
  { id: "f-6",   name: "Noir Asymmetric Dress",  line: "Calin Formal",   category: "Cocktail",       price: 685000,  colors: [{ hex: "#0d0d0d", name: "Noir" }],                                       href: "/shop/calin-formal/noir-asymmetric-dress", images: [] },
  { id: "f-16",  name: "Champagne Bias Midi",    line: "Calin Formal",   category: "Midi",           price: 825000,  colors: [{ hex: "#d4af7a", name: "Champagne" }, { hex: "#f5f0e8", name: "Ivory" }], href: "/shop/calin-formal/champagne-bias-midi",   images: [] },
  // Accessories
  { id: "a-1",   name: "Cashmere Scarf",         line: "Accessories",    category: "Accessories",    price: 95000,  colors: [{ hex: "#1a1410", name: "Black" }, { hex: "#c8b89a", name: "Camel" }, { hex: "#f5f0e8", name: "Ivory" }], href: "/shop/accessories/cashmere-scarf",  images: ["/products/accessories/scarf-black.jpg"] },
  { id: "a-2",   name: "Cashmere Beanie",        line: "Accessories",    category: "Accessories",    price: 65000,  colors: [{ hex: "#1a1410", name: "Black" }, { hex: "#c8b89a", name: "Camel" }], href: "/shop/accessories/cashmere-beanie", images: ["/products/accessories/beanie-black.jpg"] },
  { id: "a-3",   name: "Cashmere Gloves",        line: "Accessories",    category: "Accessories",    price: 75000,  colors: [{ hex: "#1a1410", name: "Black" }, { hex: "#8c7260", name: "Mocha" }],  href: "/shop/accessories/cashmere-gloves", images: [] },
];

// Lookbook moments — replace src with actual campaign images
const LOOKBOOK = [
  { src: null, label: "Look 01", caption: "The power of restraint." },
  { src: null, label: "Look 02", caption: "Effortless, by design." },
  { src: null, label: "Look 03", caption: "She defines the room." },
];

const LINE_BADGE = {
  "Calin Daily":    { bg: "#f5f0e8", text: "#1a1410" },
  "Calin Cashmere": { bg: "#1a1410", text: "#f5f0e8" },
  "Calin Formal":   { bg: "#58342e", text: "#f5f0e8" },
  "Accessories":    { bg: "#c8b89a", text: "#1a1410" },
};

const GRADIENTS = [
  ["#e8ddd0","#c8b89a"], ["#d4ccbf","#b8ac9a"], ["#2a2018","#1a1410"],
  ["#ddd5c8","#c0b49a"], ["#e4dcd2","#ccbcac"], ["#1a1a2e","#0d0d1a"],
  ["#d4af7a","#c8b89a"], ["#c8c0b4","#b0a898"],
];

const FILTERS = [
  { value: "All",            label: "Бүгд"           },
  { value: "Calin Daily",    label: "Calin Daily"    },
  { value: "Calin Cashmere", label: "Calin Cashmere" },
  { value: "Calin Formal",   label: "Calin Formal"   },
  { value: "Accessories",    label: "Accessories"    },
];

function formatPrice(p) { return "₮" + p.toLocaleString(); }
function idNum(id) { return parseInt(id.replace(/\D/g,"")) || 1; }

function ProductCard({ product }) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [hovered, setHovered] = useState(false);
  const colors = product.colors || [];
  const currentColor = colors[selectedColor] || {};
  const hasImage = (product.images || []).length > 0;
  const bg = GRADIENTS[idNum(product.id) % GRADIENTS.length];
  const badge = LINE_BADGE[product.line] || LINE_BADGE["Calin Daily"];

  return (
    <Link href={product.href} className="block group" style={{ textDecoration:"none" }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="relative overflow-hidden mb-4" style={{ aspectRatio:"3/4" }}>
        {hasImage ? (
          <Image src={hovered && product.images[1] ? product.images[1] : product.images[0]}
            alt={product.name} fill className="object-cover transition-transform duration-700"
            style={{ transform: hovered ? "scale(1.04)" : "scale(1)" }} />
        ) : (
          <div className="absolute inset-0 flex items-end justify-center pb-6 transition-transform duration-700"
            style={{ background:`linear-gradient(160deg,${bg[0]},${bg[1]})`, transform: hovered ? "scale(1.04)" : "scale(1)" }}>
            <span style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontSize:"0.7rem", color:"rgba(26,20,16,0.22)", letterSpacing:"0.2em", textTransform:"uppercase" }}>
              {product.category}
            </span>
          </div>
        )}

        {/* Line badge */}
        <div className="absolute top-3 right-3">
          <span style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.5rem", letterSpacing:"0.15em", textTransform:"uppercase", background:badge.bg, color:badge.text, padding:"3px 8px" }}>
            {product.line}
          </span>
        </div>

        {/* Hover CTA */}
        <div className="absolute bottom-0 left-0 right-0 py-3.5 text-center transition-all duration-300"
          style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.6rem", letterSpacing:"0.2em", textTransform:"uppercase", background:"rgba(26,20,16,0.88)", backdropFilter:"blur(6px)", color:"#f5ede8", opacity: hovered?1:0, transform: hovered?"translateY(0)":"translateY(8px)" }}>
          Үзэх
        </div>
      </div>

      {/* Meta */}
      <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.58rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#8c7b6b", marginBottom:"0.3rem" }}>
        {product.category}
      </p>
      <div className="flex items-center gap-1.5 mb-2">
        {colors.map((c, i) => (
          <button key={i} title={c.name} onClick={e => { e.preventDefault(); setSelectedColor(i); }}
            style={{ width:"11px", height:"11px", borderRadius:"50%", background:c.hex, border: selectedColor===i?"1.5px solid #1a1410":"1.5px solid rgba(26,20,16,0.15)", outline: selectedColor===i?"1px solid rgba(200,184,154,0.6)":"none", outlineOffset:"2px", transition:"all 0.2s", cursor:"pointer" }} />
        ))}
      </div>
      <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:400, fontSize:"1rem", color:"#1a1410", marginBottom:"3px" }}>
        {product.name}
      </h3>
      <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.78rem", color:"#1a1410" }}>
        {formatPrice(product.price)}
      </p>
    </Link>
  );
}

// Full-bleed lookbook panel between sections
function LookbookPanel({ look, reverse }) {
  return (
    <div className={`flex flex-col ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"} my-4`} style={{ minHeight:"60vh" }}>
      {/* Image side */}
      <div className="relative flex-1 overflow-hidden" style={{ minHeight:"50vw", maxHeight:"80vh" }}>
        {look.src ? (
          <Image src={look.src} alt={look.label} fill className="object-cover" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center"
            style={{ background: reverse ? "linear-gradient(160deg,#2a2018,#1a1410)" : "linear-gradient(160deg,#d4c4b0,#b8a48a)" }}>
            <span style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontStyle:"italic", fontSize:"clamp(3rem,6vw,5rem)", color: reverse?"rgba(200,184,154,0.2)":"rgba(26,20,16,0.15)", letterSpacing:"0.1em" }}>
              {look.label}
            </span>
            <span style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.55rem", letterSpacing:"0.3em", textTransform:"uppercase", color: reverse?"rgba(200,184,154,0.3)":"rgba(26,20,16,0.2)", marginTop:"1rem" }}>
              Campaign image
            </span>
          </div>
        )}
      </div>

      {/* Text side */}
      <div className="flex items-center justify-center px-10 py-14 lg:py-0" style={{ width:"100%", maxWidth:"380px", background:"#faf8f5" }}>
        <div>
          <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.58rem", letterSpacing:"0.3em", textTransform:"uppercase", color:"#8c7b6b", marginBottom:"1.25rem" }}>
            {look.label}
          </p>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontStyle:"italic", fontSize:"clamp(1.6rem,3vw,2.5rem)", color:"#1a1410", lineHeight:1.2, marginBottom:"2rem" }}>
            {look.caption}
          </p>
          <div className="h-px w-10" style={{ background:"#c8b89a" }} />
        </div>
      </div>
    </div>
  );
}

export default function TheMusePage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? COLLECTION
    : COLLECTION.filter(p => p.line === activeFilter);

  // Split products into two groups — before and after the mid lookbook panel
  const half = Math.ceil(filtered.length / 2);
  const firstHalf  = filtered.slice(0, half);
  const secondHalf = filtered.slice(half);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400;1,500&family=Jost:wght@200;300;400&display=swap');
        .filter-btn { font-family:'Jost',sans-serif; font-weight:300; font-size:0.65rem; letter-spacing:0.18em; text-transform:uppercase; padding:6px 18px; border:1px solid transparent; background:transparent; cursor:pointer; transition:all 0.2s; color:#6b5c4e; }
        .filter-btn:hover { color:#1a1410; }
        .filter-btn.active { border-color:#1a1410; color:#1a1410; }
        .grid-enter > * { animation:fadeUp 0.45s ease both; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
        .grain::before { content:''; position:absolute; inset:0; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E"); pointer-events:none; z-index:1; }
      `}</style>

      <div className="bg-[#faf8f5] min-h-screen">

        {/* ── Editorial Hero ── */}
        <div className="relative grain overflow-hidden" style={{ height:"75vh" }}>
          {/* Background placeholder — replace with <Image src="/images/muse-hero.jpg" fill className="object-cover" /> */}
          <div className="absolute inset-0" style={{ background:"linear-gradient(155deg,#d4c4a8 0%,#b8a48a 50%,#8c7260 100%)" }}>
            <div className="absolute" style={{ width:"50vw", height:"50vw", borderRadius:"50%", top:"-15vw", right:"-10vw", background:"rgba(255,248,240,0.1)" }} />
            <div className="absolute" style={{ width:"25vw", height:"25vw", borderRadius:"50%", bottom:"5vh", left:"-5vw",  background:"rgba(255,248,240,0.07)" }} />
          </div>
          <div className="absolute inset-0" style={{ background:"linear-gradient(to bottom,rgba(26,20,16,0.05) 0%,rgba(26,20,16,0.5) 100%)", zIndex:2 }} />

          {/* Hero text */}
          <div className="absolute inset-0 flex flex-col justify-end pb-14 lg:pb-20 px-8 lg:px-16" style={{ zIndex:3 }}>
            <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.6rem", letterSpacing:"0.32em", textTransform:"uppercase", color:"rgba(245,240,232,0.6)", marginBottom:"0.9rem" }}>
              Calin Ulaanbaatar · AW 2025
            </p>
            <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontStyle:"italic", fontSize:"clamp(3.5rem,8vw,7rem)", color:"#f5f0e8", lineHeight:0.95, marginBottom:"1.5rem" }}>
              The Muse<br />Collection
            </h1>
            <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.85rem", color:"rgba(245,240,232,0.65)", lineHeight:1.9, maxWidth:"360px", marginBottom:"2rem" }}>
              Effortless femininity meets Mongolian craftsmanship.<br />
              Made-to-order, crafted for the modern muse.
            </p>
            <div style={{ display:"flex", alignItems:"center", gap:"2rem" }}>
              <a href="#collection" style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.65rem", letterSpacing:"0.22em", textTransform:"uppercase", color:"#f5f0e8", textDecoration:"none", borderBottom:"1px solid rgba(245,240,232,0.5)", paddingBottom:"2px" }}>
                Shop the Collection
              </a>
              <Link href="/purchase-guide" style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.65rem", letterSpacing:"0.22em", textTransform:"uppercase", color:"rgba(245,240,232,0.55)", textDecoration:"none" }}>
                Захиалах заавар →
              </Link>
            </div>
          </div>

          {/* Collection stats bottom right */}
          <div className="absolute bottom-14 right-8 lg:right-16 text-right hidden lg:block" style={{ zIndex:3 }}>
            <p style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontStyle:"italic", fontSize:"2.5rem", color:"rgba(245,240,232,0.2)", lineHeight:1 }}>
              {COLLECTION.length}
            </p>
            <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.5rem", letterSpacing:"0.25em", textTransform:"uppercase", color:"rgba(245,240,232,0.35)" }}>
              pieces
            </p>
          </div>
        </div>

        {/* ── First lookbook panel ── */}
        <LookbookPanel look={LOOKBOOK[0]} reverse={false} />

        {/* ── Product grid — first half ── */}
        <div id="collection" className="max-w-screen-xl mx-auto px-6 lg:px-12 pt-16 pb-8">
          {/* Section header + filters */}
          <div className="flex items-end justify-between mb-8">
            <div>
              <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.62rem", letterSpacing:"0.3em", textTransform:"uppercase", color:"#8c7b6b", marginBottom:"0.5rem" }}>
                The Edit
              </p>
              <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontSize:"clamp(1.8rem,3vw,2.5rem)", color:"#1a1410" }}>
                Shop the Collection
              </h2>
            </div>
            <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.7rem", color:"#8c7b6b" }}>
              {filtered.length} pieces
            </p>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-1 flex-wrap mb-6">
            {FILTERS.map(f => (
              <button key={f.value} className={`filter-btn ${activeFilter===f.value?"active":""}`}
                onClick={() => setActiveFilter(f.value)}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="h-px bg-[#c8b89a]/30 mb-10" />

          <div key={activeFilter + "-a"} className="grid-enter grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {firstHalf.map((p, i) => (
              <div key={p.id} style={{ animationDelay:`${Math.min(i*0.06,0.4)}s` }}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>

        {/* ── Second lookbook panel ── */}
        {secondHalf.length > 0 && <LookbookPanel look={LOOKBOOK[1]} reverse={true} />}

        {/* ── Product grid — second half ── */}
        {secondHalf.length > 0 && (
          <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-12">
            <div key={activeFilter + "-b"} className="grid-enter grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
              {secondHalf.map((p, i) => (
                <div key={p.id} style={{ animationDelay:`${Math.min(i*0.06,0.4)}s` }}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Third lookbook panel ── */}
        <LookbookPanel look={LOOKBOOK[2]} reverse={false} />

        {/* ── Collection notes ── */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {[
              { n:"01", title:"100% Mongolian Cashmere", body:"Every cashmere piece is woven from the finest Mongolian goat fibre, sourced directly from herders on the steppe." },
              { n:"02", title:"Made-to-Order",           body:"The Muse Collection is crafted after you place your order. Allow 7–14 days for production and delivery." },
              { n:"03", title:"Crafted in Ulaanbaatar",  body:"Each piece is made by hand in our Ulaanbaatar atelier, where traditional craft meets contemporary design." },
            ].map(v => (
              <div key={v.n}>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontSize:"2.5rem", color:"rgba(200,184,154,0.35)", lineHeight:1, marginBottom:"1rem" }}>{v.n}</div>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontSize:"1.3rem", color:"#1a1410", marginBottom:"0.75rem" }}>{v.title}</h3>
                <div className="w-8 h-px mb-4" style={{ background:"#c8b89a" }} />
                <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.8rem", color:"#6b5c4e", lineHeight:1.9 }}>{v.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom CTA ── */}
        <div className="py-16 text-center" style={{ background:"#1a1410" }}>
          <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.6rem", letterSpacing:"0.3em", textTransform:"uppercase", color:"#8c7b6b", marginBottom:"1rem" }}>
            Захиалахаас өмнө
          </p>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontStyle:"italic", fontSize:"clamp(2rem,4vw,3rem)", color:"#f5f0e8", marginBottom:"2rem" }}>
            Захиалгын заавартай танилцана уу
          </h2>
          <Link href="/purchase-guide"
            style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.62rem", letterSpacing:"0.22em", textTransform:"uppercase", color:"#f5f0e8", textDecoration:"none", border:"1px solid rgba(245,240,232,0.35)", padding:"13px 32px" }}>
            Захиалах заавар
          </Link>
        </div>

      </div>
    </>
  );
}