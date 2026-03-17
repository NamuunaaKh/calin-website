import Link from "next/link";

const HELP_LINKS = [
  { label: "FAQ",        href: "/purchase-guide#faq"        },
  { label: "Shipping",   href: "/purchase-guide#shipping"   },
  { label: "Size Guide", href: "/purchase-guide#size-guide" },
  { label: "Returns",    href: "/purchase-guide#returns"    },
  { label: "Payments",   href: "/purchase-guide#payments"   },
];

const COMPANY_LINKS = [
  { label: "Our Story", href: "/about" },
];

export default function Footer() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Jost:wght@300;400&display=swap');
        .footer-link {
          font-family: 'Jost', sans-serif;
          font-weight: 300;
          font-size: 0.82rem;
          color: rgba(245,230,218,0.65);
          text-decoration: none;
          letter-spacing: 0.04em;
          transition: color 0.2s;
        }
        .footer-link:hover { color: #f5ede8; }
        .footer-ig {
          font-family: 'Jost', sans-serif;
          font-weight: 300;
          font-size: 0.82rem;
          color: rgba(245,230,218,0.65);
          text-decoration: none;
          letter-spacing: 0.04em;
          border-bottom: 1px solid rgba(245,220,200,0.3);
          padding-bottom: 2px;
          transition: color 0.2s, border-color 0.2s;
        }
        .footer-ig:hover { color: #f5ede8; border-color: rgba(245,220,200,0.8); }
      `}</style>

      <footer style={{ background: "#2e1a0e", color: "#f5ede8" }}>

        <div style={{ height: "1px", background: "rgba(245,220,200,0.15)" }} />

        <div className="max-w-screen-xl mx-auto px-6 lg:px-16 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

            {/* Brand */}
            <div className="col-span-2 lg:col-span-1">
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "1.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#f5ede8", marginBottom: "0.5rem" }}>
                Calin
              </p>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(245,220,200,0.45)", marginBottom: "1.25rem" }}>
                Ulaanbaatar
              </p>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.8rem", color: "rgba(245,230,218,0.5)", lineHeight: "1.85" }}>
                100% кашмир. Made-to-order.<br />Улаанбаатар, Монгол.
              </p>
            </div>

            {/* Help */}
            <div>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.58rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(245,220,200,0.45)", marginBottom: "1.25rem" }}>
                Help
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {HELP_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="footer-link">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.58rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(245,220,200,0.45)", marginBottom: "1.25rem" }}>
                Company
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {COMPANY_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="footer-link">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.58rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(245,220,200,0.45)", marginBottom: "1.25rem" }}>
                Contact Us
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <a href="https://instagram.com/calin.ub" target="_blank" rel="noopener noreferrer" className="footer-ig">
                  @calin.ub ↗
                </a>
                <a href="mailto:hello@calin.mn" className="footer-link">
                  hello@calin.mn
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(245,220,200,0.12)" }}>
          <div className="max-w-screen-xl mx-auto px-6 lg:px-16 py-5 flex items-center justify-between flex-wrap gap-3">
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.62rem", color: "rgba(245,230,218,0.3)", letterSpacing: "0.08em" }}>
              © {new Date().getFullYear()} Calin Ulaanbaatar. All rights reserved.
            </p>
            <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.62rem", color: "rgba(245,230,218,0.3)", letterSpacing: "0.08em" }}>
              Made in Mongolia
            </p>
          </div>
        </div>

      </footer>
    </>
  );
}