import Link from "next/link";

export default function CampaignBanner() {
  return (
    <>
      <section className="relative overflow-hidden" style={{ height:"55vh" }}>
        <div className="absolute inset-0" style={{ background:"linear-gradient(135deg, #8c7260 0%, #5a4535 100%)" }}>
          <div className="absolute" style={{ width:"40vw", height:"40vw", borderRadius:"50%", top:"-10vw", right:"-8vw", background:"rgba(255,248,240,0.08)" }} />
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8" style={{ zIndex:1 }}>
          <p style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.6rem", letterSpacing:"0.35em", textTransform:"uppercase", color:"rgba(200,184,154,0.7)", marginBottom:"1.25rem" }}>
            New Season
          </p>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontSize:"clamp(2.5rem,6vw,5.5rem)", color:"#f5f0e8", lineHeight:1.1, fontStyle:"italic", marginBottom:"2rem" }}>
            Dressed for<br />Every Horizon
          </h2>
          <Link href="/collections/the-muse"
            style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.62rem", letterSpacing:"0.22em", textTransform:"uppercase", color:"#f5f0e8", textDecoration:"none", border:"1px solid rgba(245,240,232,0.45)", padding:"14px 36px" }}>
            Shop the Collection
          </Link>
        </div>
      </section>

      {/* Divider into footer */}
      <div className="flex items-center gap-4 px-6 lg:px-16 max-w-screen-xl mx-auto py-16">
        <div className="flex-1 h-px" style={{ background:"rgba(200,184,154,0.4)" }} />
        <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1rem", color:"#c8b89a" }}>✦</span>
        <span style={{ fontFamily:"'Jost',sans-serif", fontWeight:300, fontSize:"0.55rem", letterSpacing:"0.3em", textTransform:"uppercase", color:"#8c7b6b" }}>Calin Ulaanbaatar</span>
        <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1rem", color:"#c8b89a" }}>✦</span>
        <div className="flex-1 h-px" style={{ background:"rgba(200,184,154,0.4)" }} />
      </div>
    </>
  );
}