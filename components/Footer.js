'use client';
import Link from 'next/link';
import { B, f, Wrap } from '@/lib/brand';

export default function Footer() {
  const cols = [
    { t: "Transform", links: [{ n: "Advisory", p: "/advisory" }, { n: "AI Readiness", p: "/ai-readiness" }, { n: "Training", p: "/training" }] },
    { t: "Innovate", links: [{ n: "SPM", p: "/spm" }, { n: "ITSM", p: "/itsm" }, { n: "ITOM", p: "/itom" }, { n: "ITAM", p: "/itam" }, { n: "GenAI", p: "/genai" }] },
    { t: "Deliver", links: [{ n: "Implementation", p: "/implementation" }, { n: "Managed Services", p: "/managed-services" }, { n: "Consulting", p: "/consulting" }] },
    { t: "Company", links: [{ n: "About", p: "/about" }, { n: "Team", p: "/team" }, { n: "Methodology", p: "/methodology" }, { n: "Careers", p: "/careers" }, { n: "Blog", p: "/blog" }, { n: "Contact", p: "/contact" }] },
  ];

  return (
    <footer style={{ background: B.navy, borderTop: "1px solid rgba(255,255,255,0.06)", padding: "64px 0 40px" }}>
      <Wrap>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: 40, marginBottom: 56 }}>
          <div>
            <Link href="/" style={{ display: "block", marginBottom: 16 }}>
              <img src="/images/logo-footer.png" alt="Coaxxion" style={{ height: 32 }} />
            </Link>
            <p style={{ fontFamily: f.b, fontSize: 13, lineHeight: 1.6, color: B.mid, maxWidth: 280 }}>Pure-play ServiceNow partner. Process-first. AI-ready. Helping organizations turn strategic ambition into operational reality.</p>
            <p style={{ fontFamily: f.b, fontSize: 13, color: B.mid, marginTop: 16 }}>1200 McGill College Ave., Suite 2000<br />Montreal, QC H3B 4G7</p>
          </div>
          {cols.map((col, i) => (
            <div key={i}>
              <div style={{ fontFamily: f.b, fontSize: 12, fontWeight: 600, color: B.mid, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>{col.t}</div>
              {col.links.map((l, j) => (
                <Link key={j} href={l.p} style={{ display: "block", fontFamily: f.b, fontSize: 14, color: "rgba(255,255,255,0.5)", marginBottom: 12, textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "#fff"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.5)"}
                >{l.n}</Link>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: f.b, fontSize: 13, color: B.mid }}>© 2026 Coaxxion Business Solutions Inc.</span>
          <div style={{ display: "flex", gap: 20 }}>
            {[
              { n: "LinkedIn", u: "https://www.linkedin.com/company/coaxxion" },
              { n: "Facebook", u: "https://www.facebook.com/Coaxxion" },
              { n: "YouTube", u: "https://www.youtube.com/channel/UCpkQjaN7kapU2EAVL52JtCA" },
            ].map((s, i) => (
              <a key={i} href={s.u} target="_blank" rel="noopener noreferrer" style={{ fontFamily: f.b, fontSize: 13, color: "rgba(255,255,255,0.4)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#fff"}
                onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.4)"}
              >{s.n}</a>
            ))}
          </div>
        </div>
      </Wrap>
    </footer>
  );
}
