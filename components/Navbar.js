"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

// All routes mapped to their Next.js paths
const ROUTES = {
  "Purchase Guide": "/purchase-guide",
  "About":          "/about",
  "Bestsellers":    "/bestsellers",
  "Бэлэн":          "/belen",
  "Journal":        "/journal",
  "Gift Card":      "/gift-card",
  "Accessories":    "/shop/accessories",
};

const SHOP_MENU = [
  {
    category: "Calin Daily",
    links: [
      { label: "All",            href: "/shop/calin-daily" },
      { label: "Blazers",        href: "/shop/calin-daily/blazers" },
      { label: "Vests",          href: "/shop/calin-daily/vests" },
      { label: "Tops",           href: "/shop/calin-daily/tops" },
      { label: "Pants",          href: "/shop/calin-daily/pants" },
      { label: "Skirts & Shorts",href: "/shop/calin-daily/skirts-shorts" },
      { label: "Sets",           href: "/shop/calin-daily/sets" },
      { label: "Dresses",        href: "/shop/calin-daily/dresses" },
    ],
  },
  {
    category: "Calin Cashmere",
    links: [
      { label: "Women's", href: "/shop/calin-cashmere/womens" },
      { label: "Men's",   href: "/shop/calin-cashmere/mens" },
      { label: "Kids",    href: "/shop/calin-cashmere/kids" },
    ],
  },
  {
    category: "Calin Formal",
    links: [
      { label: "Dresses", href: "/shop/calin-formal/dresses" },
    ],
  },
  {
    category: "Calin Kids",
    links: [
      { label: "Girls", href: "/shop/calin-kids/girls" },
      { label: "Boys",  href: "/shop/calin-kids/boys" },
    ],
  },
];

const NAV_LINKS = ["Purchase Guide", "Shop", "About", "Bestsellers", "Бэлэн", "Journal", "Gift Card"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const lastY = useRef(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const shopTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (y < 80) { setNavVisible(true); }
      else if (y > lastY.current + 4) { setNavVisible(false); }
      else if (y < lastY.current - 8) { setNavVisible(true); }
      lastY.current = y;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleShopEnter = () => {
    clearTimeout(shopTimeout.current);
    setShopOpen(true);
  };

  const handleShopLeave = () => {
    shopTimeout.current = setTimeout(() => setShopOpen(false), 120);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');

        .nav-link {
          position: relative;
          font-family: 'Jost', sans-serif;
          font-weight: 300;
          letter-spacing: 0.15em;
          font-size: 0.7rem;
          text-transform: uppercase;
          cursor: pointer;
          text-decoration: none;
          color: inherit;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background: currentColor;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after { width: 100%; }

        .mega-menu {
          opacity: 0;
          transform: translateY(-8px);
          pointer-events: none;
          transition: opacity 0.25s ease, transform 0.25s ease;
        }
        .mega-menu.open {
          opacity: 1;
          transform: translateY(0);
          pointer-events: all;
        }

        .mega-link {
          font-family: 'Jost', sans-serif;
          font-weight: 300;
          font-size: 0.75rem;
          color: #6b5c4e;
          letter-spacing: 0.05em;
          text-decoration: none;
          transition: color 0.2s ease;
          display: block;
          padding: 3px 0;
        }
        .mega-link:hover { color: #1a1410; }
      `}</style>

      {/* Announcement Bar */}
      <div
        className="bg-[#1a1410] text-[#f5f0e8] text-center py-2.5"
        style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em" }}
      >
        COMPLIMENTARY SHIPPING ON ORDERS OVER ₮200,000 &nbsp;·&nbsp; BEAUTIFULLY CRAFTED IN ULAANBAATAR
      </div>

      {/* Mega menu backdrop */}
      {shopOpen && (
        <div className="fixed inset-0 z-40 bg-black/10" onMouseEnter={handleShopLeave} />
      )}

      {/* Navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-[#faf8f5]/95 backdrop-blur-sm shadow-sm" : "bg-[#faf8f5]"
        }`}
        style={{ transform: navVisible ? "translateY(0)" : "translateY(-110%)", transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1), background 0.5s" }}
      >
        {/* ── Row 1: Search (left) | Logo (center) | Account + Bag (right) ── */}
        <div className="relative max-w-screen-xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">

          {/* Spacer to keep logo centered */}
          <div className="hidden lg:flex items-center" style={{ minWidth: "120px" }} />

          {/* Logo — absolutely centered, links to homepage */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center select-none" style={{ textDecoration: "none" }}>
            {/*
              Once you have a logo image, replace the text below with:
              <Image src="/logo.png" alt="Calin Ulaanbaatar" width={140} height={55} priority />
            */}
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, letterSpacing: "0.35em", fontSize: "1.5rem", textTransform: "uppercase", color: "#1a1410" }}>
              Calin
            </span>
            <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, letterSpacing: "0.45em", fontSize: "0.52rem", textTransform: "uppercase", color: "#8c7b6b", marginTop: "2px" }}>
              Ulaanbaatar
            </span>
          </Link>

          {/* Account + Bag */}
          <div className="hidden lg:flex items-center gap-5" style={{ minWidth: "120px", justifyContent: "flex-end" }}>
            <Link href="/account" className="nav-link text-[#1a1410]">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </Link>
            <Link href="/cart" className="nav-link text-[#1a1410]">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button className="lg:hidden ml-auto" onClick={() => setMenuOpen(!menuOpen)}>
            <div className="space-y-1.5">
              <span className={`block w-6 h-px bg-[#1a1410] transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-6 h-px bg-[#1a1410] transition-all ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-px bg-[#1a1410] transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>

        {/* Gold divider between rows */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#c8b89a] to-transparent" />

        {/* ── Row 2: Nav links centered ── */}
        <div className="hidden lg:flex items-center justify-center gap-10 h-11">
          {NAV_LINKS.map((link) => {
            if (link === "Shop") {
              return (
                <div
                  key="Shop"
                  className="relative h-full flex items-center"
                  onMouseEnter={handleShopEnter}
                  onMouseLeave={handleShopLeave}
                >
                  <button className="nav-link text-[#1a1410] flex items-center gap-1" style={{ background: "none", border: "none" }}>
                    Shop
                    <svg
                      width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                      style={{ transform: shopOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s ease", marginTop: "1px" }}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </div>
              );
            }
            return (
              <Link key={link} href={ROUTES[link]} className="nav-link text-[#1a1410]">
                {link}
              </Link>
            );
          })}
        </div>

        {/* Bottom gold line */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#c8b89a] to-transparent" />

        {/* ── Mega Menu ── */}
        <div
          className={`mega-menu ${shopOpen ? "open" : ""} absolute left-0 right-0 bg-[#faf8f5] border-b border-[#c8b89a]/40 shadow-sm z-50`}
          onMouseEnter={handleShopEnter}
          onMouseLeave={handleShopLeave}
        >
          <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-10">
            <div className="grid grid-cols-4 gap-8">
              {SHOP_MENU.map((col) => (
                <div key={col.category}>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.05rem", color: "#1a1410", marginBottom: "0.75rem", fontStyle: "italic" }}>
                    {col.category}
                  </p>
                  <div style={{ width: "24px", height: "1px", background: "#c8b89a", marginBottom: "0.75rem" }} />
                  <ul className="space-y-1.5">
                    {col.links.map((item) => (
                      <li key={item.label}>
                        <Link href={item.href} className="mega-link" onClick={() => setShopOpen(false)}>
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom row */}
            <div className="mt-8 pt-6 border-t border-[#c8b89a]/30 flex items-center gap-10">
              <Link href="/shop/accessories" className="mega-link" style={{ fontFamily: "'Jost', sans-serif", letterSpacing: "0.15em", fontSize: "0.7rem", textTransform: "uppercase" }} onClick={() => setShopOpen(false)}>
                Accessories
              </Link>
            </div>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        {menuOpen && (
          <div className="lg:hidden bg-[#faf8f5] border-t border-[#c8b89a]/30 px-6 py-6 flex flex-col gap-4">
            <div>
              <button
                className="nav-link text-[#1a1410] flex items-center gap-1 w-full text-left"
                style={{ background: "none", border: "none" }}
                onClick={() => setMobileShopOpen(!mobileShopOpen)}
              >
                Shop
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  style={{ transform: mobileShopOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s", marginLeft: "4px" }}>
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {mobileShopOpen && (
                <div className="mt-4 pl-4 grid grid-cols-2 gap-6">
                  {SHOP_MENU.map((col) => (
                    <div key={col.category}>
                      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.95rem", fontStyle: "italic", color: "#1a1410", marginBottom: "0.5rem" }}>
                        {col.category}
                      </p>
                      {col.links.map((item) => (
                        <Link key={item.label} href={item.href} className="mega-link" style={{ fontSize: "0.7rem" }} onClick={() => setMenuOpen(false)}>
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
            {NAV_LINKS.filter(l => l !== "Shop").map((link) => (
              <Link key={link} href={ROUTES[link]} className="nav-link text-[#1a1410]" onClick={() => setMenuOpen(false)}>
                {link}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}