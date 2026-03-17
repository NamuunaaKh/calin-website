"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PRODUCTS as DAILY_PRODUCTS } from "@/app/shop/calin-daily/data";

// Calin Cashmere bestsellers (inline since cashmere data isn't in shared data.js yet)
const CASHMERE_PRODUCTS = [
  { id: 102, name: "Ribbed Turtleneck",      category: "Sweaters",  price: 310000, colors: [{ hex: "#8c7260", name: "Mocha" }, { hex: "#1a1410", name: "Black" }, { hex: "#d4c4a8", name: "Camel" }], badge: "Bestseller", source: "Calin Cashmere", href: "/shop/calin-cashmere/ribbed-turtleneck" },
  { id: 201, name: "Long Cashmere Cardigan", category: "Cardigans", price: 365000, colors: [{ hex: "#1a1410", name: "Black" }, { hex: "#f5f0e8", name: "Ivory" }, { hex: "#8c7260", name: "Mocha" }], badge: "Bestseller", source: "Calin Cashmere", href: "/shop/calin-cashmere/long-cashmere-cardigan" },
  { id: 301, name: "Classic Cashmere Coat",  category: "Coats",     price: 895000, colors: [{ hex: "#1a1410", name: "Black" }, { hex: "#c8b89a", name: "Camel" }, { hex: "#8c7260", name: "Mocha" }],  badge: "Bestseller", source: "Calin Cashmere", href: "/shop/calin-cashmere/classic-cashmere-coat" },
  { id: 402, name: "Cardigan & Trouser Set", category: "Sets",      price: 580000, colors: [{ hex: "#8c7260", name: "Mocha" }, { hex: "#1a1410", name: "Black" }],                                      badge: "Bestseller", source: "Calin Cashmere", href: "/shop/calin-cashmere/cardigan-trouser-set" },
  { id: 501, name: "Cashmere Knit Dress",    category: "Dresses",   price: 445000, colors: [{ hex: "#1a1410", name: "Black" }, { hex: "#c8b89a", name: "Camel" }],                                      badge: "Bestseller", source: "Calin Cashmere", href: "/shop/calin-cashmere/cashmere-knit-dress" },
  { id: 603, name: "A-Line Cashmere Skirt",  category: "Skirts",    price: 285000, colors: [{ hex: "#f5f0e8", name: "Ivory" }, { hex: "#5a6e7f", name: "Navy" }, { hex: "#c8b89a", name: "Camel" }],   badge: "Bestseller", source: "Calin Cashmere", href: "/shop/calin-cashmere/a-line-cashmere-skirt" },
];

const GRADIENTS = [
  ["#e8ddd0", "#c8b89a"],
  ["#d4ccbf", "#b8ac9a"],
  ["#2a2018", "#1a1410"],
  ["#ddd5c8", "#c0b49a"],
  ["#e4dcd2", "#ccbcac"],
  ["#c8c0b4", "#b0a898"],
];

function toSlug(name) {
  return name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}
function formatPrice(p) { return "₮" + p.toLocaleString(); }

const FILTERS = ["All", "Calin Daily", "Calin Cashmere"];

function ProductCard({ product }) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [hovered, setHovered] = useState(false);

  const colors = (product.colors || []).map(c =>
    typeof c === "string" ? { hex: c, name: "", images: [] } : c
  );
  const currentColor = colors[selectedColor] || {};
  const hasImage = currentColor.images?.length > 0;
  const bg = GRADIENTS[product.id % GRADIENTS.length];
  const href = product.href || `/shop/${product.source === "Calin Cashmere" ? "calin-cashmere" : "calin-daily"}/${toSlug(product.name)}`;

  return (
    <Link href={href} className="block group" style={{ textDecoration: "none" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}>
      <div className="relative overflow-hidden mb-4" style={{ aspectRatio: "3/4" }}>
        {hasImage ? (
          <Image
            src={hovered && currentColor.images[1] ? currentColor.images[1] : currentColor.images[0]}
            alt={product.name} fill
            className="object-cover transition-transform duration-700"
            style={{ transform: hovered ? "scale(1.04)" : "scale(1)" }}
          />
        ) : (
          <div className="absolute inset-0 flex items-end justify-center pb-6 transition-transform duration-700"
            style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})`, transform: hovered ? "scale(1.04)" : "scale(1)" }}>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "0.72rem", color: "rgba(26,20,16,0.25)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
              {product.category}
            </span>
          </div>
        )}

        {/* Bestseller badge */}
        <div className="absolute top-3 left-3">
          <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.52rem", letterSpacing: "0.2em", textTransform: "uppercase", background: "#1a1410", color: "#f5f0e8", padding: "3px 9px" }}>
            Bestseller
          </span>
        </div>

        {/* Source label */}
        <div className="absolute top-3 right-3">
          <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.5rem", letterSpacing: "0.15em", textTransform: "uppercase", background: "rgba(245,240,232,0.88)", color: "#1a1410", padding: "3px 8px" }}>
            {product.source}
          </span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 py-3.5 text-center transition-all duration-300"
          style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", background: "rgba(26,20,16,0.88)", backdropFilter: "blur(6px)", color: "#f5ede8", opacity: hovered ? 1 : 0, transform: hovered ? "translateY(0)" : "translateY(8px)" }}>
          Үзэх
        </div>
      </div>

      <div>
        <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.58rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#8c7b6b", marginBottom: "0.3rem" }}>
          {product.category}
        </p>
        <div className="flex items-center gap-1.5 mb-2">
          {colors.map((c, i) => (
            <button key={i} title={c.name}
              onClick={(e) => { e.preventDefault(); setSelectedColor(i); }}
              style={{ width: "11px", height: "11px", borderRadius: "50%", background: c.hex, border: selectedColor === i ? "1.5px solid #1a1410" : "1.5px solid rgba(26,20,16,0.15)", outline: selectedColor === i ? "1px solid rgba(200,184,154,0.6)" : "none", outlineOffset: "2px", transition: "all 0.2s", cursor: "pointer" }}
            />
          ))}
        </div>
        <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1rem", color: "#1a1410", marginBottom: "3px" }}>
          {product.name}
        </h3>
        <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.78rem", color: "#1a1410" }}>
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}

export default function BestsellersPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  // Combine and tag sources
  const dailyBestsellers = (DAILY_PRODUCTS || [])
    .filter(p => p.badge === "Bestseller")
    .map(p => ({ ...p, source: "Calin Daily" }));

  const allProducts = [...dailyBestsellers, ...CASHMERE_PRODUCTS];

  const filtered = activeFilter === "All"
    ? allProducts
    : allProducts.filter(p => p.source === activeFilter);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500&display=swap');
        .filter-btn { font-family:'Jost',sans-serif; font-weight:300; font-size:0.65rem; letter-spacing:0.18em; text-transform:uppercase; padding:6px 18px; border:1px solid transparent; background:transparent; cursor:pointer; transition:all 0.2s; color:#6b5c4e; }
        .filter-btn:hover { color:#1a1410; }
        .filter-btn.active { border-color:#1a1410; color:#1a1410; }
        .grid-enter > * { animation:fadeUp 0.4s ease both; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      <div className="bg-[#faf8f5] min-h-screen">

        {/* Header */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 pt-12 pb-6">
          <div className="flex items-center gap-2 mb-8" style={{ fontFamily: "'Jost',sans-serif", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.1em", color: "#8c7b6b" }}>
            <Link href="/" className="hover:text-[#1a1410] transition-colors" style={{ textDecoration: "none" }}>Нүүр</Link>
            <span>/</span>
            <span style={{ color: "#1a1410" }}>Bestsellers</span>
          </div>

          <div className="flex items-end justify-between">
            <div>
              <p style={{ fontFamily: "'Jost',sans-serif", fontWeight: 300, fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#8c7b6b", marginBottom: "0.5rem" }}>
                The Edit
              </p>
              <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 300, fontSize: "clamp(2rem,4vw,3rem)", color: "#1a1410" }}>
                Bestsellers
              </h1>
            </div>
            <p style={{ fontFamily: "'Jost',sans-serif", fontWeight: 300, fontSize: "0.7rem", color: "#8c7b6b" }}>
              {filtered.length} pieces
            </p>
          </div>
        </div>

        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="h-px bg-gradient-to-r from-transparent via-[#c8b89a] to-transparent" />
        </div>

        {/* Filters */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-5">
          <div className="flex items-center gap-1 flex-wrap">
            {FILTERS.map(f => (
              <button key={f} className={`filter-btn ${activeFilter === f ? "active" : ""}`}
                onClick={() => setActiveFilter(f)}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="h-px bg-[#c8b89a]/30" />
        </div>

        {/* Grid */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-10 pb-24">
          <div key={activeFilter} className="grid-enter grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {filtered.map((product, i) => (
              <div key={product.id} style={{ animationDelay: `${Math.min(i * 0.05, 0.4)}s` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}