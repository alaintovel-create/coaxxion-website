'use client';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { B, f, FadeIn, Label, H2, Wrap, DotBg, PageHero, CTASection, Quote } from '@/lib/brand';

export default function ServicePage({ data }) {
  const { label, title, desc, accent, features, approach, outcomes, aiNote, testimonial } = data;

  return (
    <div style={{ fontFamily: f.b, background: B.white, minHeight: "100vh" }}>
      <Nav />
      <PageHero label={label} title={title} desc={desc} accent={accent} />

      <section style={{ background: B.off, padding: "100px 0" }}>
        <Wrap>
          <FadeIn><Label>What We Deliver</Label><H2 style={{ marginBottom: 56, maxWidth: 560 }}>Capabilities</H2></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
            {features.map((feat, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div style={{ background: "#fff", borderRadius: 16, padding: 36, border: `1px solid ${B.light}`, borderTop: `3px solid ${accent}`, height: "100%", transition: "all 0.3s" }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.06)"}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
                >
                  <h3 style={{ fontFamily: f.b, fontSize: 18, fontWeight: 700, color: B.navy, marginBottom: 10 }}>{feat.t}</h3>
                  <p style={{ fontFamily: f.b, fontSize: 14, lineHeight: 1.65, color: B.dark }}>{feat.d}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Wrap>
      </section>

      {aiNote && (
        <section style={{ background: B.white, padding: "60px 0" }}>
          <Wrap style={{ maxWidth: 800 }}><FadeIn>
            <div style={{ padding: "28px 36px", borderRadius: 16, background: `${B.purple}05`, border: `1px solid ${B.purple}15`, display: "flex", gap: 20, alignItems: "start" }}>
              <span style={{ fontSize: 24, flexShrink: 0 }}>🧠</span>
              <div>
                <div style={{ fontFamily: f.b, fontSize: 15, fontWeight: 700, color: B.navy, marginBottom: 4 }}>AI & Automation Angle</div>
                <p style={{ fontFamily: f.b, fontSize: 14, lineHeight: 1.6, color: B.dark }}>{aiNote}</p>
              </div>
            </div>
          </FadeIn></Wrap>
        </section>
      )}

      {testimonial && (
        <section style={{ background: B.off, padding: "60px 0" }}>
          <Wrap style={{ maxWidth: 800 }}><FadeIn><Quote {...testimonial} /></FadeIn></Wrap>
        </section>
      )}

      <section style={{ background: B.white, padding: "100px 0" }}>
        <Wrap><FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
            <div>
              <Label>Our Approach</Label><H2 style={{ marginBottom: 20 }}>How we get there.</H2>
              <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: B.dark }}>{approach.desc}</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {approach.steps.map((s, i) => (
                <div key={i} style={{ display: "flex", gap: 20, alignItems: "start" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: `${accent}12`, color: accent, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: f.b, fontSize: 14, fontWeight: 700, flexShrink: 0 }}>{String(i + 1).padStart(2, "0")}</div>
                  <div>
                    <div style={{ fontFamily: f.b, fontSize: 16, fontWeight: 600, color: B.navy, marginBottom: 4 }}>{s.t}</div>
                    <div style={{ fontFamily: f.b, fontSize: 14, lineHeight: 1.6, color: B.dark }}>{s.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn></Wrap>
      </section>

      <section style={{ background: B.navy, padding: "80px 0", position: "relative", overflow: "hidden" }}>
        <DotBg />
        <Wrap style={{ position: "relative", zIndex: 1 }}><FadeIn>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Expected Outcomes</div>
            <H2 style={{ color: "#fff", fontSize: 36 }}>What you walk away with.</H2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(outcomes.length, 4)}, 1fr)`, gap: 24 }}>
            {outcomes.map((o, i) => (
              <div key={i} style={{ textAlign: "center", padding: 32, borderRadius: 16, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div style={{ fontFamily: f.d, fontSize: 36, color: B.accent, marginBottom: 8 }}>{o.m}</div>
                <div style={{ fontFamily: f.b, fontSize: 14, color: B.mid, lineHeight: 1.5 }}>{o.l}</div>
              </div>
            ))}
          </div>
        </FadeIn></Wrap>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}
