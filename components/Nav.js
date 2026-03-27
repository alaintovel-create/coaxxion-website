'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { B, f, Wrap } from '@/lib/brand';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [dd, setDd] = useState(null);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const menus = [
    { label: "Transform", items: [{ n: "Advisory", p: "/advisory" }, { n: "AI Readiness Assessment", p: "/ai-readiness" }, { n: "Training", p: "/training" }] },
    { label: "Innovate", items: [{ n: "SPM", p: "/spm" }, { n: "ITOM", p: "/itom" }, { n: "ITAM", p: "/itam" }, { n: "ITSM", p: "/itsm" }, { n: "App Development", p: "/app-development" }, { n: "GenAI & Intelligent Automation", p: "/genai" }] },
    { label: "Deliver", items: [{ n: "Implementation", p: "/implementation" }, { n: "Managed Services", p: "/managed-services" }, { n: "Consulting", p: "/consulting" }] },
    { label: "Industries", items: [{ n: "All Industries", p: "/industries" }] },
    { label: "Insights", items: [{ n: "Case Studies", p: "/case-studies" }, { n: "Blog", p: "/blog" }, { n: "Resources", p: "/resources" }] },
    { label: "Company", items: [{ n: "About Us", p: "/about" }, { n: "Our Team", p: "/team" }, { n: "Methodology", p: "/methodology" }, { n: "Partnerships", p: "/partnerships" }, { n: "Careers", p: "/careers" }, { n: "FAQ", p: "/faq" }, { n: "Contact", p: "/contact" }] },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.6)",
      backdropFilter: "blur(12px)",
      borderBottom: scrolled ? "1px solid rgba(0,0,0,0.06)" : "1px solid transparent",
      transition: "all 0.3s", padding: scrolled ? "10px 0" : "16px 0",
    }}>
      <Wrap style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ cursor: "pointer", textDecoration: "none" }}>
          <img src="/images/logo-nav.png" alt="Coaxxion" style={{ height: 36 }} />
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {menus.map((m, i) => (
            <div key={i} style={{ position: "relative" }} onMouseEnter={() => setDd(i)} onMouseLeave={() => setDd(null)}>
              <span style={{ fontFamily: f.b, fontSize: 13.5, fontWeight: 500, color: B.text, cursor: "pointer", padding: "8px 0", borderBottom: dd === i ? `2px solid ${B.accent}` : "2px solid transparent", transition: "all 0.2s" }}>{m.label}</span>
              {dd === i && (
                <div style={{ position: "absolute", top: "100%", left: -16, paddingTop: 8, minWidth: 250, zIndex: 100 }}>
                  <div style={{ background: "#fff", borderRadius: 12, padding: "8px 0", boxShadow: "0 12px 40px rgba(0,0,0,0.12)", border: "1px solid rgba(0,0,0,0.06)" }}>
                    {m.items.map((sub, j) => (
                      <Link key={j} href={sub.p} style={{ display: "block", padding: "10px 20px", fontSize: 14, fontFamily: f.b, color: B.text, textDecoration: "none", transition: "all 0.15s" }}
                        onMouseEnter={e => { e.target.style.background = B.off; e.target.style.color = B.blue; }}
                        onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = B.text; }}
                      >{sub.n}</Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <Link href="/contact" style={{ fontFamily: f.b, fontSize: 13.5, fontWeight: 600, color: "#fff", background: B.navy, padding: "10px 22px", borderRadius: 8, textDecoration: "none" }}>Let's Talk</Link>
        </div>
      </Wrap>
    </nav>
  );
}
