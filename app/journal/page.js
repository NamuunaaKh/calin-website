"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const ARTICLES = [
  {
    slug: "cashmere-care",
    type: "article",
    title: "Кашмир хувцасаа хэрхэн арчлах вэ?",
    subtitle: "Зөв арчлалтай кашмир насан туршид таныг дагалдана",
    category: "Арчлал",
    readTime: "4 минут",
    date: "2025 оны 11-р сар",
    featured: true,
    gradient: ["#1a1a2e", "#3d2b1f"],
    placeholder: "/journal/cashmere-care-cover.jpg",
  },
  {
    slug: "capsule-wardrobe",
    type: "article",
    title: "Capsule wardrobe хэрхэн бүрдүүлэх вэ?",
    subtitle: "Цөөн ч боловч өндөр чанартай хувцасаар бүх өдрийг хамрах урлаг",
    category: "Загвар",
    readTime: "6 минут",
    date: "2025 оны 12-р сар",
    featured: false,
    gradient: ["#2e1a0a", "#8c7260"],
    placeholder: "/journal/capsule-wardrobe-cover.jpg",
  },
  {
    slug: null,
    type: "instagram",
    embedUrl: "https://www.instagram.com/p/DVSkNWZjRuX/embed",
    permalink: "https://www.instagram.com/p/DVSkNWZjRuX/",
    title: "Calin Ulaanbaatar — Instagram",
    category: "Тэмдэглэл",
    date: null,
    featured: false,
  },
];

export default function JournalPage() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Load Instagram embed script
  useEffect(() => {
    if (document.getElementById("ig-embed-script")) return;
    const script = document.createElement("script");
    script.id = "ig-embed-script";
    script.src = "//www.instagram.com/embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      const existing = document.getElementById("ig-embed-script");
      if (existing) existing.remove();
    };
  }, []);

  const featured = ARTICLES.find(a => a.featured);
  const rest = ARTICLES.filter(a => !a.featured);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Jost:wght@300;400;500&display=swap');

        .fade-up {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 1s cubic-bezier(0.22,1,0.36,1), transform 1s cubic-bezier(0.22,1,0.36,1);
        }
        .fade-up.show { opacity: 1; transform: translateY(0); }
        .d1 { transition-delay: 0.1s; }
        .d2 { transition-delay: 0.3s; }

        .featured-card:hover .featured-img { transform: scale(1.03); }
        .featured-img { transition: transform 0.8s cubic-bezier(0.22,1,0.36,1); }

        .article-card { transition: transform 0.4s cubic-bezier(0.22,1,0.36,1); }
        .article-card:hover { transform: translateY(-4px); }
        .article-card:hover .card-img { transform: scale(1.04); }
        .card-img { transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }

        /* Instagram embed overrides — constrain & clean up */
        .ig-card-wrap .instagram-media {
          margin: 0 !important;
          min-width: unset !important;
          max-width: 100% !important;
          width: 100% !important;
          box-shadow: none !important;
          border: none !important;
          border-radius: 0 !important;
        }
      `}</style>

      <div className="bg-[#faf8f5] min-h-screen">

        {/* ── Header ── */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 pt-12 pb-0">
          <div className={`fade-up d1 ${visible ? "show" : ""} flex items-center gap-2 mb-8`}
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.72rem", letterSpacing: "0.1em", color: "#6b5c4e" }}>
            <Link href="/" className="hover:text-[#1a1410] transition-colors">Нүүр</Link>
            <span>/</span>
            <span style={{ color: "#1a1410" }}>Журнал</span>
          </div>

          <div className={`fade-up d2 ${visible ? "show" : ""} flex items-end justify-between mb-12 flex-wrap gap-4`}>
            <div>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem", letterSpacing: "0.35em", textTransform: "uppercase", color: "#8c7b6b", marginBottom: "0.75rem" }}>
                Мэдлэг · Урам · Загвар
              </p>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.8rem, 6vw, 4.5rem)", color: "#1a1410", lineHeight: "1" }}>
                Журнал
              </h1>
            </div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.72rem", color: "#8c7b6b" }}>
              {ARTICLES.length} нийтлэл
            </p>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-[#c8b89a] to-transparent" />
        </div>

        {/* ── Featured Article ── */}
        {featured && (
          <div className="max-w-screen-xl mx-auto px-6 lg:px-16 pt-12 pb-6">
            <div className="flex items-center gap-4 mb-7">
              <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#8c7b6b", whiteSpace: "nowrap" }}>
                Онцлох нийтлэл
              </span>
              <div className="flex-1 h-px" style={{ background: "rgba(200,184,154,0.4)" }} />
            </div>

            <Link href={`/journal/${featured.slug}`} className="block featured-card" style={{ textDecoration: "none" }}>
              <div className="relative overflow-hidden w-full" style={{ aspectRatio: "21/9", minHeight: "300px" }}>
                <div
                  className="featured-img absolute inset-0 flex items-center justify-center"
                  style={{ background: `linear-gradient(160deg, ${featured.gradient[0]}, ${featured.gradient[1]})` }}
                >
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontStyle: "italic", fontSize: "0.75rem", color: "rgba(245,240,232,0.15)", letterSpacing: "0.2em" }}>
                    {featured.placeholder}
                  </p>
                </div>
                <div className="absolute top-6 left-8 flex items-center gap-3">
                  <span style={{
                    fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.58rem",
                    letterSpacing: "0.2em", textTransform: "uppercase",
                    background: "rgba(245,240,232,0.95)", color: "#1a1410", padding: "4px 12px",
                  }}>
                    {featured.category}
                  </span>
                  <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem", color: "rgba(245,240,232,0.65)" }}>
                    {featured.readTime} уншина
                  </span>
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-8 pt-7 pb-8 border-b border-[#c8b89a]/25 items-end">
                <div className="lg:col-span-2">
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", color: "#1a1410", lineHeight: "1.15", marginBottom: "0.75rem" }}>
                    {featured.title}
                  </h2>
                  <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.88rem", color: "#3d2b1f", lineHeight: "1.9" }}>
                    {featured.subtitle}
                  </p>
                </div>
                <div className="flex flex-col items-start lg:items-end gap-4">
                  <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem", color: "#8c7b6b" }}>
                    {featured.date}
                  </p>
                  <span style={{
                    fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem",
                    letterSpacing: "0.2em", textTransform: "uppercase",
                    color: "#f5f0e8", background: "#1a1410",
                    padding: "12px 28px", display: "inline-block",
                  }}>
                    Унших →
                  </span>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* ── Other Articles & Instagram Cards ── */}
        {rest.length > 0 && (
          <div className="max-w-screen-xl mx-auto px-6 lg:px-16 py-12">
            <div className="flex items-center gap-4 mb-8">
              <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#8c7b6b", whiteSpace: "nowrap" }}>
                Бусад нийтлэлүүд
              </span>
              <div className="flex-1 h-px" style={{ background: "rgba(200,184,154,0.4)" }} />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {rest.map((article, i) => {

                // ── Instagram card ──
                if (article.type === "instagram") {
                  return (
                    <div key={i} className="flex flex-col">
                      {/* Category tag */}
                      <div className="flex items-center gap-3 mb-3">
                        <span style={{
                          fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.58rem",
                          letterSpacing: "0.2em", textTransform: "uppercase",
                          border: "1px solid rgba(200,184,154,0.6)", color: "#6b5c4e", padding: "3px 8px",
                        }}>
                          {article.category}
                        </span>
                        <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem", color: "#8c7b6b" }}>
                          @calin.ub
                        </span>
                      </div>

                      {/* Embed */}
                      <div className="ig-card-wrap flex-1 border border-[#c8b89a]/25 overflow-hidden">
                        <blockquote
                          className="instagram-media"
                          data-instgrm-captioned
                          data-instgrm-permalink={`${article.permalink}?utm_source=ig_embed&utm_campaign=loading`}
                          data-instgrm-version="14"
                          style={{
                            background: "#FFF",
                            border: "0",
                            borderRadius: "0",
                            boxShadow: "none",
                            margin: "0",
                            maxWidth: "100%",
                            minWidth: "0",
                            padding: "0",
                            width: "100%",
                          }}
                        />
                      </div>

                      {/* Link to Instagram */}
                      <a
                        href={article.permalink}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem",
                          letterSpacing: "0.15em", textTransform: "uppercase",
                          color: "#1a1410", borderBottom: "1px solid rgba(26,20,16,0.25)",
                          paddingBottom: "2px", textDecoration: "none",
                          display: "inline-block", marginTop: "1rem",
                        }}
                      >
                        Instagram-д үзэх →
                      </a>
                    </div>
                  );
                }

                // ── Regular article card ──
                return (
                  <Link key={article.slug} href={`/journal/${article.slug}`} className="block article-card" style={{ textDecoration: "none" }}>
                    <div className="relative overflow-hidden mb-5" style={{ aspectRatio: "3/2" }}>
                      <div
                        className="card-img absolute inset-0 flex items-end p-5"
                        style={{ background: `linear-gradient(160deg, ${article.gradient[0]}, ${article.gradient[1]})` }}
                      >
                        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontStyle: "italic", fontSize: "0.65rem", color: "rgba(245,240,232,0.2)", letterSpacing: "0.1em" }}>
                          {article.placeholder}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mb-3">
                      <span style={{
                        fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.58rem",
                        letterSpacing: "0.2em", textTransform: "uppercase",
                        border: "1px solid rgba(200,184,154,0.6)", color: "#6b5c4e", padding: "3px 8px",
                      }}>
                        {article.category}
                      </span>
                      <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem", color: "#8c7b6b" }}>
                        {article.readTime} уншина
                      </span>
                    </div>

                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.3rem", color: "#1a1410", lineHeight: "1.3", marginBottom: "0.5rem" }}>
                      {article.title}
                    </h3>
                    <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.8rem", color: "#6b5c4e", lineHeight: "1.8", marginBottom: "1rem" }}>
                      {article.subtitle}
                    </p>
                    <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#1a1410", borderBottom: "1px solid rgba(26,20,16,0.25)", paddingBottom: "2px" }}>
                      Унших →
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        <div className="pb-16" />
      </div>
    </>
  );
}