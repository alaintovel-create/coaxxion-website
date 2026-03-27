'use client';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { B, f, FadeIn, Label, H2, Wrap, DotBg, GridBg, CTASection } from '@/lib/brand';

export default function AIReadyPage() {
  return (
    <div style={{ fontFamily: f.b, background: B.white, minHeight: "100vh" }}>
      <Nav />
      <section style={{ background: B.white, paddingTop: 160, paddingBottom: 80, position: "relative", overflow: "hidden" }}>
        <GridBg />
        <div style={{ position: "absolute", top: "20%", right: "10%", width: 400, height: 400, borderRadius: "50%", filter: "blur(100px)", opacity: 0.06, background: `radial-gradient(circle, ${B.purple}, transparent)` }} />
        <Wrap style={{ position: "relative", zIndex: 1 }}><div style={{ maxWidth: 720 }}>
          <Label>Transform → AI Readiness Assessment</Label>
          <h1 style={{ fontFamily: f.d, fontSize: 56, fontWeight: 400, lineHeight: 1.1, color: B.navy, letterSpacing: "-0.03em", margin: "0 0 20px" }}>Know where you actually are. Not where you want to be.</h1>
          <p style={{ fontFamily: f.b, fontSize: 19, lineHeight: 1.65, color: B.dark, maxWidth: 580 }}>A structured assessment of your ServiceNow platform maturity, data foundations, and organizational readiness for GenAI and intelligent automation — so you invest in the right things in the right order.</p>
        </div></Wrap>
      </section>

      <section style={{ background: B.off, padding: "100px 0" }}>
        <Wrap>
          <FadeIn><Label>Six Dimensions</Label><H2 style={{ marginBottom: 56, maxWidth: 600 }}>We assess what matters for AI readiness.</H2></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {[
              { n: "01", t: "Data Foundation", d: "CMDB accuracy, knowledge base quality, incident data hygiene, asset record completeness. AI is only as good as its inputs.", c: B.accent },
              { n: "02", t: "Process Maturity", d: "Are workflows documented, governed, and enforced in ServiceNow — or tribal knowledge running on spreadsheets and email?", c: B.blue },
              { n: "03", t: "Platform Architecture", d: "Instance health, upgrade readiness, integration landscape, customization debt, and performance baseline.", c: B.purple },
              { n: "04", t: "AI Capability Baseline", d: "What's deployed today? Predictive Intelligence, Now Assist, Virtual Agent? How well is it configured and adopted?", c: B.green },
              { n: "05", t: "Governance Readiness", d: "Do you have the frameworks to govern AI-powered automation? Policy enforcement, audit trails, escalation rules, change management.", c: B.amber },
              { n: "06", t: "Organizational Change", d: "Is your team ready for AI in their workflows? Skills gaps, cultural readiness, executive sponsorship, and change management capacity.", c: B.teal },
            ].map((dim, i) => (
              <FadeIn key={i} delay={i * 0.06}>
                <div style={{ background: "#fff", borderRadius: 16, padding: 32, border: `1px solid ${B.light}`, borderLeft: `4px solid ${dim.c}`, height: "100%", transition: "all 0.3s" }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.06)"}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
                >
                  <div style={{ display: "flex", gap: 16, alignItems: "start" }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: `${dim.c}12`, color: dim.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: f.b, fontSize: 14, fontWeight: 700, flexShrink: 0 }}>{dim.n}</div>
                    <div>
                      <h3 style={{ fontFamily: f.b, fontSize: 18, fontWeight: 700, color: B.navy, marginBottom: 8 }}>{dim.t}</h3>
                      <p style={{ fontFamily: f.b, fontSize: 14, lineHeight: 1.65, color: B.dark }}>{dim.d}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Wrap>
      </section>

      <section style={{ background: B.navy, padding: "80px 0", position: "relative", overflow: "hidden" }}>
        <DotBg />
        <Wrap style={{ position: "relative", zIndex: 1 }}><FadeIn>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Deliverables</div>
            <H2 style={{ color: "#fff", fontSize: 36 }}>What you walk away with.</H2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {[
              "AI Maturity Score across all six dimensions",
              "Gap analysis with prioritized recommendations",
              "Phased roadmap from current state to intelligent automation",
              "Quick-win identification for immediate value",
              "Executive presentation with business case",
              "Go / no-go decision framework for AI feature deployment",
            ].map((d, i) => (
              <div key={i} style={{ padding: "20px 24px", borderRadius: 14, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: 12, alignItems: "start" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: B.accent, flexShrink: 0, marginTop: 6 }} />
                <div style={{ fontFamily: f.b, fontSize: 14, color: B.mid, lineHeight: 1.5 }}>{d}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <div style={{ fontFamily: f.b, fontSize: 14, color: B.mid }}>Typical Timeline: <strong style={{ color: "#fff" }}>4–6 weeks</strong></div>
          </div>
        </FadeIn></Wrap>
      </section>

      <CTASection headline="Stop guessing. Start knowing." sub="Most organizations are further from AI-ready than they think — and closer than they fear. Let's find out where you stand." />
      <Footer />
    </div>
  );
}
