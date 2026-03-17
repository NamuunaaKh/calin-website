import Link from "next/link";

const PRODUCTS = [
  { name: "Ölzii Cashmere Coat",   price: "₮485,000", category: "Outerwear",   color: "Ivory",      href: "/shop/calin-cashmere" },
  { name: "Steppe Knit Sweater",   price: "₮220,000", category: "Knitwear",    color: "Camel",      href: "/shop/calin-cashmere" },
  { name: "Nomad Wrap Dress",      price: "₮310,000", category: "Dresses",     color: "Terracotta", href: "/shop/calin-formal/dresses" },
  { name: "Heritage Scarf",        price: "₮95,000",  category: "Accessories", color: "Midnight",   href: "/shop/accessories" },
];

const BG = [
  ["#e8ddd0", "#d0bfaa"],
  ["#d4c4a8", "#b8a48a"],
  ["#c8b89a", "#b0a080"],
  ["#2a2018", "#1a1410"],
];

export default function FeaturedProducts() {
  return (
    <>
      <style>{`
        .prod-img { transition:transform 0.6s cubic-bezier(0.22,1,0.36,1); }
        .prod-card:hover .prod-img { transform:scale(1.04); }
        .quick-add { opacity:0; transform:translateY(6px); transition:opacity 0.25s,transform 0.25s; }
        .prod-card:hover .quick-add { opacity:1; transform:translateY(0); }
      `}</style>

      <section className="max-w-screen-xl mx-auto px-6 lg:px-12 pb-20 lg:pb-28">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.62rem", letterSpacing:"0.3em", textTransform:"uppercase", color:"#8c7b6b", marginBottom:"0.6rem" }}>
              The Edit
            </p>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontSize:"clamp(2rem,4vw,3rem)", color:"#1a1410" }}>
              Signature Pieces
            </h2>
          </div>
          <Link href="/shop/calin-cashmere" className="hidden lg:block"
            style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.65rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#1a1410", textDecoration:"none", borderBottom:"1px solid #1a1410", paddingBottom:"2px" }}>
            Shop All
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {PRODUCTS.map((p, i) => (
            <Link key={i} href={p.href} className="prod-card group block" style={{ textDecoration:"none" }}>
              <div className="relative overflow-hidden mb-4" style={{ aspectRatio:"3/4" }}>
                <div className="prod-img absolute inset-0 flex items-end justify-center pb-6"
                  style={{ background:`linear-gradient(160deg, ${BG[i][0]}, ${BG[i][1]})` }}>
                  <span style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.55rem", letterSpacing:"0.2em", textTransform:"uppercase", color: i===3 ? "rgba(200,184,154,0.35)" : "rgba(26,20,16,0.22)" }}>
                    {p.color}
                  </span>
                </div>
                <div className="quick-add absolute bottom-0 left-0 right-0 py-3 text-center"
                  style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.6rem", letterSpacing:"0.2em", textTransform:"uppercase", background:"rgba(26,20,16,0.88)", backdropFilter:"blur(4px)", color:"#f5f0e8" }}>
                  Quick Add
                </div>
              </div>
              <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.58rem", letterSpacing:"0.18em", textTransform:"uppercase", color:"#8c7b6b", marginBottom:"0.3rem" }}>
                {p.category}
              </p>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:400, fontSize:"1rem", color:"#1a1410", marginBottom:"0.25rem" }}>
                {p.name}
              </h3>
              <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.8rem", color:"#3d2b1f" }}>
                {p.price}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}