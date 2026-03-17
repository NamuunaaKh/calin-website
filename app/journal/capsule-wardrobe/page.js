"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function CapsuleWardrobeArticle() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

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
        .d3 { transition-delay: 0.5s; }

        .article-body p {
          font-family: 'Jost', sans-serif;
          font-weight: 400;
          font-size: 0.92rem;
          color: #3d2b1f;
          line-height: 2;
          margin-bottom: 1.25rem;
        }
        .article-body h3 {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 500;
          font-size: 1.4rem;
          color: #1a1410;
          margin-top: 2.5rem;
          margin-bottom: 0.75rem;
          font-style: italic;
        }
        .article-body blockquote {
          border-left: 2px solid #c8b89a;
          padding-left: 1.5rem;
          margin: 2rem 0;
        }
        .article-body blockquote p {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.2rem;
          font-style: italic;
          color: #1a1410;
          font-weight: 400;
        }
      `}</style>

      <div className="bg-[#faf8f5] min-h-screen">

        {/* ── Hero Cover ── */}
        <div
          className="relative w-full flex items-end"
          style={{
            minHeight: "55vh",
            background: "linear-gradient(160deg, #2e1a0a, #8c7260)",
          }}
        >
          {/*
            TO ADD COVER IMAGE:
            Add backgroundImage style and overlay div as needed.
            Placeholder: /public/journal/capsule-wardrobe-cover.jpg
          */}
          <div className="relative z-10 max-w-screen-lg mx-auto px-6 lg:px-12 pb-14 w-full">
            <div className={`fade-up d1 ${visible ? "show" : ""} flex items-center gap-2 mb-8`}
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem", letterSpacing: "0.1em", color: "rgba(245,240,232,0.5)" }}>
              <Link href="/" className="hover:text-[#f5f0e8] transition-colors">Нүүр</Link>
              <span>/</span>
              <Link href="/journal" className="hover:text-[#f5f0e8] transition-colors">Журнал</Link>
              <span>/</span>
              <span style={{ color: "rgba(245,240,232,0.8)" }}>Capsule wardrobe</span>
            </div>

            <div className={`fade-up d2 ${visible ? "show" : ""} flex items-center gap-3 mb-5`}>
              <span style={{
                fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.58rem",
                letterSpacing: "0.2em", textTransform: "uppercase",
                background: "rgba(200,184,154,0.9)", color: "#1a1410", padding: "3px 10px",
              }}>
                Загвар
              </span>
              <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem", color: "rgba(245,240,232,0.5)" }}>
                6 минут уншина
              </span>
            </div>

            <div className={`fade-up d3 ${visible ? "show" : ""}`}>
              <h1 style={{
                fontFamily: "'Cormorant Garamond', serif", fontWeight: 400,
                fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#f5f0e8",
                lineHeight: "1.15", maxWidth: "640px",
              }}>
                Capsule wardrobe хэрхэн бүрдүүлэх вэ?
              </h1>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.85rem", color: "rgba(245,240,232,0.6)", marginTop: "1rem", maxWidth: "500px", lineHeight: "1.8" }}>
                Цөөн ч боловч өндөр чанартай хувцасаар бүх өдрийг хамрах урлаг
              </p>
            </div>
          </div>
        </div>

        {/* ── Article Body ── */}
        <div className="max-w-screen-lg mx-auto px-6 lg:px-12 py-16">
          <div className="grid lg:grid-cols-4 gap-16">

            {/* Sidebar */}
            <aside className="hidden lg:block lg:col-span-1">
              <div className="sticky top-8 space-y-6">
                <div>
                  <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500, fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#8c7b6b", marginBottom: "1rem" }}>
                    Агуулга
                  </p>
                  {[
                    "Capsule wardrobe гэж юу вэ?",
                    "Яагаад хэрэгтэй вэ?",
                    "Өнгөний палитр",
                    "Үндсэн хувцаснууд",
                    "Calin-ийн зөвлөмж",
                    "Эхлэх алхамууд",
                  ].map((item) => (
                    <p key={item} style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.72rem", color: "#6b5c4e", lineHeight: "2.2", cursor: "pointer" }}
                      className="hover:text-[#1a1410] transition-colors">
                      {item}
                    </p>
                  ))}
                </div>
                <div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} />
                <Link href="/shop/calin-daily" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#1a1410", borderBottom: "1px solid rgba(26,20,16,0.25)", paddingBottom: "2px", textDecoration: "none", display: "inline-block" }}>
                  Calin Daily →
                </Link>
              </div>
            </aside>

            {/* Main content */}
            <div className="lg:col-span-3 article-body">

              <p>
                Өглөө босоод "юу өмсөх вэ?" гэж цаг алдаж байна уу? Шүүгээ дүүрэн хувцастай
                байсан ч өмсөх юм олдохгүй мэт санагдаж байна уу? Энэ нь маш нийтлэг асуудал —
                шийдэл нь хувцас нэмэх биш, харин зөв хувцсыг сонгох явдал юм.
              </p>

              <p>
                Capsule wardrobe бол тэр шийдэл.
              </p>

              <h3>Capsule wardrobe гэж юу вэ?</h3>
              <p>
                Capsule wardrobe нь цөөн тооны, гэхдээ <strong>бие биетэйгээ нийцдэг
                өндөр чанартай хувцаснуудын цуглуулга</strong> юм. Ихэвчлэн 25–40 ширхэг
                хувцасаас бүрдэх бөгөөд эдгээрийг хооронд нь ямар ч хослол хийж болдог.
              </p>
              <p>
                Энэ ойлголтыг 1970-аад онд дизайнер Susie Faux анх дэвшүүлсэн. Үзэл санаа нь
                энгийн: бага байх нь илүү — чанарт анхаарч, хэмжээгээ багасгах.
              </p>

              <blockquote>
                <p>"Шүүгээндээ байгаа зүйлсийн 80%-ийг хэзээ ч өмсдөггүй бол шүүгээний 20% л ажиллаж байна гэсэн үг."</p>
              </blockquote>

              <h3>Яагаад capsule wardrobe хэрэгтэй вэ?</h3>
              <p>
                <strong>Цаг хэмнэдэг:</strong> Өглөө бүр юу өмсөхөө шийдэхэд зарцуулах цаг эрс буурна.
                Бүх хувцас хоорондоо нийцдэг тул "яаж хослуулах вэ" гэж бодох шаардлагагүй.
              </p>
              <p>
                <strong>Мөнгө хэмнэдэг:</strong> Богино хугацааны trendy хувцас дахин дахин
                худалдан авахын оронд удаан эдэлгээтэй чанарт хувцасанд нэг удаа хөрөнгө оруулна.
              </p>
              <p>
                <strong>Байгальд ээлтэй:</strong> Fast fashion бол дэлхийн 2-р том забруулагч.
                Бага хувцас, илүү удаан эдэлгээ нь sustainability-д томоохон хувь нэмэр оруулдаг.
              </p>
              <p>
                <strong>Өөрийн стиль тодорхойлогддог:</strong> Capsule wardrobe бүрдүүлэх явцад
                та өөртөө юу таарахыг илүү гүнзгий ойлгож, тогтвортой стилийн ухамсар
                төлөвшдөг.
              </p>

              <h3>Өнгөний палитр сонгох</h3>
              <p>
                Capsule wardrobe-ийн гол нууц нь өнгөний уялдаа. Бие биетэйгээ нийцдэг
                өнгүүдийг сонговол дурын хослол хийж болно.
              </p>
              <p>
                <strong>Үндсэн өнгүүд (60%):</strong> Хар, цагаан, хаки, тэмээн ноос, саарал.
                Эдгээр нь бусад бүх өнгөтэй нийцдэг "тулгуур" өнгүүд.
              </p>
              <p>
                <strong>Нейтрал өнгүүд (30%):</strong> Camel, ivory, taupe, тоос саарал.
                Гэрэлтүүлэг, гүнийг нэмнэ.
              </p>
              <p>
                <strong>Акцент өнгүүд (10%):</strong> Таны хувийн дуртай нэг эсвэл хоёр өнгө.
                Тэр өнгийг ашигладаг хувцас цөөн байх тул харагдахуйц, онцлог болдог.
              </p>

              <h3>Capsule wardrobe-ийн үндсэн хувцаснууд</h3>
              <p>
                Дор дурдсан хувцаснууд нь сонгодог capsule wardrobe-ийн суурь болдог.
                Чанарт хувцас сонгохдоо материалд онцгой анхаарал тавих нь зүйтэй.
              </p>

              {/* Checklist-style items */}
              {[
                { cat: "Дээд хувцас", items: ["Цагаан цэмцгэр цамц", "Кашмир свитер (2–3 өнгө)", "Сонгодог блейзер", "Энгийн торго эсвэл даавуу блуз"] },
                { cat: "Доод хувцас", items: ["Сонгодог өндөр талст өмд", "Тэгш тайрсан широн хөл өмд", "Midi урт юбка", "Тэмээн ноосон эсвэл хар оймс"] },
                { cat: "Гадуур хувцас", items: ["Сонгодог кашмир пальто", "Тренч пальто"] },
                { cat: "Хослол", items: ["Кашмир кардиган", "Энгийн нэхмэл даашинз"] },
              ].map(({ cat, items }) => (
                <div key={cat} className="mb-6">
                  <p style={{ fontWeight: 500, color: "#1a1410", marginBottom: "0.5rem" }}>{cat}</p>
                  {items.map(item => (
                    <div key={item} className="flex items-start gap-3 mb-1">
                      <span style={{ color: "#c8b89a", marginTop: "0.15rem", flexShrink: 0 }}>✦</span>
                      <p style={{ margin: 0 }}>{item}</p>
                    </div>
                  ))}
                </div>
              ))}

              <h3>Calin-ийн зөвлөмж</h3>
              <p>
                Бидний үүсгэн байгуулагч өөрөө capsule wardrobe-ийн итгэлтэй дагалдагч.
                Тэрээр хувцас авахдаа дандаа нэг асуулт тавьдаг:
                <em style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem" }}> "Энэ хувцас надад байгаа хувцасны дор хаяж 3 өөр хувцастай нийцэх үү?"</em>
              </p>
              <p>
                Хэрэв хариулт "тийм" бол авна. Хэрэв "үгүй" бол — хичнээн гоё байсан ч
                тавьж орхино. Энэ энгийн дүрэм хэрэгцээгүй худалдан авалтыг эрс багасгадаг.
              </p>
              <p>
                Calin-ийн Calin Daily цуглуулга нь яг энэ зарчим дээр бүтээгдсэн —
                хоорондоо нийцдэг, олон арга хослуулж болох хувцаснуудын систем.
              </p>

              <h3>Хаанаас эхлэх вэ?</h3>
              <p>
                <strong>1. Шүүгэнийхэ задла:</strong> Бүх хувцасаа гарга. Сүүлийн нэг жилд
                өмссөн зүйлсийг тусад нь тавь. Өмсөөгүй зүйлсийг хандивла эсвэл зарж болно.
              </p>
              <p>
                <strong>2. Дутагдлаа тодорхойл:</strong> Үлдсэн хувцасандаа дутаж байгаа
                "тулгуур" хувцасыг тэмдэглэ.
              </p>
              <p>
                <strong>3. Жагсаалт гарга:</strong> Авах хувцасны жагсаалт гарга —
                гэхдээ дахиад олон биш, дутаж байгааг л нөхөх.
              </p>
              <p>
                <strong>4. Чанарт хөрөнгө оруул:</strong> Жагсаалтдаа байгаа хувцасыг авахдаа
                хамгийн сайн чанарыг сонго. Нэг удаа авсан чанарт хувцас олон жил эдэлнэ.
              </p>

              <div className="mt-10 p-7 border border-[#c8b89a]/40" style={{ background: "rgba(200,184,154,0.07)" }}>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.1rem", color: "#1a1410", marginBottom: "0.75rem" }}>
                  Эцсийн бодол
                </p>
                <p style={{ margin: 0 }}>
                  Capsule wardrobe бол хязгаарлалт биш — энэ бол эрх чөлөө. Юу өмсөхөө
                  бодоход биш, өмсч буй хувцасаа эдэлж таашаахад цагаа зарцуулах боломж.
                  Эхлэхэд бага ч гэсэн, зөв хувцасаар эхэл.
                </p>
              </div>

              {/* Article footer */}
              <div className="mt-12 pt-8 border-t border-[#c8b89a]/30 flex items-center justify-between flex-wrap gap-4">
                <Link href="/journal" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#6b5c4e", textDecoration: "none" }}>
                  ← Журнал руу буцах
                </Link>
                <Link href="/shop/calin-daily" style={{
                  fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem",
                  letterSpacing: "0.2em", textTransform: "uppercase",
                  background: "#1a1410", color: "#f5f0e8",
                  padding: "12px 24px", textDecoration: "none",
                }}>
                  Calin Daily үзэх
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}