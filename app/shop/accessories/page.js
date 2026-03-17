"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";

// ── Products — one per category ──────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    name: "Cashmere Scarf",
    category: "Scarves & Wraps",
    price: 185000,
    material: "100% Cashmere",
    description: "Зөөлөн бүтэцтэй, олон аргаар өмсөж болох бороо. Уламжлалт нэхмэл аргаар бүтээгдсэн бөгөөд дулааныг хадгалахдаа маш үр дүнтэй.",
    sizes: ["One Size"],
    care: ["Hand Wash", "Dry Flat", "Store Folded"],
    colors: [
      { hex: "#1a1410", name: "Black",      images: ["/products/accessories/scarf-black.jpg"] },
      { hex: "#c8b89a", name: "Camel",      images: ["/products/accessories/scarf-camel.jpg"] },
      { hex: "#f5f0e8", name: "Ivory",      images: ["/products/accessories/scarf-ivory.jpg"] },
      { hex: "#8c7260", name: "Mocha",      images: ["/products/accessories/scarf-mocha.jpg"] },
    ],
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Cashmere Beanie",
    category: "Hats & Beanies",
    price: 125000,
    material: "100% Cashmere",
    description: "Энгийн бөгөөд дулаахан малгай. Хоёр давхар нэхмэлтэй бөгөөд маш зөөлөн.",
    sizes: ["One Size"],
    care: ["Hand Wash", "Dry Flat", "Store Folded"],
    colors: [
      { hex: "#1a1410", name: "Black",      images: ["/products/accessories/beanie-black.jpg"] },
      { hex: "#c8b89a", name: "Camel",      images: ["/products/accessories/beanie-camel.jpg"] },
      { hex: "#f5f0e8", name: "Ivory",      images: ["/products/accessories/beanie-ivory.jpg"] },
      { hex: "#5a6e7f", name: "Navy",       images: ["/products/accessories/beanie-navy.jpg"] },
    ],
    badge: null,
  },
  {
    id: 3,
    name: "Cashmere Gloves",
    category: "Gloves",
    price: 115000,
    material: "100% Cashmere",
    description: "Нимгэн бөгөөд дулаан бээлий. Гар утасны дэлгэцэд тохирсон хуруутай загвар.",
    sizes: ["S/M", "L/XL"],
    care: ["Hand Wash", "Dry Flat", "Store Folded"],
    colors: [
      { hex: "#1a1410", name: "Black",      images: ["/products/accessories/gloves-black.jpg"] },
      { hex: "#c8b89a", name: "Camel",      images: ["/products/accessories/gloves-camel.jpg"] },
      { hex: "#8c7260", name: "Mocha",      images: ["/products/accessories/gloves-mocha.jpg"] },
    ],
    badge: null,
  },
  {
    id: 4,
    name: "Cashmere Tote",
    category: "Bags",
    price: 285000,
    material: "100% Cashmere with leather handles",
    description: "Өдөр тутмын хэрэглээнд тохиромжтой, зөөлөн кашмир торбо. Арьсан бариултай, дотор халаастай.",
    sizes: ["One Size"],
    care: ["Dry Clean", "Store Folded"],
    colors: [
      { hex: "#1a1410", name: "Black",      images: ["/products/accessories/tote-black.jpg"] },
      { hex: "#c8b89a", name: "Camel",      images: ["/products/accessories/tote-camel.jpg"] },
    ],
    badge: "New",
  },
  {
    id: 5,
    name: "Cashmere Warmers",
    category: "Hand & Leg Warmers",
    price: 98000,
    material: "100% Cashmere",
    description: "Гар болон хөлний дулаалга. Уян хатан бөгөөд тав тухтай, өдөр тутмын хэрэглээнд тохиромжтой.",
    sizes: ["One Size"],
    care: ["Hand Wash", "Dry Flat", "Store Folded"],
    colors: [
      { hex: "#1a1410", name: "Black",      images: ["/products/accessories/warmers-black.jpg"] },
      { hex: "#f5f0e8", name: "Ivory",      images: ["/products/accessories/warmers-ivory.jpg"] },
      { hex: "#c8b89a", name: "Camel",      images: ["/products/accessories/warmers-camel.jpg"] },
    ],
    badge: null,
  },
  {
    id: 6,
    name: "Cashmere Headband",
    category: "Headbands",
    price: 85000,
    material: "100% Cashmere",
    description: "Уян хатан кашмир толгойн чимэг. Үс засахад эсвэл хүйтнээс хамгаалахад тохиромжтой.",
    sizes: ["One Size"],
    care: ["Hand Wash", "Dry Flat", "Store Folded"],
    colors: [
      { hex: "#1a1410", name: "Black",      images: ["/products/accessories/headband-black.jpg"] },
      { hex: "#c8b89a", name: "Camel",      images: ["/products/accessories/headband-camel.jpg"] },
      { hex: "#f5f0e8", name: "Ivory",      images: ["/products/accessories/headband-ivory.jpg"] },
      { hex: "#d4a0b0", name: "Blush",      images: ["/products/accessories/headband-blush.jpg"] },
    ],
    badge: null,
  },
];

// Placeholder gradients — warm cream tones
const GRADIENTS = [
  ["#e8ddd0", "#c8b89a"],
  ["#d4ccbf", "#b8ac9a"],
  ["#2a2018", "#1a1410"],
  ["#ddd5c8", "#c0b49a"],
  ["#e4dcd2", "#ccbcac"],
  ["#c8c0b4", "#b0a898"],
];

const CARE_ICONS = {
  "Hand Wash":  "〇",
  "Dry Flat":   "□",
  "Dry Clean":  "△",
  "Iron Low":   "◁",
  "Store Folded":"▽",
};

function toSlug(name) {
  return name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

function formatPrice(p) { return "₮" + p.toLocaleString(); }

function normalizeColors(colors) {
  return colors.map(c =>
    typeof c === "string" ? { hex: c, name: "", images: [] } : c
  );
}

// ── Product Card ──────────────────────────────────────────────
function ProductCard({ product }) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [hovered, setHovered] = useState(false);

  const colors = normalizeColors(product.colors);
  const currentColor = colors[selectedColor];
  const hasImage = currentColor.images?.length > 0;
  const bg = GRADIENTS[product.id % GRADIENTS.length];

  return (
    <Link
      href={`/shop/accessories/${toSlug(product.name)}`}
      className="block group cursor-pointer"
      style={{ textDecoration: "none" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden mb-4" style={{ aspectRatio: "3/4" }}>
        {hasImage ? (
          <Image
            src={currentColor.images[0]}
            alt={product.name} fill
            className="object-cover transition-transform duration-700"
            style={{ transform: hovered ? "scale(1.04)" : "scale(1)" }}
          />
        ) : (
          <div
            className="absolute inset-0 flex items-end pb-6 justify-center transition-transform duration-700"
            style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})`, transform: hovered ? "scale(1.04)" : "scale(1)" }}
          >
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontStyle: "italic", fontSize: "0.72rem", color: "rgba(26,20,16,0.25)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
              {product.category}
            </span>
          </div>
        )}

        {product.badge && (
          <div className="absolute top-3 left-3">
            <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.52rem", letterSpacing: "0.2em", textTransform: "uppercase", background: product.badge === "Bestseller" ? "#1a1410" : "#f5f0e8", color: product.badge === "Bestseller" ? "#f5f0e8" : "#1a1410", padding: "3px 9px" }}>
              {product.badge}
            </span>
          </div>
        )}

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
        {currentColor.name && (
          <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.6rem", color: "#8c7b6b", marginBottom: "3px" }}>{currentColor.name}</p>
        )}
        <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.78rem", color: "#1a1410" }}>
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}

// ── Product Detail View ───────────────────────────────────────
function ProductView({ slug }) {
  const product = PRODUCTS.find(p => toSlug(p.name) === slug);

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize]   = useState(null);
  const [addedToCart, setAddedToCart]     = useState(false);
  const [visible, setVisible]             = useState(false);

  useEffect(() => {
    setSelectedColor(0); setSelectedSize(null); setAddedToCart(false); setVisible(false);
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
          <Link href="/shop/accessories" style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.72rem", color: "#8c7b6b", letterSpacing: "0.15em", textTransform: "uppercase", textDecoration: "none" }}>
            ← Accessories руу буцах
          </Link>
        </div>
      </div>
    );
  }

  const colors = normalizeColors(product.colors);
  const currentColor = colors[selectedColor];
  const hasImage = currentColor.images?.length > 0;
  const bg = GRADIENTS[product.id % GRADIENTS.length];
  const related = PRODUCTS.filter(p => toSlug(p.name) !== slug).slice(0, 4);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Jost:wght@300;400;500&display=swap');
        .fade-up { opacity:0; transform:translateY(16px); transition:opacity 0.9s cubic-bezier(0.22,1,0.36,1),transform 0.9s cubic-bezier(0.22,1,0.36,1); }
        .fade-up.show { opacity:1; transform:translateY(0); }
        .d1{transition-delay:0.05s}.d2{transition-delay:0.15s}.d3{transition-delay:0.25s}.d4{transition-delay:0.35s}.d5{transition-delay:0.45s}
        .size-btn-a { font-family:'Jost',sans-serif; font-weight:400; font-size:0.72rem; letter-spacing:0.1em; border:1px solid rgba(200,184,154,0.5); background:transparent; color:#3d2b1f; padding:9px 18px; cursor:pointer; transition:all 0.2s; }
        .size-btn-a:hover { border-color:#1a1410; }
        .size-btn-a.active { background:#1a1410; color:#f5f0e8; border-color:#1a1410; }
        .color-dot-a { cursor:pointer; border-radius:50%; transition:transform 0.2s,box-shadow 0.2s; }
        .color-dot-a:hover { transform:scale(1.12); }
        .color-dot-a.active { box-shadow:0 0 0 2px #faf8f5,0 0 0 3.5px #1a1410; }
        .cart-btn-a { width:100%; background:#1a1410; color:#f5f0e8; font-family:'Jost',sans-serif; font-weight:400; font-size:0.65rem; letter-spacing:0.2em; text-transform:uppercase; padding:15px; border:none; cursor:pointer; transition:background 0.25s; }
        .cart-btn-a:hover { background:#3d2b1f; }
        .cart-btn-a.done { background:#4a6741; }
        .ig-btn-a { display:block; text-align:center; border:1px solid #1a1410; color:#1a1410; font-family:'Jost',sans-serif; font-weight:400; font-size:0.65rem; letter-spacing:0.2em; text-transform:uppercase; padding:14px; text-decoration:none; transition:all 0.25s; }
        .ig-btn-a:hover { background:#1a1410; color:#f5f0e8; }
        .related-a { transition:transform 0.35s cubic-bezier(0.22,1,0.36,1); }
        .related-a:hover { transform:translateY(-4px); }
        .related-a:hover .rimg-a { transform:scale(1.05); }
        .rimg-a { transition:transform 0.6s cubic-bezier(0.22,1,0.36,1); }
      `}</style>

      <div className="bg-[#faf8f5] min-h-screen">

        {/* Breadcrumb */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 pt-8">
          <div className={`fade-up d1 ${visible ? "show" : ""} flex items-center gap-2 flex-wrap`}
            style={{ fontFamily: "'Jost',sans-serif", fontWeight: 400, fontSize: "0.68rem", letterSpacing: "0.1em", color: "#6b5c4e" }}>
            <Link href="/" className="hover:text-[#1a1410] transition-colors">Нүүр</Link>
            <span>/</span>
            <Link href="/shop/accessories" className="hover:text-[#1a1410] transition-colors">Accessories</Link>
            <span>/</span>
            <span style={{ color: "#1a1410" }}>{product.name}</span>
          </div>
        </div>

        {/* Layout */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 pt-10 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20">

            {/* Image */}
            <div className={`fade-up d2 ${visible ? "show" : ""}`}>
              <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                {hasImage
                  ? <Image src={currentColor.images[0]} alt={product.name} fill className="object-cover" priority />
                  : <div className="absolute inset-0 flex items-end p-8" style={{ background: `linear-gradient(160deg, ${bg[0]}, ${bg[1]})` }}>
                      <p style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 300, fontStyle: "italic", fontSize: "0.7rem", color: "rgba(26,20,16,0.25)", letterSpacing: "0.15em" }}>
                        {product.name}
                      </p>
                    </div>
                }
                {product.badge && (
                  <div className="absolute top-4 left-4">
                    <span style={{ fontFamily: "'Jost',sans-serif", fontWeight: 400, fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase", background: product.badge === "Bestseller" ? "#1a1410" : "#f5f0e8", color: product.badge === "Bestseller" ? "#f5f0e8" : "#1a1410", padding: "4px 10px" }}>
                      {product.badge}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Details */}
            <div className="lg:sticky lg:top-8 space-y-6">

              <div className={`fade-up d2 ${visible ? "show" : ""}`}>
                <p style={{ fontFamily: "'Jost',sans-serif", fontWeight: 400, fontSize: "0.6rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#8c7b6b", marginBottom: "0.4rem" }}>
                  {product.category}
                </p>
                <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 400, fontSize: "clamp(1.8rem,3vw,2.6rem)", color: "#1a1410", lineHeight: "1.1", marginBottom: "0.75rem" }}>
                  {product.name}
                </h1>
                <span style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 400, fontSize: "1.4rem", color: "#1a1410" }}>
                  {formatPrice(product.price)}
                </span>
              </div>

              <div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} />

              {/* Colors */}
              <div className={`fade-up d3 ${visible ? "show" : ""}`}>
                <p style={{ fontFamily: "'Jost',sans-serif", fontWeight: 400, fontSize: "0.63rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#6b5c4e", marginBottom: "0.8rem" }}>
                  Өнгө — <span style={{ color: "#1a1410" }}>{currentColor.name}</span>
                </p>
                <div className="flex gap-3 flex-wrap">
                  {colors.map((c, i) => (
                    <button key={i} className={`color-dot-a ${selectedColor === i ? "active" : ""}`}
                      style={{ width: "26px", height: "26px", background: c.hex, border: "1px solid rgba(0,0,0,0.1)" }}
                      onClick={() => setSelectedColor(i)} title={c.name} />
                  ))}
                </div>
              </div>

              {/* Sizes */}
              {product.sizes?.length > 0 && product.sizes[0] !== "One Size" && (
                <div className={`fade-up d3 ${visible ? "show" : ""}`}>
                  <p style={{ fontFamily: "'Jost',sans-serif", fontWeight: 400, fontSize: "0.63rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#6b5c4e", marginBottom: "0.75rem" }}>
                    Хэмжээ {selectedSize && <span style={{ color: "#1a1410" }}>— {selectedSize}</span>}
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {product.sizes.map(s => (
                      <button key={s} className={`size-btn-a ${selectedSize === s ? "active" : ""}`}
                        onClick={() => setSelectedSize(s)}>{s}</button>
                    ))}
                  </div>
                </div>
              )}

              {/* CTAs */}
              <div className={`fade-up d4 ${visible ? "show" : ""} space-y-3`}>
                <button className={`cart-btn-a ${addedToCart ? "done" : ""}`}
                  onClick={() => { setAddedToCart(true); setTimeout(() => setAddedToCart(false), 2500); }}>
                  {addedToCart ? "✓  Сагсанд нэмэгдлээ" : "Сагсанд нэмэх"}
                </button>
                <a href="https://instagram.com/calin.ub" target="_blank" rel="noopener noreferrer" className="ig-btn-a">
                  Instagram-ээр захиалах — @calin.ub
                </a>
                <p style={{ fontFamily: "'Jost',sans-serif", fontWeight: 400, fontSize: "0.67rem", color: "#8c7b6b", lineHeight: "1.75", textAlign: "center" }}>
                  Made-to-order · Стандарт 7–10 өдөр
                </p>
              </div>

              <div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} />

              {/* Description */}
              <div className={`fade-up d4 ${visible ? "show" : ""}`}>
                <p style={{ fontFamily: "'Jost',sans-serif", fontWeight: 400, fontSize: "0.63rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#6b5c4e", marginBottom: "0.6rem" }}>Тайлбар</p>
                <p style={{ fontFamily: "'Jost',sans-serif", fontWeight: 400, fontSize: "0.86rem", color: "#3d2b1f", lineHeight: "1.95" }}>{product.description}</p>
              </div>

              {/* Material */}
              <div className={`fade-up d4 ${visible ? "show" : ""}`}>
                <p style={{ fontFamily: "'Jost',sans-serif", fontWeight: 400, fontSize: "0.63rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#6b5c4e", marginBottom: "0.4rem" }}>Материал</p>
                <p style={{ fontFamily: "'Jost',sans-serif", fontWeight: 400, fontSize: "0.86rem", color: "#3d2b1f" }}>{product.material}</p>
              </div>

              {/* Care */}
              <div className={`fade-up d5 ${visible ? "show" : ""}`}>
                <p style={{ fontFamily: "'Jost',sans-serif", fontWeight: 400, fontSize: "0.63rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#6b5c4e", marginBottom: "0.8rem" }}>Арчлал</p>
                <div className="flex gap-6 flex-wrap">
                  {product.care.map(c => (
                    <div key={c} className="flex flex-col items-center gap-1">
                      <span style={{ fontSize: "1.1rem", color: "#8c7b6b", lineHeight: 1 }}>{CARE_ICONS[c] || "○"}</span>
                      <span style={{ fontFamily: "'Jost',sans-serif", fontWeight: 400, fontSize: "0.56rem", color: "#8c7b6b", textAlign: "center", maxWidth: "58px", lineHeight: "1.4" }}>{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} />
        </div>

        {/* Related */}
        <section className="max-w-screen-xl mx-auto px-6 lg:px-16 py-16 pb-24">
          <div className="flex items-center gap-4 mb-10">
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 400, fontSize: "1.5rem", color: "#1a1410", fontStyle: "italic", whiteSpace: "nowrap" }}>
              Бусад accessories
            </h2>
            <div className="flex-1 h-px" style={{ background: "rgba(200,184,154,0.35)" }} />
            <Link href="/shop/accessories" style={{ fontFamily: "'Jost',sans-serif", fontWeight: 400, fontSize: "0.62rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#6b5c4e", textDecoration: "none", whiteSpace: "nowrap", borderBottom: "1px solid rgba(200,184,154,0.5)" }}>
              Бүгдийг үзэх
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map(p => (
              <Link key={p.id} href={`/shop/accessories/${toSlug(p.name)}`} className="block related-a" style={{ textDecoration: "none" }}>
                <div className="relative overflow-hidden mb-3" style={{ aspectRatio: "3/4" }}>
                  {p.colors?.[0]?.images?.[0]
                    ? <Image src={p.colors[0].images[0]} alt={p.name} fill className="object-cover rimg-a" />
                    : <div className="rimg-a absolute inset-0" style={{ background: `linear-gradient(160deg, ${GRADIENTS[p.id % GRADIENTS.length][0]}, ${GRADIENTS[p.id % GRADIENTS.length][1]})` }} />
                  }
                </div>
                <p style={{ fontFamily: "'Jost',sans-serif", fontWeight: 400, fontSize: "0.58rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#8c7b6b", marginBottom: "0.2rem" }}>{p.category}</p>
                <p style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 400, fontSize: "1rem", color: "#1a1410", marginBottom: "0.2rem" }}>{p.name}</p>
                <p style={{ fontFamily: "'Jost',sans-serif", fontWeight: 400, fontSize: "0.78rem", color: "#6b5c4e" }}>{formatPrice(p.price)}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

// ── Collection Page ───────────────────────────────────────────
function CollectionPage() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Jost:wght@300;400;500&display=swap');
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .acc-fade { animation: fadeUp 0.6s ease both; }
      `}</style>

      <div className="bg-[#faf8f5] min-h-screen">

        {/* Header */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 pt-12 pb-0">
          <div className="flex items-center gap-2 mb-8"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.72rem", letterSpacing: "0.1em", color: "#6b5c4e" }}>
            <Link href="/" className="hover:text-[#1a1410] transition-colors">Нүүр</Link>
            <span>/</span>
            <span style={{ color: "#1a1410" }}>Accessories</span>
          </div>

          <div className="mb-10">
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "#8c7b6b", marginBottom: "0.75rem" }}>
              100% Cashmere
            </p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#1a1410", lineHeight: "1", marginBottom: "1.25rem" }}>
              Accessories
            </h1>
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.85rem", color: "#3d2b1f", lineHeight: "1.9", maxWidth: "480px" }}>
              Бүх аксессуар 100% кашмираар хийгдсэн. Made-to-order.
            </p>
          </div>

          <div className="flex items-center justify-between pb-5">
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem", color: "#8c7b6b" }}>
              {PRODUCTS.length} pieces
            </p>
          </div>

          <div className="h-px" style={{ background: "rgba(200,184,154,0.4)" }} />
        </div>

        {/* Grid */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 py-12 pb-28">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {PRODUCTS.map((product, i) => (
              <div key={product.id} className="acc-fade" style={{ animationDelay: `${i * 0.07}s` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}

// ── Router ────────────────────────────────────────────────────
export default function AccessoriesPage() {
  const params = useParams();
  const slug = params?.slug
    ? (Array.isArray(params.slug) ? params.slug[0] : params.slug)
    : null;

  const isProduct = slug && PRODUCTS.some(p => toSlug(p.name) === slug);
  if (isProduct) return <ProductView slug={slug} />;

  return <CollectionPage />;
}