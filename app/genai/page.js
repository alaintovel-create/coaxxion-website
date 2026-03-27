'use client';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { B, f, FadeIn, Label, H2, Wrap, DotBg, GridBg, PageHero, CTASection } from '@/lib/brand';

export default function GenAIPage() {
  return (
    <div style={{ fontFamily: f.b, background: B.white, minHeight: "100vh" }}>
      <Nav />
      <PageHero label="GenAI & Intelligent Automation" title="Smarter automation. Governed intelligence. Built on process." desc="We help organizations deploy ServiceNow's AI capabilities — from Predictive Intelligence and Now Assist to AI-powered workflows — on the process-first foundations that make them work." accent={B.purple} />

      <section style={{ background: B.off, padding: "100px 0" }}>
        <Wrap>
          <FadeIn><Label>Capabilities</Label><H2 style={{ marginBottom: 56, maxWidth: 600 }}>AI that works because the foundation is right.</H2></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
            {[
              { t: "Predictive Intelligence", d: "ML-powered categorization, routing, and recommendations that learn from your data." },
              { t: "Now Assist & GenAI", d: "Case summarization, knowledge generation, code assist, and conversational AI across the platform." },
              { t: "Virtual Agent", d: "Conversational AI resolving common requests 24/7 in English and French." },
              { t: "AI-Powered Workflows", d: "Flow Designer with AI actions, intelligent approvals, and predictive escalation." },
              { t: "AI Readiness Assessment", d: "Structured evaluation of your data, process, and platform maturity for AI deployment." },
              { t: "Process Mining & Optimization", d: "Discover bottlenecks, model improvements, and measure the impact of AI interventions." },
            ].map((feat, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div style={{ background: "#fff", borderRadius: 16, padding: 36, border: `1px solid ${B.light}`, borderTop: `3px solid ${B.purple}`, height: "100%", transition: "all 0.3s" }}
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

      {/* AI PHILOSOPHY */}
      <section style={{ background: B.white, padding: "100px 0" }}>
        <Wrap><FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
            <div>
              <Label>Our AI Philosophy</Label>
              <H2 style={{ marginBottom: 20 }}>Process first. AI second. Always.</H2>
              <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: B.dark }}>We see too many organizations rush to deploy AI on broken processes. The result is faster garbage — not better outcomes. Our approach ensures the foundations are right before intelligence is layered on top.</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { s: "1", t: "Clean the Data", d: "CMDB accuracy, knowledge quality, incident hygiene." },
                { s: "2", t: "Fix the Process", d: "Governed workflows that AI can operate within." },
                { s: "3", t: "Configure the Platform", d: "Architecture that supports AI features natively." },
                { s: "4", t: "Layer Intelligence", d: "Predictive Intelligence, Now Assist, Virtual Agent." },
                { s: "5", t: "Advance Maturity", d: "Continuous optimization and readiness for what's next." },
              ].map((step, i) => (
                <div key={i} style={{ display: "flex", gap: 16, alignItems: "start", marginBottom: 4 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: `${B.purple}12`, color: B.purple, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: f.b, fontSize: 14, fontWeight: 700, flexShrink: 0 }}>{step.s}</div>
                  <div><div style={{ fontFamily: f.b, fontSize: 15, fontWeight: 600, color: B.navy, marginBottom: 2 }}>{step.t}</div><div style={{ fontFamily: f.b, fontSize: 13, color: B.dark, lineHeight: 1.5 }}>{step.d}</div></div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn></Wrap>
      </section>

      {/* WHAT'S COMING */}
      <section style={{ background: B.navy, padding: "80px 0", position: "relative", overflow: "hidden" }}>
        <DotBg opacity={0.03} />
        <Wrap style={{ position: "relative", zIndex: 1 }}><FadeIn>
          <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
            <div style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.purple, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>What's Coming</div>
            <H2 style={{ color: "#fff", fontSize: 36, marginBottom: 20 }}>The platform is going agentic. We're preparing our clients.</H2>
            <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: B.mid, marginBottom: 40 }}>
              ServiceNow has launched its Autonomous Workforce — role-based AI specialists that execute work end-to-end, coordinated by the AI Agent Orchestrator and governed by the AI Control Tower. The organizations that will succeed are building the foundations today.
            </p>
            <div style={{ display: "flex", gap: 32, justifyContent: "center", flexWrap: "wrap" }}>
              {[
                { name: "Autonomous Workforce", desc: "AI specialists executing L1 support, HR, security" },
                { name: "AI Agent Orchestrator", desc: "Multi-agent coordination for complex workflows" },
                { name: "AI Control Tower", desc: "Enterprise-wide AI governance and monitoring" },
              ].map((item, i) => (
                <div key={i} style={{ textAlign: "center", maxWidth: 200 }}>
                  <div style={{ fontFamily: f.b, fontSize: 15, fontWeight: 600, color: B.purple, marginBottom: 4 }}>{item.name}</div>
                  <div style={{ fontFamily: f.b, fontSize: 12, color: B.mid, lineHeight: 1.4 }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn></Wrap>
      </section>

      <CTASection headline="Ready to start your AI journey the right way?" sub="Whether you're deploying Now Assist today or preparing for agentic workflows tomorrow — the foundations matter most." />
      <Footer />
    </div>
  );
}
