const VALUES = [
    { title: "Pure Mongolian Cashmere", body: "Sourced directly from Mongolian herders across the vast steppe, our cashmere is among the finest in the world." },
    { title: "Crafted in Ulaanbaatar", body: "Every piece is handcrafted in our Ulaanbaatar atelier, where traditional techniques meet contemporary design." },
    { title: "Worn by Modern Women", body: "Designed for the confident, discerning woman who moves between boardroom and horizon without compromise." },
  ];
  
  export default function BrandValues() {
    return (
      <section className="bg-[#1a1410] py-20 lg:py-28 relative overflow-hidden">
        {/* Subtle geometric background pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #c8b89a 0px, #c8b89a 1px, transparent 0px, transparent 50%)`,
            backgroundSize: "40px 40px",
          }}
        />
  
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center mb-16">
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#8c7b6b", marginBottom: "1rem" }}>
              Our Heritage
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.5rem, 5vw, 3.75rem)", color: "#f5f0e8", fontStyle: "italic" }}>
              The Calin Difference
            </h2>
          </div>
  
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {VALUES.map((val, i) => (
              <div key={i} className="text-center lg:text-left">
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "3rem", fontWeight: 300, color: "rgba(200,184,154,0.3)", marginBottom: "1rem" }}>
                  0{i + 1}
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "1.5rem", color: "#f5f0e8", marginBottom: "1rem" }}>
                  {val.title}
                </h3>
                <div className="w-8 h-px bg-[#c8b89a] mb-4 mx-auto lg:mx-0" />
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.8rem", color: "rgba(200,184,154,0.7)", lineHeight: "1.8" }}>
                  {val.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }