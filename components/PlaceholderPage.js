'use client';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { B, f, FadeIn, Label, Wrap, GridBg, CTASection } from '@/lib/brand';

export default function PlaceholderPage({ label, title, desc }) {
  return (
    <div style={{ fontFamily: f.b, background: B.white, minHeight: "100vh" }}>
      <Nav />
      <section style={{ background: B.white, paddingTop: 160, paddingBottom: 80, position: "relative", overflow: "hidden" }}>
        <GridBg />
        <div style={{ position: "absolute", top: "20%", right: "10%", width: 400, height: 400, borderRadius: "50%", filter: "blur(100px)", opacity: 0.06, background: `radial-gradient(circle, ${B.accent}, transparent)` }} />
        <Wrap style={{ position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 720 }}>
            <Label>{label}</Label>
            <h1 style={{ fontFamily: f.d, fontSize: 56, fontWeight: 400, lineHeight: 1.1, color: B.navy, letterSpacing: "-0.03em", margin: "0 0 20px" }}>{title}</h1>
            <p style={{ fontFamily: f.b, fontSize: 19, lineHeight: 1.65, color: B.dark, maxWidth: 580 }}>{desc}</p>
          </div>
        </Wrap>
      </section>
      <section style={{ background: B.off, padding: "120px 0", textAlign: "center" }}>
        <Wrap>
          <FadeIn>
            <div style={{ fontFamily: f.b, fontSize: 16, color: B.mid, marginBottom: 16 }}>This page is coming soon.</div>
            <a href="/contact" style={{ fontFamily: f.b, fontSize: 15, fontWeight: 600, color: B.blue, textDecoration: "none" }}>Contact us to learn more →</a>
          </FadeIn>
        </Wrap>
      </section>
      <CTASection />
      <Footer />
    </div>
  );
}
