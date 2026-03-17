"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";

// ── Data Imports ──────────────────────────────────────────────
import { PRODUCTS as DAILY_DATA } from "../shop/calin-daily/data";
import { PRODUCTS as CASHMERE_DATA } from "../shop/calin-cashmere/data";
import { PRODUCTS as FORMAL_DATA } from "../shop/calin-formal/data";

const SOURCE_COLORS = {
  "Calin Daily":   { bg: "#f5f0e8", text: "#1a1410" },
  "Calin Cashmere":{ bg: "#1a1410", text: "#f5f0e8" },
  "Calin Formal":  { bg: "#58342e", text: "#f5f0e8" },
};

const GRADIENTS = [
  ["#e8ddd0","#c8b89a"], ["#d4ccbf","#b8ac9a"], ["#2a2018","#1a1410"],
  ["#ddd5c8","#c0b49a"], ["#e4dcd2","#ccbcac"], ["#c8c0b4","#b0a898"],
  ["#1a1a2e","#0d0d1a"], ["#d4af7a","#c8b89a"],
];

const FILTERS = ["All", "Calin Daily", "Calin Cashmere", "Calin Formal"];

// ── Helper Functions ──────────────────────────────────────────
function toSlug(n) { 
  return n.toLowerCase().replace(/\s+/g,"-").replace(/[^a-z0-9-]/g,""); 
}

function formatPrice(p) { 
  return "₮" + p.toLocaleString(); 
}

// ── Components ────────────────────────────────────────────────
function ProductCard({ product }) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [hovered, setHovered] = useState(false);
  
  const colors = product.colors || [];
  const currentColor = colors[selectedColor] || {};
  
  // Logic to find images in the actual data structure
  const productImages = currentColor.images || product.images || [];
  const hasImage = productImages.length > 0;
  const imgSrc = productImages[hovered && productImages.length > 1 ? 1 : 0];
  
  // Use a simple hash of the string ID to pick a consistent gradient
  const idHash = String(product.id).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const bg = GRADIENTS[idHash % GRADIENTS.length];
  
  const sourceBadge = SOURCE_COLORS[product.source] || SOURCE_COLORS["Calin Daily"];

  return (
    <Link href={product.href} className="block group" style={{ textDecoration: "none" }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="relative overflow-hidden mb-4" style={{ aspectRatio: "3/4" }}>
        {hasImage && imgSrc ? (
          <Image src={imgSrc} alt={product.name} fill className="object-cover transition-transform duration-700"
            style={{ transform: hovered ? "scale(1.04)" : "scale(1)" }} />
        ) : (
          <div className="absolute inset-0 flex items-end justify-center pb-6 transition-transform duration-700"
            style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})`, transform: hovered ? "scale(1.04)" : "scale(1)" }}>
            <span style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontSize:"0.7rem", color:"rgba(26,20,16,0.22)", letterSpacing:"0.2em", textTransform:"uppercase" }}>
              {product.category}
            </span>
          </div>
        )}

        {/* In Stock badge */}
        <div className="absolute top-3 left-3">
          <span style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.5rem", letterSpacing:"0.2em", textTransform:"uppercase", background:"#4a6741", color:"#f5f0e8", padding:"3px 9px" }}>
            Бэлэн
          </span>
        </div>

        {/* Source badge */}
        <div className="absolute top-3 right-3">
          <span style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.5rem", letterSpacing:"0.15em", textTransform:"uppercase", background: sourceBadge.bg, color: sourceBadge.text, padding:"3px 8px" }}>
            {product.source}
          </span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 py-3.5 text-center transition-all duration-300"
          style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.6rem", letterSpacing:"0.2em", textTransform:"uppercase", background:"rgba(26,20,16,0.88)", backdropFilter:"blur(6px)", color:"#f5ede8", opacity: hovered ? 1 : 0, transform: hovered ? "translateY(0)" : "translateY(8px)" }}>
          Үзэх
        </div>
      </div>

      <div>
        <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.58rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#8c7b6b", marginBottom:"0.3rem" }}>
          {product.category}
        </p>
        <div className="flex items-center gap-1.5 mb-2">
          {colors.map((c, i) => (
            <button key={i} title={c.name}
              onClick={(e) => { e.preventDefault(); setSelectedColor(i); }}
              style={{ width:"11px", height:"11px", borderRadius:"50%", background:c.hex, border: selectedColor===i ? "1.5px solid #1a1410" : "1.5px solid rgba(26,20,16,0.15)", outline: selectedColor===i ? "1px solid rgba(200,184,154,0.6)" : "none", outlineOffset:"2px", transition:"all 0.2s", cursor:"pointer" }} />
          ))}
        </div>
        <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:400, fontSize:"1rem", color:"#1a1410", marginBottom:"3px" }}>
          {product.name}
        </h3>
        <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.78rem", color:"#1a1410" }}>
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}

// ── Page Component ────────────────────────────────────────────
export default function BelenPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  // Combine and process data to ensure unique IDs and valid HREFs
  const allInStock = useMemo(() => {
    const daily = (DAILY_DATA || [])
      .filter(p => p.inStock)
      .map(p => ({ 
        ...p, 
        id: `daily-${p.id}`, 
        source: "Calin Daily", 
        href: `/shop/calin-daily/${toSlug(p.name)}` 
      }));

    const cashmere = (CASHMERE_DATA || [])
      .filter(p => p.inStock)
      .map(p => ({ 
        ...p, 
        id: `cashmere-${p.id}`, 
        source: "Calin Cashmere", 
        href: `/shop/calin-cashmere/${toSlug(p.name)}` 
      }));

    const formal = (FORMAL_DATA || [])
      .filter(p => p.inStock)
      .map(p => ({ 
        ...p, 
        id: `formal-${p.id}`, 
        source: "Calin Formal", 
        href: `/shop/calin-formal/${toSlug(p.name)}` 
      }));

    return [...daily, ...cashmere, ...formal];
  }, []);

  const filtered = activeFilter === "All"
    ? allInStock
    : allInStock.filter(p => p.source === activeFilter);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400&display=swap');
        .filter-btn { font-family:'Jost',sans-serif; font-weight:300; font-size:0.65rem; letter-spacing:0.18em; text-transform:uppercase; padding:6px 18px; border:1px solid transparent; background:transparent; cursor:pointer; transition:all 0.2s; color:#6b5c4e; }
        .filter-btn:hover { color:#1a1410; }
        .filter-btn.active { border-color:#1a1410; color:#1a1410; }
        .grid-enter > * { animation:fadeUp 0.4s ease both; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      <div className="bg-[#faf8f5] min-h-screen">
        {/* Header */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 pt-12 pb-6">
          <div className="flex items-center gap-2 mb-8" style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.65rem", letterSpacing:"0.1em", color:"#8c7b6b" }}>
            <Link href="/" className="hover:text-[#1a1410] transition-colors" style={{ textDecoration:"none" }}>Нүүр</Link>
            <span>/</span>
            <span style={{ color:"#1a1410" }}>Бэлэн Загварууд</span>
          </div>

          <div className="flex items-end justify-between">
            <div>
              <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.62rem", letterSpacing:"0.3em", textTransform:"uppercase", color:"#8c7b6b", marginBottom:"0.5rem" }}>
                Шууд авах боломжтой
              </p>
              <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontSize:"clamp(2rem,4vw,3rem)", color:"#1a1410" }}>
                Бэлэн Загварууд
              </h1>
            </div>
            <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.7rem", color:"#8c7b6b" }}>
              {filtered.length} бүтээгдэхүүн
            </p>
          </div>
        </div>

        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="h-px bg-gradient-to-r from-transparent via-[#c8b89a] to-transparent" />
        </div>

        {/* Note */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 pt-6 pb-2">
          <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.72rem", color:"#8c7b6b", lineHeight:1.8 }}>
            Эдгээр бүтээгдэхүүнүүд одоо бэлэн байгаа бөгөөд захиалсны дараа шууд илгээх боломжтой.
          </p>
        </div>

        {/* Filters */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-4">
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
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <p style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontSize:"1.5rem", color:"#8c7b6b", fontStyle:"italic" }}>
                Одоогоор бэлэн загвар байхгүй байна
              </p>
            </div>
          ) : (
            <div key={activeFilter} className="grid-enter grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
              {filtered.map((product, i) => (
                <div key={product.id} style={{ animationDelay: `${Math.min(i * 0.05, 0.4)}s` }}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}