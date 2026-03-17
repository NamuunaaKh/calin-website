"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const FAQS = [
  {
    q: "Үйлдвэрлэлийн хугацаа хэр удаан вэ?",
    a: "Calin Daily болон Calin Formal загварууд 7–10 ажлын өдөр, яаралтай захиалга 3–5 ажлын өдөрт хийгдэнэ. Calin Cashmere бүтээгдэхүүн 14–55 ажлын өдөр шаарддаг.",
  },
  {
    q: "Бэлэн загварууд байдаг уу?",
    a: "Тийм, Бэлэн цэснээс үзээрэй.",
  },
  {
    q: "Бүх аймаг руу хүргэдэг үү?",
    a: "Тийм! Монголын бүх аймаг, сумд руу хүргэлт хийдэг.",
  },
  {
    q: "Хэрхэн захиалга өгөх вэ?",
    a: "Одоогоор захиалгыг Instagram DM (@calin.ub)-ээр авдаг. Загварын нэр, хэмжээ, өнгийг илгээхэд бид цааш нь туслана.",
  },
  {
    q: "Ямар төлбөрийн аргыг хүлээн авдаг вэ?",
    a: "тоот дансанд төлбөрөө шилжүүлнэ.",
  },
  {
    q: "Олон бүтээгдэхүүн нэг дор захиалж болох уу?",
    a: "Болно! DM-ээр хүссэн бүх загваруудаа жагсаан бичвэл бид хамтад нь бэлдэнэ.",
  },
  {
    q: "Буцаалт, солилт хийж болох уу?",
    a: "Бүтээгдэхүүн хүлээн авснаас хойш 7 хоногийн дотор Instagram DM-ээр холбогдоно уу. Бүтээгдэхүүн өмсөгдөөгүй, угаагдаагүй, шошготой анхны байдалдаа байх ёстой. Тэмдэглэл: зарим бүтээгдэхүүн буцаалт, солилтад хамаарахгүй болохыг анхаарна уу.",
  },
];

const CARE_TIPS = [
  {
    icon: "✦",
    title: "Гараар угаах",
    desc: "Хүйтэн усанд зөөлөн угаалгын нунтгаар гараар угаана. Хэзээ ч мушгиж, эргүүлж болохгүй.",
  },
  {
    icon: "✦",
    title: "Хавтгай хатаах",
    desc: "Чийгтэй байхад хэлбэрийг нь засаж, хавтгай гадаргуу дээр дэлгэж хатаана. Нарны шууд тусгал, халаагуурын дэргэдээс зайлсхийнэ.",
  },
  {
    icon: "✦",
    title: "Нугалж хадгалах",
    desc: "Кашмерийг заавал нугалж хадгална, өлгөж болохгүй. Агаар нэвтэрдэг хөвөн уутанд хийж хадгалвал илүү сайн.",
  },
  {
    icon: "✦",
    title: "Пиллинг арилгах",
    desc: "Кашмер өргөрүүр эсвэл зөөлөн fabric shaver ашиглан пиллингийг болгоомжтойгоор арилгана. Пиллинг нь байгалийн үзэгдэл бөгөөд доголдол биш.",
  },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border-b cursor-pointer"
      style={{ borderColor: "rgba(200,184,154,0.4)" }}
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between py-5 gap-4">
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.1rem", color: "#1a1410", letterSpacing: "0.01em" }}>
          {q}
        </p>
        <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "1.2rem", color: "#8c7b6b", transform: open ? "rotate(45deg)" : "rotate(0deg)", transition: "transform 0.3s ease", flexShrink: 0 }}>
          +
        </span>
      </div>
      <div style={{ maxHeight: open ? "300px" : "0", overflow: "hidden", transition: "max-height 0.4s cubic-bezier(0.22,1,0.36,1)" }}>
        <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.88rem", color: "#3d2b1f", lineHeight: "1.9", paddingBottom: "1.5rem" }}>
          {a}
        </p>
      </div>
    </div>
  );
}

export default function PurchaseGuidePage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Jost:wght@300;400;500&display=swap');
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .section-fade { animation: fadeUp 0.7s ease both; }
        .step-number { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 3rem; color: rgba(200,184,154,0.3); line-height: 1; position: absolute; top: -0.5rem; left: -0.5rem; }
      `}</style>

      <div className="bg-[#faf8f5] min-h-screen">

        {/* ── Гарчиг ── */}
        <div className="max-w-screen-lg mx-auto px-6 lg:px-12 pt-12 pb-0">
          <div className="flex items-center gap-2 mb-8" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.72rem", letterSpacing: "0.1em", color: "#6b5c4e" }}>
            <Link href="/" className="hover:text-[#1a1410] transition-colors">Нүүр</Link>
            <span>/</span>
            <span style={{ color: "#1a1410" }}>Захиалгын заавар</span>
          </div>

          <div className="mb-8">
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#6b5c4e", marginBottom: "0.75rem" }}>
              All you need to know
            </p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.5rem, 5vw, 3.5rem)", color: "#1a1410", lineHeight: "1", marginBottom: "1.5rem" }}>
              Захиалга өгөх заавар
            </h1>
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.9rem", color: "#3d2b1f", lineHeight: "1.9", maxWidth: "620px", letterSpacing: "0.01em" }}>
              Calin Ulaanbaatar нь{" "}
              <em style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.05rem", color: "#1a1410" }}>made-to-order</em>{" "}
              брэнд. Захиалга баталгаажсаны дараа таны хүссэн өнгө, хэмжээнд тааруулан урладаг. Зарим үед {" "}
              <em style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.05rem", color: "#1a1410" }}>Бэлэн</em>{" "}
              загварууд гарсан байдаг тул та{" "}
              <em style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.05rem", color: "#1a1410" }}>Бэлэн</em>{" "}
              хэсгээс тэдгээр загваруудтай танилцана уу.
            </p>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-[#c8b89a] to-transparent" />
        </div>

        {/* ── Хэрхэн захиалах вэ ── */}
        <section className="max-w-screen-lg mx-auto px-6 lg:px-12 py-16 section-fade">
          <div className="flex items-center gap-4 mb-10">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.7rem", color: "#1a1410", fontStyle: "italic", whiteSpace: "nowrap" }}>
              Хэрхэн захиалга өгөх вэ?
            </h2>
            <div className="flex-1 h-px" style={{ background: "rgba(200,184,154,0.4)" }} />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { n: "01", title: "Загвараа сонгох",       desc: "Таалагдсан загварынхаа нэр, хэмжээ, өнгийг тэмдэглэнэ үү. Бэлэн байгааг тодруулах бол Бэлэн хэсгийг үзэх эсвэл бидэнтэй холбогдоно уу." },
              { n: "02", title: "Instagram-д мессеж илгээх", desc: "@calin.ub хаягт сонгосон бүтээгдэхүүнийхээ мэдээллийг илгээнэ үү. Бид stock болон үйлдвэрлэлийн хугацааг баталгаажуулна." },
              { n: "03", title: "Баталгаажуулж, төлбөр хийх",desc: "Үйлдвэрлэлийн хугацааг баталгаажуулсны дараа төлбөр төлөх дэлгэрэнгүй мэдээллийг илгээнэ. Төлбөр хийгдсэний дараа захиалга хийгдэж эхэлнэ." },
              { n: "04", title: "Захиалга гарч, хүргэгдэх",     desc: "Таны сонгосон загварыг гараар хийж дуусгаад хүргэлт хийнэ. Үйлдвэрлэлийн явцад мэдэгдэл ирнэ." },
            ].map(({ n, title, desc }) => (
              <div key={n} className="relative pt-6 pl-4">
                <span className="step-number">{n}</span>
                <div className="w-6 h-px mb-4" style={{ background: "#c8b89a" }} />
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.15rem", color: "#1a1410", marginBottom: "0.5rem" }}>{title}</h3>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.8rem", color: "#3d2b1f", lineHeight: "1.8" }}>{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 border border-[#c8b89a]/40 flex flex-col sm:flex-row items-center justify-between gap-6" style={{ background: "rgba(200,184,154,0.08)" }}>
            <div>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#6b5c4e", marginBottom: "0.4rem" }}>
                Захиалга өгөхдөө бэлэн үү?
              </p>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.4rem", color: "#1a1410", fontStyle: "italic" }}>
                Бидний Instagram-аар холбогдоорой.
              </p>
            </div>
            <a href="https://instagram.com/calin.ub" target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", background: "#1a1410", color: "#f5f0e8", padding: "14px 28px", textDecoration: "none", flexShrink: 0 }}>
              @calin.ub
            </a>
          </div>
        </section>

        <div className="max-w-screen-lg mx-auto px-6 lg:px-12"><div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} /></div>

        {/* ── Хэмжээний заавар ── */}
        <section id="size-guide" className="max-w-screen-lg mx-auto px-6 lg:px-12 py-16 section-fade">
          <div className="flex items-center gap-4 mb-10">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.7rem", color: "#1a1410", fontStyle: "italic", whiteSpace: "nowrap" }}>
              Size guide
            </h2>
            <div className="flex-1 h-px" style={{ background: "rgba(200,184,154,0.4)" }} />
          </div>

          <div className="mb-10">
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#6b5c4e", marginBottom: "1.5rem" }}>
              Calin Daily
            </p>
            <div className="w-full flex items-center justify-center" style={{ background: "rgba(200,184,154,0.1)", border: "1px dashed rgba(200,184,154,0.5)", aspectRatio: "16/9", minHeight: "200px", maxWidth: "800px" }}>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.75rem", color: "#6b5c4e", textAlign: "center" }}>
                Хэмжээний зургаа энд нэмнэ үү<br />
                <span style={{ fontSize: "0.65rem", color: "#8c7b6b" }}>/public/sizing-guide-daily.jpg</span>
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {["Calin Cashmere", "Calin Formal"].map((col) => (
              <div key={col} className="p-5 border border-[#c8b89a]/30 flex items-center justify-between" style={{ background: "rgba(200,184,154,0.05)" }}>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.78rem", color: "#3d2b1f" }}>{col} хэмжээний заавар</p>
                <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#8c7b6b" }}>Удахгүй</span>
              </div>
            ))}
          </div>
        </section>

        <div className="max-w-screen-lg mx-auto px-6 lg:px-12"><div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} /></div>

        {/* ── Төлбөр ── */}
        <section id="payments" className="max-w-screen-lg mx-auto px-6 lg:px-12 py-16 section-fade">
          <div className="flex items-center gap-4 mb-10">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.7rem", color: "#1a1410", fontStyle: "italic", whiteSpace: "nowrap" }}>Төлбөр</h2>
            <div className="flex-1 h-px" style={{ background: "rgba(200,184,154,0.4)" }} />
          </div>

          <div className="grid sm:grid-cols-2 gap-12 items-start">
            <div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.2rem", color: "#1a1410", marginBottom: "0.75rem" }}>QPay</h3>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.85rem", color: "#3d2b1f", lineHeight: "1.9", marginBottom: "1rem" }}>
                Монголын тэргүүлэх мобайл төлбөрийн платформ QPay-ээр төлбөр хийгддэг. Instagram DM-ээр захиалгаа баталгаажуулсны дараа QPay дэлгэрэнгүйг илгээнэ.
              </p>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.85rem", color: "#3d2b1f", lineHeight: "1.9" }}>
                Төлбөр баталгаажсаны дараа захиалга бэлдэж эхэлнэ. Instagram-д баталгаажуулах мессеж ирнэ.
              </p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-36 h-36 flex items-center justify-center border border-[#c8b89a]/40" style={{ background: "rgba(200,184,154,0.08)" }}>
                {/* <Image src="/qpay-qr.png" alt="QPay QR Код" width={144} height={144} /> */}
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem", color: "#6b5c4e", textAlign: "center" }}>QPay QR<br />Код</p>
              </div>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem", color: "#6b5c4e", textAlign: "center" }}>/public/qpay-qr.png</p>
            </div>
          </div>
        </section>

        <div className="max-w-screen-lg mx-auto px-6 lg:px-12"><div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} /></div>

        {/* ── Үйлдвэрлэл & Хүргэлт ── */}
        <section id="shipping" className="max-w-screen-lg mx-auto px-6 lg:px-12 py-16 section-fade">
          <div className="flex items-center gap-4 mb-10">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.7rem", color: "#1a1410", fontStyle: "italic", whiteSpace: "nowrap" }}>
              Захиалга хийгдэх & Хүргэлт
            </h2>
            <div className="flex-1 h-px" style={{ background: "rgba(200,184,154,0.4)" }} />
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            {[
              { collection: "Calin Daily",    standard: "7–10 ажлын өдөр",  express: "3–5 ажлын өдөр",    hasExpress: true  },
              { collection: "Calin Formal",   standard: "7–10 ажлын өдөр",  express: "3–5 ажлын өдөр",    hasExpress: true  },
              { collection: "Calin Cashmere", standard: "14–55 ажлын өдөр", express: "Тусгай тохиолдолд", hasExpress: false },
            ].map(({ collection, standard, express, hasExpress }) => (
              <div key={collection} className="p-7 border border-[#c8b89a]/30" style={{ background: "rgba(200,184,154,0.05)" }}>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#6b5c4e", marginBottom: "0.75rem" }}>{collection}</p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.3rem", color: "#1a1410", marginBottom: "0.25rem" }}>{standard}</p>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.72rem", color: "#6b5c4e", marginBottom: "1rem" }}>Стандарт үйлдвэрлэл</p>
                <div className="w-4 h-px mb-3" style={{ background: "#c8b89a" }} />
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.75rem", color: hasExpress ? "#8c7260" : "#8c7b6b", fontStyle: hasExpress ? "normal" : "italic" }}>
                  Яаралтай: {express}
                  {!hasExpress && <span style={{ display: "block", fontSize: "0.65rem", color: "#8c7b6b", marginTop: "2px" }}>Холбогдож хэлэлцнэ үү</span>}
                </p>
              </div>
            ))}
          </div>

          <div className="p-6 border border-[#c8b89a]/25" style={{ background: "rgba(200,184,154,0.04)" }}>
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500, fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#6b5c4e", marginBottom: "1rem" }}>
              Үйлдвэрлэлийн дараах хүргэлт
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { zone: "Улаанбаатар", time: "1–3 ажлын өдөр" },
                { zone: "Орон нутаг",  time: "3–7 ажлын өдөр" },
              ].map(({ zone, time }) => (
                <div key={zone} className="flex items-center justify-between">
                  <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.82rem", color: "#3d2b1f" }}>{zone}</p>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1rem", color: "#1a1410" }}>{time}</p>
                </div>
              ))}
            </div>
          </div>

          <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.8rem", color: "#3d2b1f", lineHeight: "1.8", marginTop: "1.5rem" }}>
            Хүргэлтийн төлбөр байршлаас хамаарч өөр байх бөгөөд захиалгын үед баталгаажуулагдана. Захиалга ажлын өдрүүдэд боловсруулагддаг.
          </p>
        </section>

        <div className="max-w-screen-lg mx-auto px-6 lg:px-12"><div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} /></div>

        {/* ── Буцаалт & Солилт ── */}
        <section id="returns" className="max-w-screen-lg mx-auto px-6 lg:px-12 py-16 section-fade">
          <div className="flex items-center gap-4 mb-10">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.7rem", color: "#1a1410", fontStyle: "italic", whiteSpace: "nowrap" }}>
              Буцаалт & Солилт
            </h2>
            <div className="flex-1 h-px" style={{ background: "rgba(200,184,154,0.4)" }} />
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            {[
              { title: "7 хоногийн хугацаа", desc: "Бүтээгдэхүүн хүлээн авснаас хойш 7 хоногийн дотор бидэнтэй холбогдоно уу." },
              { title: "Нөхцөл",              desc: "Бүтээгдэхүүн өмсөгдөөгүй, угаагдаагүй, бүх шошготой анхны байдалдаа байх ёстой." },
              { title: "Үйл явц",             desc: "Instagram-д мессеж илгээж буцаалтын үйл явцыг эхлүүлнэ үү." },
            ].map(({ title, desc }) => (
              <div key={title}>
                <div className="w-5 h-px mb-4" style={{ background: "#c8b89a" }} />
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.1rem", color: "#1a1410", marginBottom: "0.5rem" }}>{title}</h3>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.82rem", color: "#3d2b1f", lineHeight: "1.8" }}>{desc}</p>
              </div>
            ))}
          </div>

          <div className="p-5 border-l-2 border-[#c8b89a]" style={{ background: "rgba(200,184,154,0.07)" }}>
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.82rem", color: "#3d2b1f", lineHeight: "1.8" }}>
              <strong style={{ fontWeight: 500, color: "#1a1410" }}>Анхаарна уу:</strong> Хямдралаар авсан худалдан авалт буцаалт, солилтонд хамаарахгүй. Бүтээгдэхүүн доголдолтой бус бол буцаалтын хүргэлтийн зардлыг худалдан авагч өөрөө хариуцна.
            </p>
          </div>
        </section>

        <div className="max-w-screen-lg mx-auto px-6 lg:px-12"><div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} /></div>

        {/* ── Арчлалын заавар ── */}
        <section className="max-w-screen-lg mx-auto px-6 lg:px-12 py-16 section-fade">
          <div className="flex items-center gap-4 mb-10">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.7rem", color: "#1a1410", fontStyle: "italic", whiteSpace: "nowrap" }}>
              Кашмер арчилгааны заавар
            </h2>
            <div className="flex-1 h-px" style={{ background: "rgba(200,184,154,0.4)" }} />
          </div>

          <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.88rem", color: "#3d2b1f", lineHeight: "1.9", maxWidth: "560px", marginBottom: "2.5rem" }}>
            Зөв арчилгаагаар манай кашмер загварууд насан туршид тань таны шүүгээнд оршино. Доорх заавруудыг дагаж, хувцасныхаа өнгө төрхийг алдахаас сэргийлээрэй.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CARE_TIPS.map(({ icon, title, desc }) => (
              <div key={title} className="p-6 border border-[#c8b89a]/30 hover:border-[#c8b89a]/70 transition-colors" style={{ background: "rgba(200,184,154,0.04)" }}>
                <span style={{ color: "#c8b89a", fontSize: "0.7rem", display: "block", marginBottom: "1rem" }}>{icon}</span>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.05rem", color: "#1a1410", marginBottom: "0.5rem" }}>{title}</h3>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.8rem", color: "#3d2b1f", lineHeight: "1.8" }}>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="max-w-screen-lg mx-auto px-6 lg:px-12"><div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} /></div>

        {/* ── Түгээмэл асуултууд ── */}
        <section id="faq" className="max-w-screen-lg mx-auto px-6 lg:px-12 py-16 section-fade">
          <div className="flex items-center gap-4 mb-10">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.7rem", color: "#1a1410", fontStyle: "italic", whiteSpace: "nowrap" }}>
              Түгээмэл асуултууд
            </h2>
            <div className="flex-1 h-px" style={{ background: "rgba(200,184,154,0.4)" }} />
          </div>
          <div>{FAQS.map((faq) => <FaqItem key={faq.q} q={faq.q} a={faq.a} />)}</div>
        </section>

        {/* ── Нэмэлт асуулт ── */}
        <section className="max-w-screen-lg mx-auto px-6 lg:px-12 pb-24">
          <div className="p-10 text-center border border-[#c8b89a]/40" style={{ background: "rgba(200,184,154,0.07)" }}>
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#6b5c4e", marginBottom: "0.75rem" }}>
              Нэмэлт асуулт байна уу?
            </p>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.9rem", color: "#1a1410", fontStyle: "italic", marginBottom: "0.75rem" }}>
              Туслахад үргэлж бэлэн
            </h3>
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.85rem", color: "#3d2b1f", marginBottom: "2rem" }}>
              Instagram-аар мессеж илгээвэл, бид аль болох хурдан хариулнаа.
            </p>
            <a href="https://instagram.com/calin.ub" target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#f5f0e8", background: "#1a1410", padding: "14px 32px", textDecoration: "none", display: "inline-block" }}>
              Мессеж илгээх
            </a>
          </div>
        </section>

      </div>
    </>
  );
}