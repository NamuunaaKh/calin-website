export default function MarqueeStrip() {
    return (
      <>
        <style>{`
          .marquee-track {
            display: flex;
            gap: 3rem;
            animation: marquee 28s linear infinite;
            white-space: nowrap;
          }
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
  
        <div className="bg-[#1a1410] text-[#c8b89a] py-3.5 overflow-hidden">
          <div
            className="marquee-track"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.3em" }}
          >
            {[...Array(8)].map((_, i) => (
              <span key={i} className="flex items-center gap-12">
                <span>PURE MONGOLIAN CASHMERE</span>
                <span style={{ color: "#8c7b6b" }}>✦</span>
                <span>CRAFTED IN ULAANBAATAR</span>
                <span style={{ color: "#8c7b6b" }}>✦</span>
                <span>MADE WITH LOVE</span>
                <span style={{ color: "#8c7b6b" }}>✦</span>
              </span>
            ))}
          </div>
        </div>
      </>
    );
  }