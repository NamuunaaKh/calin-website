"use client";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { PRODUCTS } from "./data";

const CATEGORIES = ["Dresses"];

const CATEGORY_TO_SLUG = {
  "Dresses": "/shop/calin-formal/dresses",
};

const SORT_OPTIONS = [
  { label: "Newest",             value: "newest"      },
  { label: "Bestsellers",        value: "bestsellers" },
  { label: "Price: Low to High", value: "price_asc"   },
  { label: "Price: High to Low", value: "price_desc"  },
];

const FORMAL_GRADIENTS = [
  ["#d8d0c8", "#c4bcb4"],
  ["#e0dcd4", "#ccc8c0"],
  ["#1a1410", "#2a1f1a"],
  ["#c8c0b8", "#b4acA4"],
  ["#dcd8d0", "#c8c4bc"],
  ["#2a1a14", "#1a0e0a"],
  ["#d4cec8", "#c0bab4"],
  ["#e4e0d8", "#d0ccc4"],
];

function toSlug(name) {
  return name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

function formatPrice(p) { return "₮" + p.toLocaleString(); }

function normalizeColors(colors) {
  return colors.map(c =>
    typeof c === "string" ? { hex: c, name: "", images: [] } : c
  );
}

function ProductCard({ product, featured = false }) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [hovered, setHovered] = useState(false);

  const colors = normalizeColors(product.colors);
  const currentColor = colors[selectedColor];
  const hasImages = currentColor.images?.length >= 2;
  const bg = FORMAL_GRADIENTS[product.id % FORMAL_GRADIENTS.length];

  return (
    <Link
      href={`/shop/calin-formal/${toSlug(product.name)}`}
      className="block group cursor-pointer"
      style={{ textDecoration: "none" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden mb-4" style={{ aspectRatio: featured ? "2/3" : "3/5" }}>
        {hasImages ? (
          <Image
            src={hovered ? currentColor.images[1] : currentColor.images[0]}
            alt={product.name} fill
            className="object-cover transition-transform duration-700"
            style={{ transform: hovered ? "scale(1.04)" : "scale(1)" }}
          />
        ) : (
          <div
            className="absolute inset-0 transition-transform duration-700"
            style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})`, transform: hovered ? "scale(1.04)" : "scale(1)" }}
          >
            <div className="absolute bottom-5 left-0 right-0 flex justify-center">
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: 300, fontSize: "0.75rem", color: "rgba(26,20,16,0.2)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                {product.category}
              </span>
            </div>
          </div>
        )}

        {product.badge && (
          <div className="absolute top-3 left-3">
            <span style={{
              fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.55rem",
              letterSpacing: "0.2em", textTransform: "uppercase",
              background: product.badge === "Bestseller" ? "#1a1410" : "rgba(255,255,255,0.88)",
              color: product.badge === "Bestseller" ? "#f5f0e8" : "#1a1410",
              padding: "3px 9px",
            }}>
              {product.badge}
            </span>
          </div>
        )}

        <div
          className="absolute bottom-0 left-0 right-0 py-3.5 text-center transition-all duration-300"
          style={{
            fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem",
            letterSpacing: "0.2em", textTransform: "uppercase",
            background: "rgba(26,20,16,0.88)", backdropFilter: "blur(6px)", color: "#f5ede8",
            opacity: hovered ? 1 : 0, transform: hovered ? "translateY(0)" : "translateY(8px)",
          }}
        >
          View Piece
        </div>
      </div>

      <div>
        <div className="flex items-center gap-1.5 mb-2">
          {colors.map((c, i) => (
            <button key={i} title={c.name || c.hex}
              onClick={(e) => { e.preventDefault(); setSelectedColor(i); }}
              style={{
                width: "12px", height: "12px", borderRadius: "50%", background: c.hex,
                border: selectedColor === i ? "1.5px solid #1a1410" : "1.5px solid rgba(26,20,16,0.15)",
                outline: selectedColor === i ? "1px solid rgba(220,216,208,0.8)" : "none",
                outlineOffset: "2px", transition: "all 0.2s", cursor: "pointer",
              }}
            />
          ))}
        </div>
        <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontStyle: "italic", fontSize: featured ? "1.15rem" : "1rem", color: "#1a1410", marginBottom: "3px" }}>
          {product.name}
        </h3>
        {currentColor.name && (
          <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem", color: "#7a6058", marginBottom: "3px" }}>
            {currentColor.name}
          </p>
        )}
        <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.75rem", color: "#1a1410" }}>
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}

const CARE_ICONS = {
  "Hand Wash":         "〇",
  "Dry Flat":          "□",
  "Do Not Tumble Dry": "◇",
  "Dry Clean":         "△",
  "Iron Low":          "◁",
  "Store Folded":      "▽",
};

function ProductView({ slug }) {
  const product = PRODUCTS.find(p => toSlug(p.name) === slug);

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize]   = useState(null);
  const [activeImage, setActiveImage]     = useState(0);
  const [addedToCart, setAddedToCart]     = useState(false);
  const [visible, setVisible]             = useState(false);

  useEffect(() => {
    setSelectedColor(0); setSelectedSize(null);
    setActiveImage(0); setAddedToCart(false); setVisible(false);
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#f5ebe3" }}>
        <div className="text-center">
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", color: "#1a1410", marginBottom: "1.5rem" }}>
            Бүтээгдэхүүн олдсонгүй
          </p>
          <Link href="/shop/calin-formal" style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.72rem", color: "#8c7b6b", letterSpacing: "0.15em", textTransform: "uppercase", textDecoration: "none" }}>
            ← Calin Formal руу буцах
          </Link>
        </div>
      </div>
    );
  }

  const colorImages = product.colors?.[selectedColor]?.images || [];
  const sizes = product.sizes || ["XS", "S", "M", "L", "XL"];
  const care  = product.care  || ["Hand Wash", "Dry Flat", "Store Folded"];
  const related = PRODUCTS
    .filter(p => p.category === product.category && toSlug(p.name) !== slug)
    .slice(0, 4);

  const placeholderBg = product.colors?.[selectedColor]?.hex
    ? `linear-gradient(160deg, ${product.colors[selectedColor].hex}bb, ${product.colors[selectedColor].hex})`
    : "linear-gradient(160deg, #e8ddd0, #c8b89a)";

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Jost:wght@300;400;500&display=swap');
        .fade-up { opacity:0; transform:translateY(16px); transition:opacity 0.9s cubic-bezier(0.22,1,0.36,1),transform 0.9s cubic-bezier(0.22,1,0.36,1); }
        .fade-up.show { opacity:1; transform:translateY(0); }
        .d1{transition-delay:0.05s}.d2{transition-delay:0.15s}.d3{transition-delay:0.25s}.d4{transition-delay:0.35s}.d5{transition-delay:0.45s}
        .thumb-f { cursor:pointer; transition:opacity 0.2s,border-color 0.2s; }
        .thumb-f:hover { opacity:1 !important; }
        .size-btn-f { font-family:'Jost',sans-serif; font-weight:400; font-size:0.72rem; letter-spacing:0.1em; border:1px solid rgba(200,184,154,0.5); background:transparent; color:#3d2b1f; padding:9px 18px; cursor:pointer; transition:all 0.2s; }
        .size-btn-f:hover { border-color:#1a1410; color:#1a1410; }
        .size-btn-f.active { background:#1a1410; color:#f5f0e8; border-color:#1a1410; }
        .color-dot-f { cursor:pointer; border-radius:50%; transition:transform 0.2s,box-shadow 0.2s; }
        .color-dot-f:hover { transform:scale(1.12); }
        .color-dot-f.active { box-shadow:0 0 0 2px #f5ebe3,0 0 0 3.5px #1a1410; }
        .related-card-f { transition:transform 0.35s cubic-bezier(0.22,1,0.36,1); }
        .related-card-f:hover { transform:translateY(-4px); }
        .related-card-f:hover .rimg-f { transform:scale(1.05); }
        .rimg-f { transition:transform 0.6s cubic-bezier(0.22,1,0.36,1); }
        .cart-btn-f { width:100%; background:#1a1410; color:#f5f0e8; font-family:'Jost',sans-serif; font-weight:400; font-size:0.65rem; letter-spacing:0.2em; text-transform:uppercase; padding:15px; border:none; cursor:pointer; transition:background 0.25s; }
        .cart-btn-f:hover { background:#3d2b1f; }
        .cart-btn-f.done { background:#4a6741; }
        .ig-btn-f { display:block; text-align:center; background:transparent; border:1px solid #1a1410; color:#1a1410; font-family:'Jost',sans-serif; font-weight:400; font-size:0.65rem; letter-spacing:0.2em; text-transform:uppercase; padding:14px; text-decoration:none; transition:all 0.25s; }
        .ig-btn-f:hover { background:#1a1410; color:#f5f0e8; }
      `}</style>

      <div style={{ background: "#f5ebe3", minHeight: "100vh" }}>

        {/* Breadcrumb */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 pt-8">
          <div className={`fade-up d1 ${visible ? "show" : ""} flex items-center gap-2 flex-wrap`}
            style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.68rem", letterSpacing:"0.1em", color:"#6b5c4e" }}>
            <Link href="/" className="hover:text-[#1a1410] transition-colors">Нүүр</Link>
            <span>/</span>
            <Link href="/shop/calin-formal" className="hover:text-[#1a1410] transition-colors">Calin Formal</Link>
            <span>/</span>
            <Link href={`/shop/calin-formal/${product.category.toLowerCase().replace(/\s+/g,"-").replace(/[^a-z0-9-]/g,"")}`} className="hover:text-[#1a1410] transition-colors">{product.category}</Link>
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
                {colorImages.length > 1 && (
                  <div className="hidden sm:flex flex-col gap-2 flex-shrink-0" style={{ width:"60px" }}>
                    {colorImages.map((img, i) => (
                      <div key={i} className="thumb-f relative overflow-hidden"
                        style={{ aspectRatio:"3/4", border: activeImage===i ? "1.5px solid #1a1410" : "1.5px solid transparent", opacity: activeImage===i ? 1 : 0.5 }}
                        onClick={() => setActiveImage(i)}>
                        <Image src={img} alt="" fill className="object-cover" />
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex-1 relative overflow-hidden" style={{ aspectRatio:"2/3" }}>
                  {colorImages[activeImage]
                    ? <Image src={colorImages[activeImage]} alt={product.name} fill className="object-cover" priority />
                    : <div className="absolute inset-0 flex items-end p-8" style={{ background: placeholderBg }}>
                        <p style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontStyle:"italic", fontSize:"0.7rem", color:"rgba(26,20,16,0.25)", letterSpacing:"0.15em" }}>
                          {product.name}
                        </p>
                      </div>
                  }
                  {product.badge && (
                    <div className="absolute top-4 left-4">
                      <span style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.55rem", letterSpacing:"0.2em", textTransform:"uppercase", background: product.badge==="New" ? "#1a1410" : "rgba(255,255,255,0.88)", color: product.badge==="New" ? "#f5f0e8" : "#1a1410", padding:"4px 10px" }}>
                        {product.badge}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              {colorImages.length > 1 && (
                <div className="flex sm:hidden gap-2 mt-2 overflow-x-auto">
                  {colorImages.map((img, i) => (
                    <div key={i} className="thumb-f flex-shrink-0 relative overflow-hidden"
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

              <div className={`fade-up d2 ${visible ? "show" : ""}`}>
                <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.6rem", letterSpacing:"0.28em", textTransform:"uppercase", color:"#8c7b6b", marginBottom:"0.5rem" }}>
                  Calin Formal
                </p>
                <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:400, fontStyle:"italic", fontSize:"clamp(1.8rem,3vw,2.6rem)", color:"#1a1410", lineHeight:"1.1", marginBottom:"0.75rem" }}>
                  {product.name}
                </h1>
                <span style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:400, fontSize:"1.4rem", color:"#1a1410" }}>
                  {formatPrice(product.price)}
                </span>
              </div>

              <div className="h-px" style={{ background:"rgba(26,20,16,0.12)" }} />

              {/* Colors */}
              {product.colors?.length > 0 && (
                <div className={`fade-up d3 ${visible ? "show" : ""}`}>
                  <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.63rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#6b5c4e", marginBottom:"0.8rem" }}>
                    Өнгө — <span style={{ color:"#1a1410" }}>{product.colors[selectedColor]?.name}</span>
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    {product.colors.map((c, i) => (
                      <button key={i} className={`color-dot-f ${selectedColor===i ? "active" : ""}`}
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
                    <button key={s} className={`size-btn-f ${selectedSize===s ? "active" : ""}`}
                      onClick={() => setSelectedSize(s)}>{s}</button>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className={`fade-up d4 ${visible ? "show" : ""} space-y-3`}>
                <button className={`cart-btn-f ${addedToCart ? "done" : ""}`} onClick={handleAddToCart}>
                  {addedToCart ? "✓  Сагсанд нэмэгдлээ" : "Сагсанд нэмэх"}
                </button>
                <a href="https://instagram.com/calin.ub" target="_blank" rel="noopener noreferrer" className="ig-btn-f">
                  Instagram-ээр захиалах — @calin.ub
                </a>
                <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.67rem", color:"#8c7b6b", lineHeight:"1.75", textAlign:"center" }}>
                  Made-to-order · Стандарт 7–10 өдөр · Яаралтай 3–5 өдөр
                </p>
              </div>

              <div className="h-px" style={{ background:"rgba(26,20,16,0.12)" }} />

              {/* Description */}
              {product.description && (
                <div className={`fade-up d4 ${visible ? "show" : ""}`}>
                  <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.63rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#6b5c4e", marginBottom:"0.6rem" }}>Тайлбар</p>
                  <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.86rem", color:"#3d2b1f", lineHeight:"1.95" }}>{product.description}</p>
                </div>
              )}

              {/* Material */}
              {product.material && (
                <div className={`fade-up d4 ${visible ? "show" : ""}`}>
                  <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.63rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#6b5c4e", marginBottom:"0.4rem" }}>Материал</p>
                  <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.86rem", color:"#3d2b1f" }}>{product.material}</p>
                </div>
              )}

              {/* Care */}
              <div className={`fade-up d5 ${visible ? "show" : ""}`}>
                <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.63rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#6b5c4e", marginBottom:"0.8rem" }}>Арчлал</p>
                <div className="flex gap-6 flex-wrap">
                  {care.map(c => (
                    <div key={c} className="flex flex-col items-center gap-1">
                      <span style={{ fontSize:"1.1rem", color:"#8c7b6b", lineHeight:1 }}>{CARE_ICONS[c] || "○"}</span>
                      <span style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.56rem", color:"#8c7b6b", textAlign:"center", maxWidth:"58px", lineHeight:"1.4" }}>{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <div className="h-px" style={{ background:"rgba(26,20,16,0.12)" }} />
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="max-w-screen-xl mx-auto px-6 lg:px-16 py-16 pb-24">
            <div className="flex items-center gap-4 mb-10">
              <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:400, fontSize:"1.5rem", color:"#1a1410", fontStyle:"italic", whiteSpace:"nowrap" }}>
                Төстэй бүтээгдэхүүнүүд
              </h2>
              <div className="flex-1 h-px" style={{ background:"rgba(26,20,16,0.12)" }} />
              <Link href="/shop/calin-formal" style={{ fontFamily:"'Jost',sans-serif", fontWeight:400, fontSize:"0.62rem", letterSpacing:"0.15em", textTransform:"uppercase", color:"#6b5c4e", textDecoration:"none", whiteSpace:"nowrap", borderBottom:"1px solid rgba(200,184,154,0.5)" }}>
                Бүгдийг үзэх
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map(p => (
                <Link key={p.id} href={`/shop/calin-formal/${toSlug(p.name)}`} className="block related-card-f" style={{ textDecoration:"none" }}>
                  <div className="relative overflow-hidden mb-3" style={{ aspectRatio:"2/3" }}>
                    {p.colors?.[0]?.images?.[0]
                      ? <Image src={p.colors[0].images[0]} alt={p.name} fill className="object-cover rimg-f" />
                      : <div className="rimg-f absolute inset-0" style={{ background:`linear-gradient(160deg,${p.colors?.[0]?.hex||"#1a1410"}bb,${p.colors?.[0]?.hex||"#1a1410"})` }} />
                    }
                  </div>
                  <p style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:400, fontStyle:"italic", fontSize:"1rem", color:"#1a1410", marginBottom:"0.2rem" }}>{p.name}</p>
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


export default function CalinFormalPage() {
  const params = useParams();
  // params.category exists when rendered from [category]/page.js
  const slug = params?.category
    ? (Array.isArray(params.category) ? params.category[0] : params.category)
    : null;
  // Known category slugs — these always show the grid, never a product page
  const CATEGORY_SLUGS = ["dresses"];
  const isCategorySlug = slug && CATEGORY_SLUGS.includes(slug);
  const isProduct = !isCategorySlug && slug && PRODUCTS.some(p => toSlug(p.name) === slug);
  if (isProduct) return <ProductView slug={slug} />;

  // Pre-select category from URL slug if present
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy]     = useState("newest");
  const [sortOpen, setSortOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const nav = document.querySelector("nav");
      if (!nav) return;
      nav.style.transition = "transform 0.4s cubic-bezier(0.22,1,0.36,1)";
      nav.style.transform = (y > last && y > 80) ? "translateY(-100%)" : "translateY(0)";
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      const nav = document.querySelector("nav");
      if (nav) nav.style.transform = "translateY(0)";
    };
  }, []);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (sortBy === "price_asc")   list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price_desc")  list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "bestsellers") list = [...list].sort((a, b) => (b.badge === "Bestseller" ? 1 : 0) - (a.badge === "Bestseller" ? 1 : 0));
    return list;
  }, [activeCategory, sortBy]);

  const currentSortLabel = SORT_OPTIONS.find(o => o.value === sortBy)?.label;
  const featuredProducts = filtered.slice(0, 2);

  // ── The one change: greige instead of blush ──────────────────
  // #f0ece6 = warm stone/greige. Still soft, but no pink in it at all.
  const BG   = "#f5ebe3";
  const BG2  = "#eee0d4"; // slightly darker for gradient end
  const BG3  = "#f2e6dc"; // mid

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,600&family=Jost:wght@200;300;400;500&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-line {
          opacity: 0; transform: translateY(28px);
          transition: opacity 1.4s cubic-bezier(0.22,1,0.36,1), transform 1.4s cubic-bezier(0.22,1,0.36,1);
        }
        .hero-line.show { opacity: 1; transform: translateY(0); }
        .hero-d1{transition-delay:0.1s} .hero-d2{transition-delay:0.35s}
        .hero-d3{transition-delay:0.6s} .hero-d4{transition-delay:0.85s}

        .cat-btn {
          font-family: 'Jost', sans-serif; font-weight: 400; font-size: 0.65rem;
          letter-spacing: 0.18em; text-transform: uppercase;
          padding: 6px 16px; border: 1px solid transparent;
          background: transparent; cursor: pointer; transition: all 0.2s;
          color: #7a726a; text-decoration: none; display: inline-block;
        }
        .cat-btn:hover { color: #1a1410; }
        .cat-btn.active { border-color: #1a1410; color: #1a1410; }
        .product-grid-enter > * { animation: fadeUp 0.5s ease both; }
        .ornament-line { display:flex; align-items:center; gap:1rem; }
        .ornament-line::before, .ornament-line::after { content:''; flex:1; height:1px; background:rgba(26,20,16,0.12); }
      `}</style>

      <div style={{ background: BG, minHeight: "100vh", color: "#1a1410" }}>

        {/* ── Hero ── */}
        <section className="relative overflow-hidden" style={{ minHeight: "90vh", display: "flex", alignItems: "center" }}>

          {/* Background — greige gradient with the same decorative circles, now stone-toned */}
          <div className="absolute inset-0" style={{ background: `linear-gradient(145deg, ${BG} 0%, ${BG2} 45%, ${BG3} 100%)` }}>
            {/* Large circle — top right */}
            <div className="absolute" style={{
              top: "-10%", right: "-5%", width: "55vw", height: "55vw",
              borderRadius: "50%", background: "rgba(180,140,118,0.18)",
              maxWidth: "700px", maxHeight: "700px",
            }} />
            {/* Small circle — bottom left */}
            <div className="absolute" style={{
              bottom: "5%", left: "-8%", width: "30vw", height: "30vw",
              borderRadius: "50%", background: "rgba(160,110,90,0.1)",
              maxWidth: "400px", maxHeight: "400px",
            }} />
            {/* Grain */}
            <div className="absolute inset-0" style={{
              opacity: 0.35,
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")`,
            }} />
          </div>

          <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-16 w-full py-24">

            {/* Breadcrumb */}
            <div className={`hero-line hero-d1 ${heroVisible ? "show" : ""} flex items-center gap-2 mb-14`}
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem", letterSpacing: "0.15em", color: "#7a6058" }}>
              <Link href="/" className="hover:text-[#1a1410] transition-colors" style={{ textDecoration: "none", color: "inherit" }}>Нүүр</Link>
              <span>/</span>
              <Link href="/shop" className="hover:text-[#1a1410] transition-colors" style={{ textDecoration: "none", color: "inherit" }}>Shop</Link>
              <span>/</span>
              <span style={{ color: "#1a1410" }}>Calin Formal</span>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center">

              {/* Left */}
              <div>
                <div className={`hero-line hero-d1 ${heroVisible ? "show" : ""}`}>
                  <div className="w-10 h-px mb-8" style={{ background: "#1a1410" }} />
                </div>
                <div className={`hero-line hero-d2 ${heroVisible ? "show" : ""}`}>
                  <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.62rem", letterSpacing: "0.4em", textTransform: "uppercase", color: "#7a6058", marginBottom: "1.5rem" }}>
                    Calin Formal — AW 2025
                  </p>
                </div>
                <div className={`hero-line hero-d3 ${heroVisible ? "show" : ""}`}>
                  <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(3.5rem,7vw,6.5rem)", lineHeight: "0.88", color: "#1a1410", marginBottom: "2.5rem", letterSpacing: "-0.01em" }}>
                    She<br />
                    <em style={{ fontWeight: 400, color: "#1a1410" }}>arrives.</em>
                  </h1>
                </div>
                <div className={`hero-line hero-d4 ${heroVisible ? "show" : ""}`}>
                  <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.82rem", color: "#4a3028", lineHeight: "1.95", maxWidth: "380px", marginBottom: "2.5rem", letterSpacing: "0.02em" }}>
                    Formal pieces crafted for the woman who doesn't need to announce herself.
                    Each Calin Formal piece is made to order — for you, and only you.
                  </p>
                  <a href="#collection" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#1a1410", borderBottom: "1px solid rgba(26,20,16,0.35)", paddingBottom: "3px", textDecoration: "none" }}>
                    Explore the Collection ↓
                  </a>
                </div>
              </div>

              {/* Right — two floating featured cards */}
              {activeCategory === "All" && featuredProducts.length >= 2 && (
                <div className={`hero-line hero-d3 ${heroVisible ? "show" : ""} hidden lg:grid grid-cols-2 gap-5`}>
                  {featuredProducts.map((p, i) => (
                    <div key={p.id} style={{ marginTop: i === 1 ? "3.5rem" : "0" }}>
                      <ProductCard product={p} featured />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-24" style={{ background: `linear-gradient(to bottom, transparent, ${BG})` }} />
        </section>

        {/* Ornament divider */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <div className="ornament-line">
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.7rem", color: "rgba(26,20,16,0.2)" }}>✦</span>
          </div>
        </div>

        {/* ── Collection header ── */}
        <section id="collection" className="max-w-screen-xl mx-auto px-6 lg:px-16 pt-14 pb-4">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.6rem", letterSpacing: "0.35em", textTransform: "uppercase", color: "#7a6058", marginBottom: "0.5rem" }}>
                The Collection
              </p>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(1.8rem,3vw,2.5rem)", color: "#1a1410", fontStyle: "italic" }}>
                Дresses
              </h2>
            </div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem", color: "#7a6058" }}>
              {filtered.length} pieces
            </p>
          </div>
        </section>

        {/* ── Filter & Sort ── */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 py-5 flex items-center justify-between flex-wrap gap-4">
          <div /> {/* No sub-filters — all pieces shown */}

          <div className="relative">
            <button className="flex items-center gap-2"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#1a1410", background: "none", border: "none", cursor: "pointer" }}
              onClick={() => setSortOpen(!sortOpen)}>
              Sort: {currentSortLabel}
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                style={{ transform: sortOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-8 z-20 py-2 border border-[#1a1410]/10"
                style={{ minWidth: "200px", background: BG, boxShadow: "0 8px 32px rgba(26,20,16,0.08)" }}>
                {SORT_OPTIONS.map(opt => (
                  <button key={opt.value} className="w-full text-left px-4 py-2.5 transition-colors"
                    style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem", letterSpacing: "0.08em", color: sortBy === opt.value ? "#1a1410" : "#7a6058", background: "none", border: "none", cursor: "pointer" }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(26,20,16,0.04)"}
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

        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <div className="h-px" style={{ background: "rgba(26,20,16,0.1)" }} />
        </div>

        {/* ── Product Grid ── */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 py-12">
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "1.5rem", color: "#7a6058", fontStyle: "italic" }}>
                No pieces found
              </p>
            </div>
          ) : (
            <>
              {filtered.length >= 3 && (
                <div key={"ed-" + activeCategory + sortBy} className="product-grid-enter grid lg:grid-cols-3 gap-6 mb-6">
                  <div className="lg:col-span-1" style={{ animationDelay: "0s" }}>
                    <ProductCard product={filtered[0]} featured />
                  </div>
                  <div className="lg:col-span-2 grid grid-cols-2 gap-6" style={{ alignContent: "start" }}>
                    {filtered.slice(1, 3).map((p, i) => (
                      <div key={p.id} style={{ animationDelay: `${(i + 1) * 0.1}s`, marginTop: i === 1 ? "4rem" : "0" }}>
                        <ProductCard product={p} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {filtered.length > 3 && (
                <div className="ornament-line my-14">
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.7rem", color: "rgba(26,20,16,0.2)", letterSpacing: "0.3em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                    Continue
                  </span>
                </div>
              )}

              {filtered.length > 3 && (
                <div key={"gr-" + activeCategory + sortBy} className="product-grid-enter grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {filtered.slice(3).map((p, i) => (
                    <div key={p.id} style={{ animationDelay: `${Math.min(i * 0.06, 0.4)}s` }}>
                      <ProductCard product={p} />
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        <div className="pb-24" />
      </div>
    </>
  );
}