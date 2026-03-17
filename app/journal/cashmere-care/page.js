"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function CashmereCareArticle() {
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
            background: "linear-gradient(160deg, #1a1a2e, #3d2b1f)",
          }}
        >
          {/*
            TO ADD COVER IMAGE:
            Add to the div above: style={{ backgroundImage: "url('/journal/cashmere-care-cover.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}
            And add a dark overlay: <div className="absolute inset-0" style={{ background: "rgba(10,9,8,0.5)" }} />
          */}
          <div className="relative z-10 max-w-screen-lg mx-auto px-6 lg:px-12 pb-14 w-full">
            <div className={`fade-up d1 ${visible ? "show" : ""} flex items-center gap-2 mb-8`}
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem", letterSpacing: "0.1em", color: "rgba(245,240,232,0.5)" }}>
              <Link href="/" className="hover:text-[#f5f0e8] transition-colors">Нүүр</Link>
              <span>/</span>
              <Link href="/journal" className="hover:text-[#f5f0e8] transition-colors">Журнал</Link>
              <span>/</span>
              <span style={{ color: "rgba(245,240,232,0.8)" }}>Кашмир арчлал</span>
            </div>

            <div className={`fade-up d2 ${visible ? "show" : ""} flex items-center gap-3 mb-5`}>
              <span style={{
                fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.58rem",
                letterSpacing: "0.2em", textTransform: "uppercase",
                background: "rgba(200,184,154,0.9)", color: "#1a1410", padding: "3px 10px",
              }}>
                Арчлал
              </span>
              <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem", color: "rgba(245,240,232,0.5)" }}>
                4 минут уншина
              </span>
            </div>

            <div className={`fade-up d3 ${visible ? "show" : ""}`}>
              <h1 style={{
                fontFamily: "'Cormorant Garamond', serif", fontWeight: 400,
                fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#f5f0e8",
                lineHeight: "1.15", maxWidth: "640px",
              }}>
                Кашмир хувцасаа хэрхэн арчлах вэ?
              </h1>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.85rem", color: "rgba(245,240,232,0.6)", marginTop: "1rem", maxWidth: "480px", lineHeight: "1.8" }}>
                Зөв арчлалтай кашмир насан туршид таныг дагалдана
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
                    "Яагаад арчлал чухал вэ?",
                    "Угаах",
                    "Хатаах",
                    "Хадгалах",
                    "Пиллинг",
                    "Нийтлэг алдаа",
                  ].map((item) => (
                    <p key={item} style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.72rem", color: "#6b5c4e", lineHeight: "2.2", cursor: "pointer" }}
                      className="hover:text-[#1a1410] transition-colors">
                      {item}
                    </p>
                  ))}
                </div>
                <div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} />
                <Link href="/shop/calin-cashmere" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#1a1410", borderBottom: "1px solid rgba(26,20,16,0.25)", paddingBottom: "2px", textDecoration: "none", display: "inline-block" }}>
                  Кашмир цуглуулга →
                </Link>
              </div>
            </aside>

            {/* Main content */}
            <div className="lg:col-span-3 article-body">

              <p>
                Кашмир бол дэлхийн хамгийн үнэт байгалийн эслэгүүдийн нэг. Монгол кашмир нь
                ялангуяа өвлийн хүйтэнд дасан зохицсон ямааны дэлэнгээс гардаг тул онцгой зөөлөн,
                дулаан шинж чанартай. Гэвч энэ үнэт эслэг зөв арчлалгүйгээр хурдан хэлбэрээ
                алдаж, муудаж болдог.
              </p>

              <p>
                Calin-ийн кашмир хувцас таны урт хугацааны хөрөнгө оруулалт.
                Доорх зааврыг дагавал таны хувцас жил жилийн өнгөн дээрх зөөлөн байдлаа хадгалж,
                насан туршид таныг дагалдах болно.
              </p>

              <blockquote>
                <p>Зөв арчилсан кашмир хувцас 20, 30 жил эдэлж болно — энэ бол fashion-ийн хамгийн sustainable хандлага.</p>
              </blockquote>

              <h3>Яагаад арчлал ийм чухал вэ?</h3>
              <p>
                Кашмирийн эслэг нь нимгэн, байгалийн гаралтай тул буруу угаасан, хатаасан,
                хадгалсан тохиолдолд агших, хэлбэрээ алдах, ширших зэрэг гэмтэл амьдарч болзошгүй.
                Гэхдээ арчлал хэцүү биш — зөвхөн цөөн дүрмийг санах хэрэгтэй.
              </p>

              <h3>Угаах</h3>
              <p>
                Кашмирийг <strong>гараар угаах нь хамгийн найдвартай арга</strong>. Хүйтэн буюу
                дулаан ус (30°С-аас дээшгүй) ашиглаж, кашмирт зориулсан зөөлөн угаалгын нунтаг
                эсвэл шампунь хэрэглэнэ. Хэзээ ч нэг дор удаан дарж эсвэл эргүүлж, мушгиж болохгүй.
              </p>
              <p>
                Угаалгын машин хэрэглэх шаардлагатай бол <strong>wool/delicate горим</strong>-д,
                нэмэлт тор уутанд хийж угаана. Гэхдээ гараар угаах нь ерөнхийдөө илүү найдвартай.
              </p>
              <p>
                Угаасны дараа нэмэлт зөөлрүүлэгч хэрэглэж болно — энэ нь зөөлөн чанарыг
                сэргээхэд тусалдаг.
              </p>

              <h3>Хатаах</h3>
              <p>
                Угаасан кашмирийг <strong>хэзээ ч өлгөж хатаах хэрэггүй</strong> — чийгтэй үедээ
                хувцас суналт авч хэлбэрээ алддаг. Оронд нь цэвэр алчуурт ороож, илүү усыг
                шингээсний дараа хавтгай гадаргуу дээр дэлгэж хатаана.
              </p>
              <p>
                Нарны шууд тусгал болон халаагуурын дэргэд хатаахаас зайлсхийнэ —
                халуун нь эслэгийг гэмтээдэг. Агаар сайтай сүүдрийн газар хамгийн тохиромжтой.
              </p>

              <h3>Хадгалах</h3>
              <p>
                Кашмирийг <strong>заавал нугалж хадгална</strong> — ямар ч тохиолдолд өлгөж
                болохгүй, учир нь жин нь хэлбэрийг нь гажуудуулдаг. Цэвэр, хуурай газар,
                агаар нэвтэрдэг хөвөн уутанд хадгалах нь хамгийн тохиромжтой.
              </p>
              <p>
                Улирлын хооронд хадгалахад <strong>хидрийн навч (cedar) эсвэл лаванда</strong>
                хийж болно — эдгээр нь хорхой шавьжнаас хамгаалдаг. Хими найрлагатай үнэртэй
                бодис хэрэглэхээс зайлсхийнэ.
              </p>

              <h3>Пиллинг — санаа зовох хэрэггүй</h3>
              <p>
                Кашмир хувцас эхэндээ жижиг бөмбөлөгнүүд (пиллинг) үүсгэдэг — энэ нь
                <strong> доголдол биш, байгалийн үзэгдэл</strong>. Эслэгийн богино ширхэгүүд
                үрэлтийн улмаас нийлдэгтэй холбоотой.
              </p>
              <p>
                Кашмир өргөрүүр (cashmere comb) эсвэл зөөлөн fabric shaver ашиглан
                пиллингийг болгоомжтойгоор арилгана. Хэт хурц, тааруу зэрэглэлийн хайчлур
                ашиглахаас зайлсхийнэ.
              </p>

              <h3>Нийтлэг алдаанууд</h3>
              <p>
                <strong>Халуун усаар угаах:</strong> Агшилт үүсгэдэг хамгийн нийтлэг алдаа.
                Үргэлж хүйтэн эсвэл дулаан ус хэрэглэнэ.
              </p>
              <p>
                <strong>Өлгөж хатаах:</strong> Хувцасны хэлбэрийг гажуудуулдаг. Хавтгай
                гадаргуу дээр дэлгэж хатааж дасаарай.
              </p>
              <p>
                <strong>Хэт олон удаа угаах:</strong> Кашмирийг өдөр бүр угаах шаардлагагүй.
                Хэдэн удаа өмссөний дараа, эсвэл забдсан үед угаахад хангалттай.
              </p>
              <p>
                <strong>Парфум шууд цацах:</strong> Спиртийн найрлага нь эслэгийг гэмтээдэг.
                Парфумаа хувцас өмсөхөөс өмнө биедээ цацаарай.
              </p>

              <div className="mt-10 p-7 border border-[#c8b89a]/40" style={{ background: "rgba(200,184,154,0.07)" }}>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.1rem", color: "#1a1410", marginBottom: "0.75rem" }}>
                  Дүгнэлт
                </p>
                <p style={{ margin: 0 }}>
                  Кашмир арчлал ойлгоход хялбар — хүйтэн усаар гараар угаа, хавтгай дэлгэж хата,
                  нугалж хадгал. Эдгээр гурван дүрмийг санавал таны Calin кашмир хувцас
                  олон жилийн турш шинэ мэт харагдана.
                </p>
              </div>

              {/* Article footer */}
              <div className="mt-12 pt-8 border-t border-[#c8b89a]/30 flex items-center justify-between flex-wrap gap-4">
                <Link href="/journal" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#6b5c4e", textDecoration: "none" }}>
                  ← Журнал руу буцах
                </Link>
                <Link href="/shop/calin-cashmere" style={{
                  fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem",
                  letterSpacing: "0.2em", textTransform: "uppercase",
                  background: "#1a1410", color: "#f5f0e8",
                  padding: "12px 24px", textDecoration: "none",
                }}>
                  Кашмир цуглуулга үзэх
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}