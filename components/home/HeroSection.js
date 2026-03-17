"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style>{`
        .hero-enter { opacity:0; transform:translateY(36px); transition:opacity 1.2s cubic-bezier(0.22,1,0.36,1),transform 1.2s cubic-bezier(0.22,1,0.36,1); }
        .hero-enter.show { opacity:1; transform:translateY(0); }
        .hero-d1{transition-delay:0.2s} .hero-d2{transition-delay:0.45s} .hero-d3{transition-delay:0.7s}
        .grain::before { content:''; position:absolute; inset:0; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E"); pointer-events:none; z-index:1; }
        .hero-cta { display:inline-block; font-family:'Jost',sans-serif; font-weight:300; font-size:0.68rem; letter-spacing:0.22em; text-transform:uppercase; color:#f5f0e8; text-decoration:none; border-bottom:1px solid rgba(245,240,232,0.45); padding-bottom:2px; transition:border-color 0.2s,color 0.2s; }
        .hero-cta:hover { border-color:rgba(245,240,232,0.9); }
        .hero-cta-ghost { display:inline-block; font-family:'Jost',sans-serif; font-weight:300; font-size:0.68rem; letter-spacing:0.22em; text-transform:uppercase; color:rgba(245,240,232,0.55); text-decoration:none; transition:color 0.2s; }
        .hero-cta-ghost:hover { color:#f5f0e8; }
      `}</style>

      <section className="relative grain overflow-hidden" style={{ height: "calc(100vh - 120px)" }}>
        <Image
          src="/nuur.jpg"
          alt="Hero background"
          fill
          priority
          className="object-cover"
        />        
          <div
            className="absolute inset-0"
          >
          <div className="absolute" style={{ width:"55vw", height:"55vw", borderRadius:"50%", top:"-18vw", right:"-12vw", background:"rgba(255,248,240,0.12)" }} />
          <div className="absolute" style={{ width:"28vw", height:"28vw", borderRadius:"50%", bottom:"8vh", left:"-6vw", background:"rgba(255,248,240,0.07)" }} />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0" style={{ background:"linear-gradient(to bottom, rgba(26,20,16,0.06) 0%, rgba(26,20,16,0.48) 100%)", zIndex:2 }} />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end pb-16 lg:pb-24 px-8 lg:px-20" style={{ zIndex:3 }}>

          <div className={`hero-enter hero-d3 ${visible ? "show" : ""} flex items-center gap-8`}>
            <Link href="/collections/the-muse" className="hero-cta">Explore Collection</Link>
            <Link href="/about" className="hero-cta-ghost">Our Story →</Link>
          </div>
        </div>
      </section>
    </>
  );
}