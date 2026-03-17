"use client";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { PRODUCTS } from "../data";

// ── Helpers ──────────────────────────────────────────────────────────────────

function toSlug(name) {
  return name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

function formatPrice(p) {
  return "₮" + p.toLocaleString();
}

function normalizeColors(colors) {
  return colors.map(c =>
    typeof c === "string" ? { hex: c, name: "", images: [] } : c
  );
}

// ── Category config ───────────────────────────────────────────────────────────

const CATEGORIES = ["All", "Blazers", "Vests", "Pants", "Skirts & Shorts", "Dresses"];

const SLUG_TO_CATEGORY = {
  "blazers":        "Blazers",
  "vests":          "Vests",
  "pants":          "Pants",
  "skirts-shorts":  "Skirts & Shorts",
  "dresses":        "Dresses",
};

const CATEGORY_TO_SLUG = {
  "All":             "/shop/calin-daily",
  "Blazers":         "/shop/calin-daily/blazers",
  "Vests":           "/shop/calin-daily/vests",
  "Pants":           "/shop/calin-daily/pants",
  "Skirts & Shorts": "/shop/calin-daily/skirts-shorts",
  "Dresses":         "/shop/calin-daily/dresses",
};

const SORT_OPTIONS = [
  { label: "Newest",            value: "newest"      },
  { label: "Bestsellers",       value: "bestsellers" },
  { label: "Price: Low to High",value: "price_asc"   },
  { label: "Price: High to Low",value: "price_desc"  },
];

const CARE_ICONS = {
  "Hand Wash":         "〇",
  "Dry Flat":          "□",
  "Do Not Tumble Dry": "◇",
  "Dry Clean":         "△",
  "Iron Low":          "◁",
  "Store Folded":      "▽",
};

// ── Product card (used in category grid) ─────────────────────────────────────

function ProductCard({ product }) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [hovered, setHovered] = useState(false);

  const bgPalette = [
    ["#e8ddd0","#c8b89a"], ["#d4c4a8","#b8a48a"],
    ["#e0d8cc","#c0b09a"], ["#ddd5c8","#baa898"], ["#e4dcd2","#ccbcac"],
  ];
  const bg = bgPalette[product.id % bgPalette.length];
  const colors = normalizeColors(product.colors);
  const currentColor = colors[selectedColor];
  const hasImages = currentColor.images?.length >= 2;

  return (
    <Link
      href={`/shop/calin-daily/${toSlug(product.name)}`}
      className="block group cursor-pointer"
      style={{ textDecoration: "none" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden mb-3" style={{ aspectRatio: "3/4" }}>
        {hasImages ? (
          <Image
            src={hovered ? currentColor.images[1] : currentColor.images[0]}
            alt={product.name}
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
              fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.55rem",
              letterSpacing: "0.2em", textTransform: "uppercase",
              background: product.badge === "Bestseller" ? "#1a1410" : "#f5f0e8",
              color: product.badge === "Bestseller" ? "#f5f0e8" : "#1a1410",
              padding: "3px 8px",
            }}>
              {product.badge}
            </span>
          </div>
        )}

        <div
          className="absolute bottom-0 left-0 right-0 py-3 text-center transition-all duration-300"
          style={{
            fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem",
            letterSpacing: "0.2em", textTransform: "uppercase",
            background: "#1a1410", color: "#f5f0e8",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateY(0)" : "translateY(8px)",
          }}
        >
          Үзэх
        </div>
      </div>

      {/* Color swatches */}
      <div className="flex items-center gap-1.5 mb-2">
        {colors.slice(0, 3).map((color, i) => (
          <button
            key={i}
            title={color.name}
            onClick={(e) => { e.preventDefault(); setSelectedColor(i); }}
            style={{
              width: "13px", height: "13px", borderRadius: "50%",
              background: color.hex,
              border: selectedColor === i ? "1.5px solid #1a1410" : "1.5px solid rgba(26,20,16,0.15)",
              outline: selectedColor === i ? "1px solid #f5f0e8" : "none",
              outlineOffset: "1px", transition: "all 0.2s", cursor: "pointer",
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
        <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem", color: "#8c7b6b", marginBottom: "3px" }}>
          {currentColor.name}
        </p>
      )}
      <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.78rem", color: "#3d2b1f" }}>
        {formatPrice(product.price)}
      </p>
    </Link>
  );
}

// ── Category grid view ────────────────────────────────────────────────────────

function CategoryView({ slug }) {
  const activeCategory = SLUG_TO_CATEGORY[slug] || "All";
  const [sortBy, setSortBy] = useState("newest");
  const [sortOpen, setSortOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter(p => p.category === activeCategory);
    if (sortBy === "price_asc")   list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price_desc")  list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "bestsellers") list = [...list].sort((a, b) =>
      (b.badge === "Bestseller" ? 1 : 0) - (a.badge === "Bestseller" ? 1 : 0)
    );
    return list;
  }, [activeCategory, sortBy]);

  const currentSortLabel = SORT_OPTIONS.find(o => o.value === sortBy)?.label;

  return (
    <div className="bg-[#faf8f5] min-h-screen">

      {/* Header */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 pt-12 pb-6">
        <div className="flex items-center gap-2 mb-6"
          style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem", letterSpacing: "0.1em", color: "#8c7b6b" }}>
          <Link href="/" className="hover:text-[#1a1410] transition-colors">Нүүр</Link>
          <span>/</span>
          <Link href="/shop/calin-daily" className="hover:text-[#1a1410] transition-colors">Calin Daily</Link>
          <span>/</span>
          <span style={{ color: "#1a1410" }}>{activeCategory}</span>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#8c7b6b", marginBottom: "0.5rem" }}>
              Calin Daily
            </p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem,4vw,3rem)", color: "#1a1410" }}>
              {activeCategory}
            </h1>
          </div>
          <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.7rem", color: "#8c7b6b" }}>
            {filtered.length} бүтээгдэхүүн
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        <div className="h-px bg-gradient-to-r from-transparent via-[#c8b89a] to-transparent" />
      </div>

      {/* Filter & sort */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-5 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-1 flex-wrap">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={CATEGORY_TO_SLUG[cat]}
              style={{
                fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem",
                letterSpacing: "0.15em", textTransform: "uppercase",
                padding: "6px 14px", border: "1px solid",
                borderColor: activeCategory === cat ? "#1a1410" : "transparent",
                color: activeCategory === cat ? "#1a1410" : "#6b5c4e",
                textDecoration: "none", transition: "all 0.2s",
              }}
            >
              {cat}
            </Link>
          ))}
        </div>

        <div className="relative">
          <button
            className="flex items-center gap-2"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#1a1410", background: "none", border: "none", cursor: "pointer" }}
            onClick={() => setSortOpen(!sortOpen)}
          >
            Sort: {currentSortLabel}
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              style={{ transform: sortOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          {sortOpen && (
            <div className="absolute right-0 top-8 z-20 py-2 border border-[#c8b89a]/40"
              style={{ minWidth: "200px", background: "#faf8f5", boxShadow: "0 8px 24px rgba(26,20,16,0.07)" }}>
              {SORT_OPTIONS.map((opt) => (
                <button key={opt.value} className="w-full text-left px-4 py-2.5 transition-colors"
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem", letterSpacing: "0.08em", color: sortBy === opt.value ? "#1a1410" : "#6b5c4e", background: "none", border: "none", cursor: "pointer" }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(200,184,154,0.12)"}
                  onMouseLeave={e => e.currentTarget.style.background = "none"}
                  onClick={() => { setSortBy(opt.value); setSortOpen(false); }}>
                  {opt.value === sortBy && <span style={{ marginRight: "6px" }}>✦</span>}
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        <div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} />
      </div>

      {/* Grid */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-10 pb-24">
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.5rem", color: "#8c7b6b", fontStyle: "italic" }}>
              Бүтээгдэхүүн олдсонгүй
            </p>
          </div>
        ) : (
          <div key={activeCategory + sortBy} className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {filtered.map((product, i) => (
              <div key={product.id} style={{ animation: `fadeUp 0.4s ease both`, animationDelay: `${Math.min(i * 0.05, 0.4)}s` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Product detail view ───────────────────────────────────────────────────────

function ProductView({ slug }) {
  const product = PRODUCTS.find(p => toSlug(p.name) === slug);

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize]   = useState(null);
  const [activeImage, setActiveImage]     = useState(0);
  const [addedToCart, setAddedToCart]     = useState(false);
  const [visible, setVisible]             = useState(false);

  useEffect(() => {
    setSelectedColor(0); setSelectedSize(null);
    setActiveImage(0); setAddedToCart(false);
    setVisible(false);
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#faf8f5] flex items-center justify-center">
        <div className="text-center">
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", color: "#1a1410", marginBottom: "1.5rem" }}>
            Бүтээгдэхүүн олдсонгүй
          </p>
          <Link href="/shop/calin-daily" style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.72rem", color: "#8c7b6b", letterSpacing: "0.15em", textTransform: "uppercase", textDecoration: "none" }}>
            ← Calin Daily руу буцах
          </Link>
        </div>
      </div>
    );
  }

  // Build images array from per-color images
  const images = product.colors
    ?.flatMap(c => c.images || [])
    .filter(Boolean) ?? [];

  // Switch to this color's first image when color changes
  const colorImageOffset = product.colors
    ?.slice(0, selectedColor)
    .reduce((acc, c) => acc + (c.images?.length || 0), 0) ?? 0;

  const sizes = product.sizes || ["XS", "S", "M", "L", "XL"];
  const care  = product.care  || ["Hand Wash", "Dry Flat", "Do Not Tumble Dry", "Store Folded"];

  const related = PRODUCTS
    .filter(p => p.category === product.category && toSlug(p.name) !== slug)
    .slice(0, 4);

  const currentColorName = product.colors?.[selectedColor]?.name ?? "";
  const placeholderBg = product.colors?.[selectedColor]?.hex
    ? `linear-gradient(160deg, ${product.colors[selectedColor].hex}bb, ${product.colors[selectedColor].hex})`
    : "linear-gradient(160deg, #e8ddd0, #c8b89a)";

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  // Thumbnails: use per-color images
  const colorImages = product.colors?.[selectedColor]?.images || [];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Jost:wght@300;400;500&display=swap');
        .fade-up { opacity:0; transform:translateY(16px); transition:opacity 0.9s cubic-bezier(0.22,1,0.36,1),transform 0.9s cubic-bezier(0.22,1,0.36,1); }
        .fade-up.show { opacity:1; transform:translateY(0); }
        .d1{transition-delay:0.05s}.d2{transition-delay:0.15s}.d3{transition-delay:0.25s}.d4{transition-delay:0.35s}.d5{transition-delay:0.45s}
        .thumb { cursor:pointer; transition:opacity 0.2s,border-color 0.2s; }
        .thumb:hover { opacity:1 !important; }
        .size-btn { font-family:'Jost',sans-serif; font-weight:400; font-size:0.72rem; letter-spacing:0.1em; border:1px solid rgba(200,184,154,0.5); background:transparent; color:#3d2b1f; padding:9px 18px; cursor:pointer; transition:all 0.2s; }
        .size-btn:hover { border-color:#1a1410; color:#1a1410; }
        .size-btn.active { background:#1a1410; color:#f5f0e8; border-color:#1a1410; }
        .color-dot { cursor:pointer; border-radius:50%; transition:transform 0.2s,box-shadow 0.2s; }
        .color-dot:hover { transform:scale(1.12); }
        .color-dot.active { box-shadow:0 0 0 2px #faf8f5,0 0 0 3.5px #1a1410; }
        .related-card { transition:transform 0.35s cubic-bezier(0.22,1,0.36,1); }
        .related-card:hover { transform:translateY(-4px); }
        .related-card:hover .rimg { transform:scale(1.05); }
        .rimg { transition:transform 0.6s cubic-bezier(0.22,1,0.36,1); }
        .cart-btn { width:100%; background:#1a1410; color:#f5f0e8; font-family:'Jost',sans-serif; font-weight:400; font-size:0.65rem; letter-spacing:0.2em; text-transform:uppercase; padding:15px; border:none; cursor:pointer; transition:background 0.25s; }
        .cart-btn:hover { background:#3d2b1f; }
        .cart-btn.done { background:#4a6741; }
        .ig-btn { display:block; text-align:center; background:transparent; border:1px solid #1a1410; color:#1a1410; font-family:'Jost',sans-serif; font-weight:400; font-size:0.65rem; letter-spacing:0.2em; text-transform:uppercase; padding:14px; text-decoration:none; transition:all 0.25s; }
        .ig-btn:hover { background:#1a1410; color:#f5f0e8; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      <div className="bg-[#faf8f5] min-h-screen">

        {/* Breadcrumb */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 pt-8">
          <div className={`fade-up d1 ${visible ? "show" : ""} flex items-center gap-2 flex-wrap`}
            style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.68rem", letterSpacing:"0.1em", color:"#6b5c4e" }}>
            <Link href="/" className="hover:text-[#1a1410] transition-colors">Нүүр</Link>
            <span>/</span>
            <Link href="/shop/calin-daily" className="hover:text-[#1a1410] transition-colors">Calin Daily</Link>
            {product.category && <>
              <span>/</span>
              <Link href={CATEGORY_TO_SLUG[product.category] || "/shop/calin-daily"} className="hover:text-[#1a1410] transition-colors">
                {product.category}
              </Link>
            </>}
            <span>/</span>
            <span style={{ color:"#1a1410" }}>{product.name}</span>
          </div>
        </div>

        {/* Product layout */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 pt-10 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20">

            {/* LEFT — Gallery */}
            <div className={`fade-up d2 ${visible ? "show" : ""}`}>
              <div className="flex gap-3">

                {/* Thumbnails — show current color's images */}
                {colorImages.length > 1 && (
                  <div className="hidden sm:flex flex-col gap-2 flex-shrink-0" style={{ width: "60px" }}>
                    {colorImages.map((img, i) => (
                      <div key={i} className="thumb relative overflow-hidden"
                        style={{ aspectRatio:"3/4", border: activeImage===i ? "1.5px solid #1a1410" : "1.5px solid transparent", opacity: activeImage===i ? 1 : 0.5 }}
                        onClick={() => setActiveImage(i)}>
                        <Image src={img} alt="" fill className="object-cover" />
                      </div>
                    ))}
                  </div>
                )}

                {/* Main image */}
                <div className="flex-1 relative overflow-hidden" style={{ aspectRatio:"3/4" }}>
                  {colorImages[activeImage]
                    ? <Image src={colorImages[activeImage]} alt={product.name} fill className="object-cover" priority />
                    : <div className="absolute inset-0 flex items-end p-8" style={{ background: placeholderBg }}>
                        <p style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontStyle:"italic", fontSize:"0.7rem", color:"rgba(26,20,16,0.3)", letterSpacing:"0.15em" }}>
                          {product.name}
                        </p>
                      </div>
                  }
                  {product.badge && (
                    <div className="absolute top-4 left-4">
                      <span style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.55rem", letterSpacing:"0.2em", textTransform:"uppercase", background: product.badge==="New" ? "#1a1410" : "rgba(200,184,154,0.92)", color: product.badge==="New" ? "#f5f0e8" : "#1a1410", padding:"4px 10px" }}>
                        {product.badge}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Mobile thumbnails */}
              {colorImages.length > 1 && (
                <div className="flex sm:hidden gap-2 mt-2 overflow-x-auto">
                  {colorImages.map((img, i) => (
                    <div key={i} className="thumb flex-shrink-0 relative overflow-hidden"
                      style={{ width:"52px", aspectRatio:"3/4", border: activeImage===i ? "1.5px solid #1a1410" : "1.5px solid transparent", opacity: activeImage===i ? 1 : 0.5 }}
                      onClick={() => setActiveImage(i)}>
                      <Image src={img} alt="" fill className="object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* RIGHT — Details */}
            <div className="lg:sticky lg:top-8 space-y-6">

              {/* Name & price */}
              <div className={`fade-up d2 ${visible ? "show" : ""}`}>
                <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.6rem", letterSpacing:"0.28em", textTransform:"uppercase", color:"#8c7b6b", marginBottom:"0.5rem" }}>
                  Calin Daily
                </p>
                <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:400, fontSize:"clamp(1.8rem,3vw,2.6rem)", color:"#1a1410", lineHeight:"1.1", marginBottom:"0.75rem" }}>
                  {product.name}
                </h1>
                <div className="flex items-baseline gap-3">
                  <span style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:400, fontSize:"1.4rem", color:"#1a1410" }}>
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.82rem", color:"#8c7b6b", textDecoration:"line-through" }}>
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>
              </div>

              <div className="h-px" style={{ background:"rgba(200,184,154,0.3)" }} />

              {/* Colors */}
              {product.colors?.length > 0 && (
                <div className={`fade-up d3 ${visible ? "show" : ""}`}>
                  <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.63rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#6b5c4e", marginBottom:"0.8rem" }}>
                    Өнгө — <span style={{ color:"#1a1410" }}>{currentColorName}</span>
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    {product.colors.map((c, i) => (
                      <button key={i} className={`color-dot ${selectedColor===i ? "active" : ""}`}
                        style={{ width:"26px", height:"26px", background:c.hex, border:"1px solid rgba(0,0,0,0.1)" }}
                        onClick={() => { setSelectedColor(i); setActiveImage(0); }}
                        title={c.name}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              <div className={`fade-up d3 ${visible ? "show" : ""}`}>
                <div className="flex items-center justify-between mb-3">
                  <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.63rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#6b5c4e" }}>
                    Хэмжээ {selectedSize && <span style={{ color:"#1a1410" }}>— {selectedSize}</span>}
                  </p>
                  <Link href="/purchase-guide" style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.6rem", color:"#8c7b6b", textDecoration:"none", borderBottom:"1px solid rgba(200,184,154,0.5)", paddingBottom:"1px" }}>
                    Хэмжээний заавар
                  </Link>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {sizes.map(s => (
                    <button key={s} className={`size-btn ${selectedSize===s ? "active" : ""}`}
                      onClick={() => setSelectedSize(s)}>{s}</button>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className={`fade-up d4 ${visible ? "show" : ""} space-y-3`}>
                <button className={`cart-btn ${addedToCart ? "done" : ""}`} onClick={handleAddToCart}>
                  {addedToCart ? "✓  Сагсанд нэмэгдлээ" : "Сагсанд нэмэх"}
                </button>
                <a href="https://instagram.com/calin.ub" target="_blank" rel="noopener noreferrer" className="ig-btn">
                  Instagram-ээр захиалах — @calin.ub
                </a>
                <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.67rem", color:"#8c7b6b", lineHeight:"1.75", textAlign:"center" }}>
                  Made-to-order · Стандарт 7–10 өдөр · Яаралтай 3–5 өдөр
                </p>
              </div>

              <div className="h-px" style={{ background:"rgba(200,184,154,0.3)" }} />

              {/* Description */}
              {product.description && (
                <div className={`fade-up d4 ${visible ? "show" : ""}`}>
                  <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.63rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#6b5c4e", marginBottom:"0.6rem" }}>
                    Тайлбар
                  </p>
                  <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.86rem", color:"#3d2b1f", lineHeight:"1.95" }}>
                    {product.description}
                  </p>
                </div>
              )}

              {/* Material */}
              {product.material && (
                <div className={`fade-up d4 ${visible ? "show" : ""}`}>
                  <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.63rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#6b5c4e", marginBottom:"0.4rem" }}>
                    Материал
                  </p>
                  <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.86rem", color:"#3d2b1f" }}>
                    {product.material}
                  </p>
                </div>
              )}

              {/* Care */}
              <div className={`fade-up d5 ${visible ? "show" : ""}`}>
                <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.63rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#6b5c4e", marginBottom:"0.8rem" }}>
                  Арчлал
                </p>
                <div className="flex gap-6 flex-wrap">
                  {care.map(c => (
                    <div key={c} className="flex flex-col items-center gap-1">
                      <span style={{ fontSize:"1.1rem", color:"#8c7b6b", lineHeight:1 }}>{CARE_ICONS[c] || "○"}</span>
                      <span style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.56rem", color:"#8c7b6b", textAlign:"center", maxWidth:"58px", lineHeight:"1.4" }}>
                        {c}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <div className="h-px" style={{ background:"rgba(200,184,154,0.3)" }} />
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="max-w-screen-xl mx-auto px-6 lg:px-16 py-16 pb-24">
            <div className="flex items-center gap-4 mb-10">
              <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:400, fontSize:"1.5rem", color:"#1a1410", fontStyle:"italic", whiteSpace:"nowrap" }}>
                Төстэй бүтээгдэхүүнүүд
              </h2>
              <div className="flex-1 h-px" style={{ background:"rgba(200,184,154,0.35)" }} />
              <Link href="/shop/calin-daily" style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.62rem", letterSpacing:"0.15em", textTransform:"uppercase", color:"#6b5c4e", textDecoration:"none", whiteSpace:"nowrap", borderBottom:"1px solid rgba(200,184,154,0.5)" }}>
                Бүгдийг үзэх
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map(p => (
                <Link key={p.id} href={`/shop/calin-daily/${toSlug(p.name)}`} className="block related-card" style={{ textDecoration:"none" }}>
                  <div className="relative overflow-hidden mb-3" style={{ aspectRatio:"3/4" }}>
                    {p.colors?.[0]?.images?.[0]
                      ? <Image src={p.colors[0].images[0]} alt={p.name} fill className="object-cover rimg" />
                      : <div className="rimg absolute inset-0" style={{ background:`linear-gradient(160deg,${p.colors?.[0]?.hex||"#e8ddd0"}bb,${p.colors?.[0]?.hex||"#c8b89a"})` }} />
                    }
                  </div>
                  <p style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:400, fontSize:"1rem", color:"#1a1410", marginBottom:"0.2rem" }}>{p.name}</p>
                  <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.78rem", color:"#6b5c4e" }}>{formatPrice(p.price)}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

// ── Main export — decides which view to render ────────────────────────────────

export default function CalinDailyCategoryPage() {
  const params = useParams();
  const slug = params.category;

  // Is it a known category slug?
  const isCategory = slug in SLUG_TO_CATEGORY;

  // Is it a known product slug?
  const isProduct = PRODUCTS.some(p => toSlug(p.name) === slug);

  if (isProduct) return <ProductView slug={slug} />;
  if (isCategory) return <CategoryView slug={slug} />;

  // Fallback — unknown slug, show empty category view
  return <CategoryView slug={slug} />;
}