import Link from "next/link";

const COLLECTIONS = [
  { title: "The Muse",    subtitle: "Autumn / Winter 2025", tag: "New Arrival", bg: "bg-[#c8b89a]", textColor: "#1a1410", href: "/collections/the-muse", comingSoon: false },
  { title: "Coming Soon", subtitle: "Spring / Summer 2026",  tag: "Soon",        bg: "bg-[#8c7b6b]", textColor: "#f5f0e8", href: "#",                      comingSoon: true  },
  { title: "Coming Soon", subtitle: "Limited Edition",        tag: "Soon",        bg: "bg-[#5a6e7f]", textColor: "#f5f0e8", href: "#",                      comingSoon: true  },
];

export default function CollectionsGrid() {
  return (
    <>
      <style>{`
        .col-card { transition: transform 0.5s cubic-bezier(0.22,1,0.36,1); }
        .col-card:hover { transform: translateY(-6px); }
        .col-card .arrow-btn { opacity: 0; transition: opacity 0.3s; }
        .col-card:hover .arrow-btn { opacity: 1; }
      `}</style>

      <section className="max-w-screen-xl mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#8c7b6b", marginBottom: "0.75rem" }}>
              Curated for You
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2rem, 4vw, 3rem)", color: "#1a1410" }}>
              Collections
            </h2>
          </div>
          <Link
            href="/collections/the-muse"
            className="hidden lg:block hover:text-[#8c7b6b] hover:border-[#8c7b6b] transition-colors"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#1a1410", borderBottom: "1px solid #1a1410", paddingBottom: "2px", textDecoration: "none" }}
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Large card — The Muse */}
          <Link href={COLLECTIONS[0].href} className="col-card lg:col-span-2 relative overflow-hidden cursor-pointer block" style={{ aspectRatio: "16/10", textDecoration: "none" }}>
            <div className={`absolute inset-0 ${COLLECTIONS[0].bg}`}>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1410]/50 to-transparent" />
            </div>
            <div className="absolute top-6 left-6">
              <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", background: "rgba(245,240,232,0.9)", color: "#1a1410", padding: "0.375rem 0.75rem", display: "inline-block" }}>
                {COLLECTIONS[0].tag}
              </span>
            </div>
            <div className="absolute bottom-8 left-8">
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#c8b89a", marginBottom: "0.5rem" }}>
                {COLLECTIONS[0].subtitle}
              </p>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "2.25rem", color: "#f5f0e8", fontStyle: "italic" }}>
                {COLLECTIONS[0].title}
              </h3>
            </div>
            <div className="arrow-btn absolute bottom-8 right-8 w-10 h-10 border border-[#f5f0e8]/50 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f5f0e8" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </div>
          </Link>

          {/* Two small cards — Coming Soon */}
          <div className="flex flex-col gap-4">
            {COLLECTIONS.slice(1).map((col, i) => (
              <div key={i} className="col-card relative overflow-hidden flex-1 cursor-default" style={{ minHeight: "180px" }}>
                <div className={`absolute inset-0 ${col.bg}`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1410]/40 to-transparent" />
                </div>
                <div className="absolute top-4 left-4">
                  <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", background: "rgba(245,240,232,0.9)", color: "#1a1410", padding: "0.25rem 0.6rem", display: "inline-block" }}>
                    {col.tag}
                  </span>
                </div>
                <div className="absolute bottom-5 left-5">
                  <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#c8b89a", marginBottom: "0.25rem" }}>
                    {col.subtitle}
                  </p>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "1.5rem", color: col.textColor, fontStyle: "italic" }}>
                    {col.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ölzii divider */}
      <div className="flex items-center gap-4 px-6 lg:px-12 max-w-screen-xl mx-auto mb-20">
        <div className="flex-1 h-px bg-[#c8b89a]/40" />
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.25rem", color: "#c8b89a" }}>✦</div>
        <div style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#8c7b6b" }}>Calin Ulaanbaatar</div>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.25rem", color: "#c8b89a" }}>✦</div>
        <div className="flex-1 h-px bg-[#c8b89a]/40" />
      </div>
    </>
  );
}