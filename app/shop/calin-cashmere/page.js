"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "./data";

const CATEGORIES = ["All", "Sweaters", "Cardigans", "Tops", "Coats", "Sets", "Dresses", "Skirts", "Yak Cashmere"];

const CATEGORY_TO_SLUG = {
  "All":       "/shop/calin-cashmere",
  "Sweaters":  "/shop/calin-cashmere/sweaters",
  "Cardigans": "/shop/calin-cashmere/cardigans",
  "Coats":     "/shop/calin-cashmere/coats",
  "Sets":      "/shop/calin-cashmere/sets",
  "Dresses":   "/shop/calin-cashmere/dresses",
  "Skirts":    "/shop/calin-cashmere/skirts",
  "Tops":           "/shop/calin-cashmere/tops",
  "Yak Cashmere":  "/shop/calin-cashmere/yak-cashmere",
};

const SORT_OPTIONS = [
  { label: "Newest", value: "newest" },
  { label: "Bestsellers", value: "bestsellers" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
];


function formatPrice(p) {
  return "₮" + p.toLocaleString();
}

function normalizeColors(colors) {
  return colors.map(c =>
    typeof c === "string" ? { hex: c, name: "", images: [] } : c
  );
}

function ProductCard({ product }) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [hovered, setHovered] = useState(false);

  const bgColors = [
    ["#e8ddd0", "#c8b89a"],
    ["#d4c4a8", "#b8a48a"],
    ["#e0d8cc", "#c0b09a"],
    ["#ddd5c8", "#baa898"],
    ["#e4dcd2", "#ccbcac"],
  ];
  const bg = bgColors[product.id % bgColors.length];
  const colors = normalizeColors(product.colors);
  const currentColor = colors[selectedColor];
  const hasImages = currentColor.images && currentColor.images.length >= 2;

  return (
    <div
      className="group cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden mb-3" style={{ aspectRatio: "3/4" }}>
        {hasImages ? (
          <Image
            src={hovered ? currentColor.images[1] : currentColor.images[0]}
            alt={`${product.name} in ${currentColor.name}`}
            fill
            className="object-cover transition-transform duration-700"
            style={{ transform: hovered ? "scale(1.04)" : "scale(1)" }}
          />
        ) : (
          <div
            className="absolute inset-0 flex items-end justify-center pb-6 transition-transform duration-700"
            style={{
              background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})`,
              transform: hovered ? "scale(1.04)" : "scale(1)",
            }}
          >
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(26,20,16,0.3)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
              {product.category}
            </span>
          </div>
        )}

        {product.badge && (
          <div className="absolute top-3 left-3">
            <span style={{
              fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.58rem",
              letterSpacing: "0.2em", textTransform: "uppercase",
              background: product.badge === "Bestseller" ? "#1a1410" : "#f5f0e8",
              color: product.badge === "Bestseller" ? "#f5f0e8" : "#1a1410",
              padding: "3px 8px", display: "inline-block"
            }}>
              {product.badge}
            </span>
          </div>
        )}

        <button
          className="absolute bottom-0 left-0 right-0 py-3 transition-all duration-300"
          style={{
            fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.65rem",
            letterSpacing: "0.2em", textTransform: "uppercase",
            background: "#1a1410", color: "#f5f0e8",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateY(0)" : "translateY(8px)",
          }}
        >
          Quick Add
        </button>
      </div>

      <div>
        <div className="flex items-center gap-1.5 mb-2">
          {colors.map((color, i) => (
            <button
              key={i}
              title={color.name || color.hex}
              onClick={() => setSelectedColor(i)}
              style={{
                width: "14px", height: "14px", borderRadius: "50%",
                background: color.hex,
                border: selectedColor === i ? "1.5px solid #1a1410" : "1.5px solid transparent",
                outline: selectedColor === i ? "1px solid #f5f0e8" : "none",
                outlineOffset: "1px",
                transition: "all 0.2s",
                cursor: "pointer",
              }}
            />
          ))}
          {colors.length > 3 && (
            <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.6rem", color: "#8c7b6b" }}>
              +{colors.length - 3}
            </span>
          )}
        </div>

        <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1rem", color: "#1a1410", marginBottom: "3px" }}>
          {product.name}
        </h3>
        {currentColor.name && (
          <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.65rem", color: "#8c7b6b", marginBottom: "3px", letterSpacing: "0.05em" }}>
            {currentColor.name}
          </p>
        )}
        <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.78rem", color: "#3d2b1f" }}>
          {formatPrice(product.price)}
        </p>
      </div>
    </div>
  );
}

export default function CalinCashmereePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [sortOpen, setSortOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter(p => p.category === activeCategory);

    if (sortBy === "price_asc")   list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price_desc")  list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "bestsellers") list = [...list].sort((a, b) => (b.badge === "Bestseller" ? 1 : 0) - (a.badge === "Bestseller" ? 1 : 0));

    return list;
  }, [activeCategory, sortBy]);

  const currentSortLabel = SORT_OPTIONS.find(o => o.value === sortBy)?.label;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');
        .cat-btn {
          font-family: 'Jost', sans-serif;
          font-weight: 300;
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 6px 16px;
          border: 1px solid transparent;
          background: transparent;
          cursor: pointer;
          transition: all 0.2s ease;
          color: #6b5c4e;
          text-decoration: none;
          display: inline-block;
        }
        .cat-btn:hover { color: #1a1410; }
        .cat-btn.active { border-color: #1a1410; color: #1a1410; }
        .product-grid-enter > * { animation: fadeUp 0.4s ease both; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="bg-[#faf8f5] min-h-screen">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 pt-12 pb-6">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.1em", color: "#8c7b6b" }}>
            <Link href="/" className="hover:text-[#1a1410] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-[#1a1410] transition-colors">Shop</Link>
            <span>/</span>
            <span style={{ color: "#1a1410" }}>Calin Cashmere</span>
          </div>

          <div className="flex items-end justify-between">
            <div>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#8c7b6b", marginBottom: "0.5rem" }}>
                Calin Cashmere
              </p>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#1a1410" }}>
                All Pieces
              </h1>
            </div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.7rem", color: "#8c7b6b" }}>
              {filtered.length} pieces
            </p>
          </div>
        </div>

        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="h-px bg-gradient-to-r from-transparent via-[#c8b89a] to-transparent" />
        </div>

        {/* Filter & Sort */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-5 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-1 flex-wrap">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href={CATEGORY_TO_SLUG[cat]}
                className={`cat-btn ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </Link>
            ))}
          </div>

          <div className="relative">
            <button
              className="flex items-center gap-2"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#1a1410", background: "none", border: "none", cursor: "pointer" }}
              onClick={() => setSortOpen(!sortOpen)}
            >
              Sort: {currentSortLabel}
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                style={{ transform: sortOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-8 bg-[#faf8f5] border border-[#c8b89a]/50 shadow-sm z-20 py-2" style={{ minWidth: "200px" }}>
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    className="w-full text-left px-4 py-2 hover:bg-[#f0ebe3] transition-colors"
                    style={{
                      fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.7rem",
                      letterSpacing: "0.1em", color: sortBy === opt.value ? "#1a1410" : "#6b5c4e",
                      background: "none", border: "none", cursor: "pointer",
                    }}
                    onClick={() => { setSortBy(opt.value); setSortOpen(false); }}
                  >
                    {opt.value === sortBy && <span style={{ marginRight: "6px" }}>✓</span>}
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="h-px bg-[#c8b89a]/30" />
        </div>

        {/* Product Grid */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-10">
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "1.5rem", color: "#8c7b6b", fontStyle: "italic" }}>
                No pieces found
              </p>
            </div>
          ) : (
            <div
              key={activeCategory + sortBy}
              className="product-grid-enter grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12"
            >
              {filtered.map((product, i) => (
                <div key={product.id} style={{ animationDelay: `${Math.min(i * 0.05, 0.4)}s` }}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="pb-20" />
      </div>
    </>
  );
}