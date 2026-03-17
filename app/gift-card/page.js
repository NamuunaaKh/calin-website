"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const FIXED_AMOUNTS = [50000, 100000, 150000, 200000, 300000, 500000];

function formatPrice(p) {
  return "₮" + p.toLocaleString();
}

export default function GiftCardPage() {
  const [visible, setVisible] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [customAmount, setCustomAmount] = useState("");
  const [deliveryType, setDeliveryType] = useState(null); // "digital" | "physical" | null

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const finalAmount = selectedAmount
    ? formatPrice(selectedAmount)
    : customAmount
    ? "₮" + Number(customAmount.replace(/\D/g, "")).toLocaleString()
    : null;

  const instagramMessage = [
    "Сайн байна уу, би бэлгийн карт авмаар байна.",
    finalAmount ? `Дүн: ${finalAmount}` : "",
    deliveryType === "digital" ? "Хүргэлт: Цахим хувилбар" : deliveryType === "physical" ? "Хүргэлт: Биет хувилбар" : "",
  ]
    .filter(Boolean)
    .join(" — ");

  const igUrl = `https://instagram.com/calin.ub`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Jost:wght@300;400;500&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 1s cubic-bezier(0.22,1,0.36,1), transform 1s cubic-bezier(0.22,1,0.36,1);
        }
        .fade-up.show { opacity: 1; transform: translateY(0); }
        .d1 { transition-delay: 0.1s; }
        .d2 { transition-delay: 0.3s; }
        .d3 { transition-delay: 0.5s; }
        .d4 { transition-delay: 0.7s; }

        .amount-btn {
          font-family: 'Jost', sans-serif;
          font-weight: 400;
          font-size: 0.85rem;
          color: #3d2b1f;
          border: 1px solid rgba(200,184,154,0.5);
          background: transparent;
          padding: 14px 20px;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: center;
        }
        .amount-btn:hover {
          border-color: #1a1410;
          color: #1a1410;
        }
        .amount-btn.selected {
          border-color: #1a1410;
          background: #1a1410;
          color: #f5f0e8;
        }

        .delivery-btn {
          font-family: 'Jost', sans-serif;
          font-weight: 400;
          font-size: 0.78rem;
          letter-spacing: 0.05em;
          color: #3d2b1f;
          border: 1px solid rgba(200,184,154,0.5);
          background: transparent;
          padding: 16px 24px;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
          width: 100%;
        }
        .delivery-btn:hover { border-color: #1a1410; }
        .delivery-btn.selected {
          border-color: #1a1410;
          background: rgba(26,20,16,0.04);
        }

        .gc-placeholder {
          background: linear-gradient(135deg, #1a1410 0%, #3d2b1f 50%, #8c7260 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>

      <div className="bg-[#faf8f5] min-h-screen">

        {/* ── Header ── */}
        <div className="max-w-screen-lg mx-auto px-6 lg:px-12 pt-12 pb-0">
          <div className={`fade-up d1 ${visible ? "show" : ""} flex items-center gap-2 mb-8`}
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.72rem", letterSpacing: "0.1em", color: "#6b5c4e" }}>
            <Link href="/" className="hover:text-[#1a1410] transition-colors">Нүүр</Link>
            <span>/</span>
            <span style={{ color: "#1a1410" }}>Бэлгийн карт</span>
          </div>

          <div className={`fade-up d2 ${visible ? "show" : ""} mb-12`}>
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.65rem", letterSpacing: "0.35em", textTransform: "uppercase", color: "#8c7b6b", marginBottom: "0.75rem" }}>
              Хайртай хүндээ
            </p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.5rem, 5vw, 3.8rem)", color: "#1a1410", lineHeight: "1" }}>
              Бэлгийн карт
            </h1>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-[#c8b89a] to-transparent" />
        </div>

        {/* ── Main Content ── */}
        <div className="max-w-screen-lg mx-auto px-6 lg:px-12 py-16">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* ── Left: Gift Card Images ── */}
            <div className={`fade-up d2 ${visible ? "show" : ""} space-y-4`}>

              {/* Main large card */}
              <div className="relative overflow-hidden gc-placeholder" style={{ aspectRatio: "16/10" }}>
                {/*
                  TO ADD GIFT CARD IMAGE:
                  Replace this div with:
                  <Image src="/gift-card-main.jpg" alt="Calin Gift Card" fill className="object-cover" />
                */}
                <div className="text-center px-8">
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontStyle: "italic", fontSize: "1.6rem", color: "rgba(245,240,232,0.9)", marginBottom: "0.5rem" }}>
                    Calin Ulaanbaatar
                  </p>
                  <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(200,184,154,0.7)" }}>
                    Gift Card
                  </p>
                </div>
                <p style={{ position: "absolute", bottom: "0.75rem", right: "0.75rem", fontFamily: "'Jost', sans-serif", fontSize: "0.55rem", color: "rgba(200,184,154,0.4)", letterSpacing: "0.1em" }}>
                  /public/gift-card-main.jpg
                </p>
              </div>

              {/* Two smaller previews */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { file: "gift-card-digital.jpg", label: "Цахим хувилбар" },
                  { file: "gift-card-physical.jpg", label: "Биет хувилбар" },
                ].map(({ file, label }) => (
                  <div key={file} className="relative overflow-hidden gc-placeholder" style={{ aspectRatio: "16/10", opacity: 0.75 }}>
                    {/*
                      TO ADD IMAGES: Replace each div with:
                      <Image src={`/${file}`} alt={label} fill className="object-cover" />
                    */}
                    <div className="text-center">
                      <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.55rem", letterSpacing: "0.15em", color: "rgba(200,184,154,0.6)", textTransform: "uppercase" }}>
                        {label}
                      </p>
                    </div>
                    <p style={{ position: "absolute", bottom: "0.5rem", right: "0.5rem", fontFamily: "'Jost', sans-serif", fontSize: "0.48rem", color: "rgba(200,184,154,0.35)", letterSpacing: "0.05em" }}>
                      /public/{file}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Right: Configurator ── */}
            <div className={`fade-up d3 ${visible ? "show" : ""} space-y-10`}>

              {/* Intro text */}
              <div>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.88rem", color: "#3d2b1f", lineHeight: "1.95" }}>
                  Calin-ийн бэлгийн карт бол хайртай хүндээ өгч болох хамгийн төгс бэлэг.
                  Тэд өөрсдөө дуртай загвар, өнгөө сонгох эрхтэй болно.
                </p>
              </div>

              {/* Step 1 — Amount */}
              <div>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500, fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#1a1410", marginBottom: "1rem" }}>
                  01 — Дүнгээ сонгоно уу
                </p>

                {/* Fixed amounts */}
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {FIXED_AMOUNTS.map((amount) => (
                    <button
                      key={amount}
                      className={`amount-btn ${selectedAmount === amount ? "selected" : ""}`}
                      onClick={() => {
                        setSelectedAmount(amount);
                        setCustomAmount("");
                      }}
                    >
                      {formatPrice(amount)}
                    </button>
                  ))}
                </div>

                {/* Custom amount */}
                <div className="relative">
                  <span style={{
                    position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)",
                    fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.85rem", color: "#8c7b6b",
                  }}>
                    ₮
                  </span>
                  <input
                    type="text"
                    placeholder="Өөр дүн оруулах..."
                    value={customAmount}
                    onChange={(e) => {
                      const raw = e.target.value.replace(/\D/g, "");
                      setCustomAmount(raw);
                      setSelectedAmount(null);
                    }}
                    style={{
                      width: "100%",
                      paddingLeft: "2rem", paddingRight: "1rem",
                      paddingTop: "13px", paddingBottom: "13px",
                      fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.85rem",
                      color: "#1a1410",
                      border: "1px solid",
                      borderColor: customAmount ? "#1a1410" : "rgba(200,184,154,0.5)",
                      background: "transparent",
                      outline: "none",
                    }}
                  />
                </div>
              </div>

              {/* Step 2 — Delivery type */}
              <div>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500, fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#1a1410", marginBottom: "1rem" }}>
                  02 — Хүргэлтийн хэлбэр
                </p>
                <div className="space-y-2">
                  <button
                    className={`delivery-btn ${deliveryType === "digital" ? "selected" : ""}`}
                    onClick={() => setDeliveryType("digital")}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p style={{ fontWeight: 500, color: "#1a1410", marginBottom: "2px" }}>Цахим хувилбар</p>
                        <p style={{ fontSize: "0.72rem", color: "#6b5c4e", fontWeight: 400 }}>Instagram DM эсвэл имэйлээр илгээнэ</p>
                      </div>
                      <div style={{
                        width: "16px", height: "16px", borderRadius: "50%",
                        border: "1.5px solid",
                        borderColor: deliveryType === "digital" ? "#1a1410" : "rgba(200,184,154,0.6)",
                        background: deliveryType === "digital" ? "#1a1410" : "transparent",
                        flexShrink: 0,
                      }} />
                    </div>
                  </button>

                  <button
                    className={`delivery-btn ${deliveryType === "physical" ? "selected" : ""}`}
                    onClick={() => setDeliveryType("physical")}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p style={{ fontWeight: 500, color: "#1a1410", marginBottom: "2px" }}>Биет хувилбар</p>
                        <p style={{ fontSize: "0.72rem", color: "#6b5c4e", fontWeight: 400 }}>Гоёмсог хайрцагтай хүргэлтээр ирнэ</p>
                      </div>
                      <div style={{
                        width: "16px", height: "16px", borderRadius: "50%",
                        border: "1.5px solid",
                        borderColor: deliveryType === "physical" ? "#1a1410" : "rgba(200,184,154,0.6)",
                        background: deliveryType === "physical" ? "#1a1410" : "transparent",
                        flexShrink: 0,
                      }} />
                    </div>
                  </button>
                </div>
              </div>

              {/* Step 3 — Order via Instagram */}
              <div>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500, fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#1a1410", marginBottom: "1rem" }}>
                  03 — Instagram-ээр захиалах
                </p>

                {/* Summary */}
                {(finalAmount || deliveryType) && (
                  <div className="p-4 mb-4 border border-[#c8b89a]/40" style={{ background: "rgba(200,184,154,0.07)" }}>
                    <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.75rem", color: "#3d2b1f", lineHeight: "1.8" }}>
                      {finalAmount && <span>Дүн: <strong style={{ color: "#1a1410" }}>{finalAmount}</strong><br /></span>}
                      {deliveryType && <span>Хүргэлт: <strong style={{ color: "#1a1410" }}>{deliveryType === "digital" ? "Цахим хувилбар" : "Биет хувилбар"}</strong></span>}
                    </p>
                  </div>
                )}

                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.82rem", color: "#3d2b1f", lineHeight: "1.9", marginBottom: "1.25rem" }}>
                  Дүн болон хүргэлтийн хэлбэрээ сонгоод, доорх товчийг дарж манай Instagram-д мессеж илгээнэ үү.
                  Бид таны захиалгыг баталгаажуулж, QPay дэлгэрэнгүйг илгээх болно.
                </p>

                <a
                  href={igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "block", textAlign: "center",
                    fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.68rem",
                    letterSpacing: "0.2em", textTransform: "uppercase",
                    background: "#1a1410", color: "#f5f0e8",
                    padding: "15px 28px", textDecoration: "none",
                  }}
                >
                  @calin.ub — Захиалах
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Gold divider */}
        <div className="max-w-screen-lg mx-auto px-6 lg:px-12">
          <div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} />
        </div>

        {/* ── How it works ── */}
        <section className="max-w-screen-lg mx-auto px-6 lg:px-12 py-16">
          <div className="flex items-center gap-4 mb-12">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.6rem", color: "#1a1410", fontStyle: "italic", whiteSpace: "nowrap" }}>
              Хэрхэн ажилладаг вэ?
            </h2>
            <div className="flex-1 h-px" style={{ background: "rgba(200,184,154,0.4)" }} />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { n: "01", title: "Сонгох", desc: "Дүнгээ болон хүргэлтийн хэлбэрээ сонгоно уу." },
              { n: "02", title: "Захиалах", desc: "Манай @calin.ub Instagram-д мессеж илгээнэ үү." },
              { n: "03", title: "Төлбөр", desc: "Бид QPay дэлгэрэнгүйг илгээнэ. Төлбөр баталгаажсаны дараа карт бэлдэгдэнэ." },
              { n: "04", title: "Хүргэлт", desc: "Цахим хувилбарыг DM-ээр, биет хувилбарыг гоёмсог савлагаатай хүргэнэ." },
            ].map(({ n, title, desc }) => (
              <div key={n} className="relative pt-6 pl-2">
                <span style={{
                  fontFamily: "'Cormorant Garamond', serif", fontWeight: 300,
                  fontSize: "3rem", color: "rgba(200,184,154,0.25)",
                  position: "absolute", top: "-0.5rem", left: "-0.25rem", lineHeight: 1,
                }}>
                  {n}
                </span>
                <div className="w-6 h-px mb-4" style={{ background: "#c8b89a" }} />
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.1rem", color: "#1a1410", marginBottom: "0.5rem" }}>
                  {title}
                </h3>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.8rem", color: "#3d2b1f", lineHeight: "1.8" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Gold divider */}
        <div className="max-w-screen-lg mx-auto px-6 lg:px-12">
          <div className="h-px" style={{ background: "rgba(200,184,154,0.3)" }} />
        </div>

        {/* ── Notes ── */}
        <section className="max-w-screen-lg mx-auto px-6 lg:px-12 py-12 pb-24">
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: "Хүчинтэй хугацаа", desc: "Бэлгийн карт нь олгосон өдрөөс хойш 1 жилийн хугацаанд хүчинтэй." },
              { title: "Ашиглах", desc: "Instagram-ээр захиалга өгөхдөө бэлгийн картын дугаар болон дүнгээ дурдана уу." },
              { title: "Нэмэлт мэдээлэл", desc: "Бэлгийн картыг буцаах, мөнгө болгон хөрвүүлэх боломжгүй. Асуулт байвал бидэнтэй холбогдоорой." },
            ].map(({ title, desc }) => (
              <div key={title} className="p-6 border border-[#c8b89a]/25" style={{ background: "rgba(200,184,154,0.04)" }}>
                <div className="w-5 h-px mb-4" style={{ background: "#c8b89a" }} />
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.05rem", color: "#1a1410", marginBottom: "0.5rem" }}>
                  {title}
                </h3>
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.8rem", color: "#3d2b1f", lineHeight: "1.8" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </>
  );
}