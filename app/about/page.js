"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Jost:wght@300;400;500&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 1.2s cubic-bezier(0.22,1,0.36,1), transform 1.2s cubic-bezier(0.22,1,0.36,1);
        }
        .fade-up.show { opacity: 1; transform: translateY(0); }
        .d1 { transition-delay: 0.1s; }
        .d2 { transition-delay: 0.3s; }
        .d3 { transition-delay: 0.5s; }
        .d4 { transition-delay: 0.7s; }
        .d5 { transition-delay: 0.9s; }

        .photo-placeholder {
          background: linear-gradient(160deg, #e8ddd0, #c8b89a);
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding-bottom: 1.5rem;
        }
      `}</style>

      <div className="bg-[#faf8f5] min-h-screen">

        {/* ── Hero ── */}
        <section className="relative max-w-screen-xl mx-auto px-6 lg:px-16 pt-12 pb-20">

          {/* Breadcrumb */}
          <div className={`fade-up d1 ${visible ? "show" : ""} flex items-center gap-2 mb-12`}
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.72rem", letterSpacing: "0.1em", color: "#6b5c4e" }}>
            <Link href="/" className="hover:text-[#1a1410] transition-colors">Нүүр</Link>
            <span>/</span>
            <span style={{ color: "#1a1410" }}>Бидний тухай</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left — text */}
            <div>
              <div className={`fade-up d1 ${visible ? "show" : ""}`}>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem", letterSpacing: "0.35em", textTransform: "uppercase", color: "#8c7b6b", marginBottom: "1rem" }}>
                  Бидний тухай
                </p>
              </div>

              <div className={`fade-up d2 ${visible ? "show" : ""}`}>
                <h1 style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 400, fontSize: "clamp(2.8rem, 6vw, 5rem)",
                  lineHeight: "1.05", color: "#1a1410", marginBottom: "2rem",
                }}>
                  Чанар бол<br />
                  <em style={{ color: "#8c7b6b" }}>хамгийн сайн</em><br />
                  хөрөнгө оруулалт
                </h1>
              </div>

              <div className={`fade-up d3 ${visible ? "show" : ""}`}>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.92rem", color: "#3d2b1f", lineHeight: "2", maxWidth: "480px" }}>
                  Calin Ulaanbaatar нь залуу эмэгтэйчүүдэд зориулсан,
                  чанарт суурилсан Монгол брэнд юм. Бид хувцасыг зүгээр нэг
                  загвараар бус — материал, насжилт, арьс биед үзүүлэх нөлөөгөөр нь бодож бүтээдэг.
                </p>
              </div>
            </div>

            {/* Right — founder photo */}
            <div className={`fade-up d3 ${visible ? "show" : ""}`}>
              <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                {/*
                  TO ADD FOUNDER PHOTO:
                  Replace the div below with:
                  <Image src="/about-founder.jpg" alt="Calin Founder" fill className="object-cover" />
                */}
                <div className="photo-placeholder absolute inset-0">
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(26,20,16,0.3)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                    Founder
                  </span>
                </div>
              </div>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem", color: "#8c7b6b", letterSpacing: "0.1em", marginTop: "0.75rem", textAlign: "right" }}>
                /public/about-founder.jpg
              </p>
            </div>
          </div>
        </section>

        {/* Gold divider */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <div className="h-px bg-gradient-to-r from-transparent via-[#c8b89a] to-transparent" />
        </div>

        {/* ── Founding Story ── */}
        <section className="max-w-screen-lg mx-auto px-6 lg:px-12 py-20">
          <div className="grid lg:grid-cols-5 gap-16 items-start">

            {/* Sticky label */}
            <div className="lg:col-span-1">
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#8c7b6b", paddingTop: "0.5rem" }}>
                Үүсгэн<br />байгуулагч
              </p>
            </div>

            {/* Story text */}
            <div className="lg:col-span-4 space-y-6">
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontStyle: "italic", fontSize: "1.45rem", color: "#1a1410", lineHeight: "1.7" }}>
                "Би хувцас авахдаа өнгө, загвараас илүү материал болон насжилтыг харж авдаг."
              </p>

              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.88rem", color: "#3d2b1f", lineHeight: "2" }}>
                Тэрээр сүүлийн үед худалдан авч буй хувцаснууд нь ихэвчлэн 100% даавуу эсвэл 100% торго материалтай байдаг гэж ярьж байсан — учир нь чанартай материал нь арьсанд ээлтэй, бас урт хугацаанд эдэлгээ даадаг.
              </p>

              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.88rem", color: "#3d2b1f", lineHeight: "2" }}>
                Calin-ийг байгуулахдаа зорилго нь маш тодорхой байсан: залуу охидуудад
                <em style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", color: "#1a1410" }}> affordable </em>
                байхын зэрэгцээ удаан эдэлгээтэй хувцас санал болгох.
                Өнөөдөр зах зээл дээр маш хямд атлаа хүний биед сөрөг нөлөөтэй хувцас олон байдаг. Харин залуу үеийнхэн чанар, sustainability, мөн арьсанд үзүүлэх нөлөөг тэр бүр анзаарч, бүрэн ойлгож амжаагүй байх нь элбэг.
              </p>

              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.88rem", color: "#3d2b1f", lineHeight: "2" }}>
                Calin бол тэр ойлголтыг аажмаар өөрчлөх зорилготой.
                Зөв материал, зөв загвар — энэ хоёрын тэнцвэрийг хадгалж, залуу эмэгтэй бүрт хүртээмжтэй хүргэхийг зорьдог.
              </p>
            </div>
          </div>
        </section>

        {/* Gold divider */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} />
        </div>

        {/* ── Our Values ── */}
        <section className="max-w-screen-lg mx-auto px-6 lg:px-12 py-20">
          <div className="flex items-center gap-4 mb-14">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.7rem", color: "#1a1410", fontStyle: "italic", whiteSpace: "nowrap" }}>
              Бидний үнэт зүйлс
            </h2>
            <div className="flex-1 h-px" style={{ background: "rgba(200,184,154,0.4)" }} />
          </div>

          <div className="grid sm:grid-cols-3 gap-10">
            {[
              {
                n: "01",
                title: "Чанар",
                mongolian: "Чанар бол хамгийн сайн хөрөнгө оруулалт",
                desc: "Бид 100% байгалийн гаралтай материал ашигладаг. Манай загвар тус бүр удаан эдэлгээтэй, арьсанд ээлтэй байхаар бүтээгдсэн.",
              },
              {
                n: "02",
                title: "Sustainability",
                mongolian: "Байгальд хайртай загвар",
                desc: "Хямд, хортой хувцасны соёлоос татгалзаж, оронд нь удаан эдэлгээтэй, хариуцлагатайгаар үйлдвэрлэсэн хувцасыг сонгохыг уриалж байна.",
              },
              {
                n: "03",
                title: "Хүртээмж",
                mongolian: "Залуу охидуудад зориулсан",
                desc: "Чанар өндөртэй байх нь заавал үнэтэй байна гэсэн үг биш. Бид залуу эмэгтэйчүүдэд affordable байхын зэрэгцээ чанараа хадгалдаг.",
              },
            ].map(({ n, title, mongolian, desc }) => (
              <div key={n} className="relative">
                <span style={{
                  fontFamily: "'Cormorant Garamond', serif", fontWeight: 300,
                  fontSize: "3.5rem", color: "rgba(200,184,154,0.2)",
                  position: "absolute", top: "-1rem", left: "-0.5rem", lineHeight: 1,
                }}>
                  {n}
                </span>
                <div className="w-6 h-px mb-5 mt-8" style={{ background: "#c8b89a" }} />
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.2rem", color: "#1a1410", marginBottom: "0.3rem" }}>
                  {title}
                </h3>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontStyle: "italic", fontSize: "0.9rem", color: "#8c7b6b", marginBottom: "0.75rem" }}>
                  {mongolian}
                </p>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.82rem", color: "#3d2b1f", lineHeight: "1.9" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Gold divider */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} />
        </div>

        {/* ── Materials ── */}
        <section className="max-w-screen-lg mx-auto px-6 lg:px-12 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Fabric photo */}
            <div className="relative overflow-hidden order-2 lg:order-1" style={{ aspectRatio: "4/3" }}>
              {/*
                TO ADD FABRIC PHOTO:
                Replace the div below with:
                <Image src="/about-fabric.jpg" alt="Calin Cashmere Fabric" fill className="object-cover" />
              */}
              <div className="photo-placeholder absolute inset-0" style={{ background: "linear-gradient(160deg, #d4c4a8, #b8a48a)" }}>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(26,20,16,0.3)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                  Fabric / Material
                </span>
              </div>
            </div>

            {/* Text */}
            <div className="order-1 lg:order-2">
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem", letterSpacing: "0.35em", textTransform: "uppercase", color: "#8c7b6b", marginBottom: "1rem" }}>
                Бидний материал
              </p>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", color: "#1a1410", lineHeight: "1.1", marginBottom: "1.5rem" }}>
                Монголын уламжлал,<br />
                <em style={{ color: "#8c7b6b" }}>орчин үеийн загвар</em>
              </h2>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.88rem", color: "#3d2b1f", lineHeight: "2", marginBottom: "1.25rem" }}>
                Монгол кашмер дэлхийд тэргүүлэх чанартай. Манай Calin Cashmere цуглуулга нь
                Монголын эрс тэс уур амьсгалд өссөн ямааны дэлэнгээс гаргаж авсан
                100% ноолуураар бүтээгдсэн.
              </p>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.88rem", color: "#3d2b1f", lineHeight: "2", marginBottom: "1.25rem" }}>
                Calin Daily цуглуулга мөн байгалийн гаралтай даавуу ашигладаг.
              </p>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.88rem", color: "#3d2b1f", lineHeight: "2" }}>
                Бид материал сонгохдоо зөвхөн гадаад төрхийг бус арьс биед үзүүлэх нөлөө,
                байгальд ээлтэй байдал, насжилтыг голлон харгалздаг.
              </p>
            </div>
          </div>
        </section>

        {/* Gold divider */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-16">
          <div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} />
        </div>

        {/* ── Made to Order ── */}
        <section className="max-w-screen-lg mx-auto px-6 lg:px-12 py-20">
          <div className="grid lg:grid-cols-5 gap-16 items-start">
            <div className="lg:col-span-1">
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#8c7b6b", paddingTop: "0.5rem" }}>
                Үйлдвэрлэл
              </p>
            </div>
            <div className="lg:col-span-4 space-y-6">
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: "#1a1410", lineHeight: "1.2" }}>
                Made-to-order
              </h2>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.88rem", color: "#3d2b1f", lineHeight: "2" }}>
                Calin бол made-to-order брэнд. Таны захиалга баталгаажсаны дараа бид
                тухайн загварыг таны хэмжээ, өнгөнд тааруулан тусгайлан бүтээж эхэлдэг.
                Энэ нь зөвхөн чанарыг баталгаажуулаад зогсохгүй, илүүдэл үйлдвэрлэлийг багасгаж,
                байгальд хариуцлагатай хандах манай арга юм.
              </p>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.88rem", color: "#3d2b1f", lineHeight: "2" }}>
                Зарим үед бэлэн загварууд байдаг тул
                манай{" "}
                <Link href="/belen" style={{ color: "#1a1410", borderBottom: "1px solid rgba(200,184,154,0.6)", textDecoration: "none" }}>
                  Бэлэн хэсгийг
                </Link>{" "}
                үзэх эсвэл Instagram-аар холбогдон лавлаарай.
              </p>

              <div className="flex items-center gap-6 pt-4">
                <Link
                  href="/purchase-guide"
                  style={{
                    fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem",
                    letterSpacing: "0.2em", textTransform: "uppercase",
                    background: "#1a1410", color: "#f5f0e8",
                    padding: "13px 28px", textDecoration: "none", display: "inline-block",
                  }}
                >
                  Захиалгын заавар
                </Link>
                <a
                  href="https://instagram.com/calin.ub"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem",
                    letterSpacing: "0.2em", textTransform: "uppercase",
                    color: "#1a1410", borderBottom: "1px solid rgba(26,20,16,0.3)",
                    paddingBottom: "2px", textDecoration: "none",
                  }}
                >
                  @calin.ub
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Closing CTA ── */}
        <section className="max-w-screen-lg mx-auto px-6 lg:px-12 pb-24">
          <div className="p-12 text-center border border-[#c8b89a]/40"
            style={{ background: "rgba(200,184,154,0.07)" }}>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontStyle: "italic", fontSize: "clamp(1.4rem, 3vw, 2rem)", color: "#1a1410", lineHeight: "1.6", maxWidth: "560px", margin: "0 auto 1.5rem" }}>
              "Neg lag phrase"
            </p>
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.72rem", color: "#8c7b6b", letterSpacing: "0.15em", marginBottom: "2.5rem" }}>
              — Calin Ulaanbaatar
            </p>
            <Link
              href="/shop/calin-daily"
              style={{
                fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem",
                letterSpacing: "0.2em", textTransform: "uppercase",
                color: "#f5f0e8", background: "#1a1410",
                padding: "14px 32px", textDecoration: "none", display: "inline-block",
              }}
            >
              Цуглуулга үзэх
            </Link>
          </div>
        </section>

      </div>
    </>
  );
}