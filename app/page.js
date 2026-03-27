'use client';
import { useState, useEffect, useRef } from "react";
import Link from 'next/link';

const B = {
  navy: "#0A1628", deepBlue: "#0F2341", blue: "#1B4F8A",
  accent: "#00B4D8", teal: "#0891B2",
  white: "#FFFFFF", off: "#F7F9FC", light: "#E8EDF3",
  mid: "#94A3B8", dark: "#475569", text: "#1E293B",
  purple: "#6366F1", green: "#059669", amber: "#D97706", red: "#DC2626",
};
const f = { d: "'Instrument Serif', Georgia, serif", b: "'DM Sans', sans-serif" };

const LOGO_NAV = "/images/logo-nav.png";
const LOGO_FOOTER = "/images/logo-footer.png";
const BADGE_SN = "/images/badge-servicenow.png";

/* UTILS */
function FadeIn({ children, delay = 0 }) {
  const [v, setV] = useState(false); const ref = useRef(null);
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: 0.08 }); if (ref.current) o.observe(ref.current); return () => o.disconnect(); }, []);
  return <div ref={ref} style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(28px)", transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>{children}</div>;
}
function Counter({ end, suffix = "" }) {
  const [c, setC] = useState(0); const [go, setGo] = useState(false); const ref = useRef(null);
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setGo(true); }, { threshold: 0.3 }); if (ref.current) o.observe(ref.current); return () => o.disconnect(); }, []);
  useEffect(() => { if (!go) return; const s = end / 125; let cur = 0; const t = setInterval(() => { cur += s; if (cur >= end) { setC(end); clearInterval(t); } else setC(Math.floor(cur)); }, 16); return () => clearInterval(t); }, [go, end]);
  return <span ref={ref}>{c}{suffix}</span>;
}
const Label = ({ children }) => <div style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>{children}</div>;
const H2 = ({ children, style: s = {} }) => <h2 style={{ fontFamily: f.d, fontSize: 48, fontWeight: 400, color: B.navy, lineHeight: 1.12, letterSpacing: "-0.025em", margin: 0, ...s }}>{children}</h2>;
const Wrap = ({ children, style: s = {} }) => <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", ...s }}>{children}</div>;
const DotBg = ({ opacity = 0.04 }) => <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none", backgroundImage: `radial-gradient(circle at 2px 2px, ${B.accent} 1px, transparent 0)`, backgroundSize: "28px 28px" }} />;
const GridBg = ({ opacity = 0.03 }) => <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none", backgroundImage: `linear-gradient(${B.navy} 1px, transparent 1px), linear-gradient(90deg, ${B.navy} 1px, transparent 1px)`, backgroundSize: "60px 60px" }} />;

function Quote({ text, name, role, org }) {
  return <div style={{ background: B.off, borderRadius: 16, padding: "36px 40px", borderLeft: `4px solid ${B.accent}`, margin: "40px 0" }}>
    <p style={{ fontFamily: f.d, fontSize: 22, fontWeight: 400, color: B.navy, lineHeight: 1.45, fontStyle: "italic", marginBottom: 16 }}>"{text}"</p>
    <div style={{ fontFamily: f.b, fontSize: 14, fontWeight: 600, color: B.dark }}>{name}</div>
    <div style={{ fontFamily: f.b, fontSize: 13, color: B.mid }}>{role}{role && org ? ", " : ""}{org}</div>
  </div>;
}

function PageHero({ label, title, desc, accent = B.accent }) {
  return <section style={{ background: B.white, paddingTop: 160, paddingBottom: 80, position: "relative", overflow: "hidden" }}>
    <GridBg /><div style={{ position: "absolute", top: "20%", right: "10%", width: 400, height: 400, borderRadius: "50%", filter: "blur(100px)", opacity: 0.06, background: `radial-gradient(circle, ${accent}, transparent)` }} />
    <Wrap style={{ position: "relative", zIndex: 1 }}><div style={{ maxWidth: 720 }}><Label>{label}</Label><h1 style={{ fontFamily: f.d, fontSize: 56, fontWeight: 400, lineHeight: 1.1, color: B.navy, letterSpacing: "-0.03em", margin: "0 0 20px" }}>{title}</h1><p style={{ fontFamily: f.b, fontSize: 19, lineHeight: 1.65, color: B.dark, maxWidth: 580 }}>{desc}</p></div></Wrap>
  </section>;
}

function CTASection({ setPage, headline, sub }) {
  return <section style={{ background: B.navy, padding: "120px 0", position: "relative", overflow: "hidden" }}>
    <DotBg /><Wrap style={{ textAlign: "center", position: "relative", zIndex: 1, maxWidth: 800 }}>
      <FadeIn><H2 style={{ color: "#fff", fontSize: 50, marginBottom: 20 }}>{headline || "Ready to accelerate your transformation?"}</H2>
        <p style={{ fontFamily: f.b, fontSize: 18, lineHeight: 1.6, color: B.mid, marginBottom: 40, maxWidth: 540, margin: "0 auto 40px" }}>{sub || "Let's talk about what's possible when process clarity meets platform power — and intelligent automation."}</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
          <span onClick={() => { setPage("contact"); window.scrollTo({ top: 0, behavior: "smooth" }); }} style={{ fontFamily: f.b, fontSize: 16, fontWeight: 600, color: B.navy, background: "#fff", padding: "16px 36px", borderRadius: 10, cursor: "pointer" }}>Start a Conversation</span>
          <a href="tel:+15143602080" style={{ fontFamily: f.b, fontSize: 16, fontWeight: 500, color: "#fff", border: "1px solid rgba(255,255,255,0.2)", padding: "16px 36px", borderRadius: 10, textDecoration: "none" }}>+1 (514) 360-2080</a>
        </div></FadeIn></Wrap></section>;
}

/* ═══════════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════════ */
function Nav({ setPage }) {
  const [scrolled, setScrolled] = useState(false); const [dd, setDd] = useState(null);
  useEffect(() => { const h = () => setScrolled(window.scrollY > 40); window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h); }, []);
  const menus = [
    { label: "Transform", items: [{ n: "Advisory", p: "advisory" }, { n: "AI Readiness Assessment", p: "aiready" }, { n: "Training", p: "training" }] },
    { label: "Innovate", items: [{ n: "SPM", p: "spm" }, { n: "ITOM", p: "itom" }, { n: "ITAM", p: "itam" }, { n: "ITSM", p: "itsm" }, { n: "App Development", p: "appdev" }, { n: "GenAI & Intelligent Automation", p: "genai" }] },
    { label: "Deliver", items: [{ n: "Implementation", p: "implementation" }, { n: "Managed Services", p: "managed" }, { n: "Consulting", p: "consulting" }] },
    { label: "Industries", items: [{ n: "All Industries", p: "industries" }] },
    { label: "Insights", items: [{ n: "Case Studies", p: "cases" }, { n: "Blog", p: "blog" }, { n: "Resources", p: "resources" }] },
    { label: "Company", items: [{ n: "About Us", p: "about" }, { n: "Our Team", p: "team" }, { n: "Methodology", p: "method" }, { n: "Partnerships", p: "partners" }, { n: "Careers", p: "careers" }, { n: "FAQ", p: "faq" }, { n: "Contact", p: "contact" }] },
  ];
  const go = (p) => { setPage(p); setDd(null); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, background: scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.6)", backdropFilter: "blur(12px)", borderBottom: scrolled ? "1px solid rgba(0,0,0,0.06)" : "1px solid transparent", transition: "all 0.3s", padding: scrolled ? "10px 0" : "16px 0" }}>
    <Wrap style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ cursor: "pointer" }} onClick={() => go("home")}>
        <img src={LOGO_NAV} alt="Coaxxion" style={{ height: 36 }} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        {menus.map((m, i) => (
          <div key={i} style={{ position: "relative" }} onMouseEnter={() => setDd(i)} onMouseLeave={() => setDd(null)}>
            <span style={{ fontFamily: f.b, fontSize: 13.5, fontWeight: 500, color: B.text, cursor: "pointer", padding: "8px 0", borderBottom: dd === i ? `2px solid ${B.accent}` : "2px solid transparent", transition: "all 0.2s" }}>{m.label}</span>
            {dd === i && <div style={{ position: "absolute", top: "100%", left: -16, paddingTop: 8, minWidth: 250, zIndex: 100 }}>
              <div style={{ background: "#fff", borderRadius: 12, padding: "8px 0", boxShadow: "0 12px 40px rgba(0,0,0,0.12)", border: "1px solid rgba(0,0,0,0.06)" }}>
                {m.items.map((sub, j) => <div key={j} onClick={() => go(sub.p)} style={{ padding: "10px 20px", fontSize: 14, fontFamily: f.b, color: B.text, cursor: "pointer", transition: "all 0.15s" }}
                  onMouseEnter={e => { e.target.style.background = B.off; e.target.style.color = B.blue; }}
                  onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = B.text; }}
                >{sub.n}</div>)}
              </div></div>}
          </div>
        ))}
        <div onClick={() => go("contact")} style={{ fontFamily: f.b, fontSize: 13.5, fontWeight: 600, color: "#fff", background: B.navy, padding: "10px 22px", borderRadius: 8, cursor: "pointer" }}>Let's Talk</div>
      </div>
    </Wrap>
  </nav>;
}

/* ═══════════════════════════════════════════
   HOME PAGE — PROCESS-FIRST HERO, AI WOVEN IN
   ═══════════════════════════════════════════ */
function HomePage({ setPage }) {
  const go = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return <>
    {/* HERO — PROCESS-FIRST */}
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", background: B.white, position: "relative", overflow: "hidden" }}>
      <GridBg />
      <div style={{ position: "absolute", top: "10%", right: "5%", width: 500, height: 500, borderRadius: "50%", filter: "blur(120px)", opacity: 0.07, background: `radial-gradient(circle, ${B.accent}, transparent)` }} />
      <Wrap style={{ paddingTop: 140, paddingBottom: 80, width: "100%", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: `${B.accent}12`, border: `1px solid ${B.accent}30`, borderRadius: 100, padding: "6px 16px", marginBottom: 28, animation: "fadeIn 0.6s ease forwards" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: B.accent }} />
              <span style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.teal, letterSpacing: "0.02em" }}>Pure-Play ServiceNow Partner</span>
            </div>
            <h1 style={{ fontFamily: f.d, fontSize: 60, fontWeight: 400, lineHeight: 1.08, color: B.navy, margin: "0 0 24px", letterSpacing: "-0.03em", animation: "fadeIn 0.8s ease 0.1s forwards", opacity: 0 }}>
              We turn strategic{" "}
              <span style={{ position: "relative", display: "inline-block" }}>
                ambition
                <svg style={{ position: "absolute", bottom: -4, left: 0, width: "100%", height: 12 }} viewBox="0 0 200 12"><path d="M2 8 Q50 2 100 6 T198 4" stroke={B.accent} strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
              </span>{" "}into operational reality.
            </h1>
            <p style={{ fontFamily: f.b, fontSize: 19, lineHeight: 1.65, color: B.dark, margin: "0 0 40px", maxWidth: 540, animation: "fadeIn 0.8s ease 0.2s forwards", opacity: 0 }}>
              ServiceNow done right — connecting portfolio management, IT operations, asset governance and service delivery into one platform, with the process foundations AI demands.
            </p>
            <div style={{ display: "flex", gap: 16, animation: "fadeIn 0.8s ease 0.3s forwards", opacity: 0 }}>
              <span onClick={() => go("contact")} style={{ fontFamily: f.b, fontSize: 15, fontWeight: 600, color: "#fff", background: B.navy, padding: "14px 32px", borderRadius: 10, cursor: "pointer", boxShadow: "0 4px 16px rgba(10,22,40,0.2)" }}>Start a Conversation</span>
              <span onClick={() => go("method")} style={{ fontFamily: f.b, fontSize: 15, fontWeight: 500, color: B.navy, padding: "14px 24px", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>See How We Work →</span>
            </div>
          </div>
          {/* RIGHT — STATS + AI SIGNAL */}
          <div style={{ animation: "fadeIn 0.9s ease 0.3s forwards", opacity: 0 }}>
            <div style={{ background: B.navy, borderRadius: 24, padding: 48, position: "relative", overflow: "hidden" }}>
              <DotBg opacity={0.06} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 32 }}>Proven Track Record</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
                  {[{ v: 75, s: "+", l: "ServiceNow Projects" }, { v: 30, s: "+", l: "Certifications" }, { v: 100, s: "%", l: "ServiceNow Focused" }, { v: 0, l: "CSAT Score", dec: true }].map((st, i) => (
                    <div key={i} style={{ borderLeft: `2px solid ${B.accent}30`, paddingLeft: 20 }}>
                      <div style={{ fontFamily: f.d, fontSize: 44, fontWeight: 400, color: "#fff", lineHeight: 1, marginBottom: 6 }}>{st.dec ? "4.5" : <Counter end={st.v} suffix={st.s} />}</div>
                      <div style={{ fontFamily: f.b, fontSize: 13, color: B.mid, fontWeight: 500 }}>{st.l}</div>
                    </div>
                  ))}
                </div>
                {/* AI signal — subtle, not hero */}
                <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: 16 }}>
                  <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>⚡</div>
                    <div><div style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: "#fff" }}>Bilingual</div><div style={{ fontFamily: f.b, fontSize: 11, color: B.mid }}>EN & FR</div></div>
                  </div>
                  <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: `${B.purple}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🧠</div>
                    <div><div style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: "#fff" }}>AI-Ready</div><div style={{ fontFamily: f.b, fontSize: 11, color: B.mid }}>GenAI & Automation</div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Wrap>
    </section>

    {/* DIFFERENTIATOR */}
    <section style={{ background: B.off, padding: "48px 0", borderTop: `1px solid ${B.light}`, borderBottom: `1px solid ${B.light}` }}>
      <Wrap><div style={{ display: "flex", justifyContent: "center", gap: 52, flexWrap: "wrap" }}>
        {["Process-First Philosophy", "Senior Architecture-Led", "Co-Design Partnership", "GenAI & Automation", "One Governed Ecosystem"].map((d, i) => (
          <FadeIn key={i} delay={i * 0.06}><div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ color: i === 3 ? B.purple : B.accent, fontSize: 8 }}>◆</span>
            <span style={{ fontFamily: f.b, fontSize: 14, fontWeight: 600, color: B.navy }}>{d}</span>
          </div></FadeIn>
        ))}
      </div></Wrap>
    </section>

    {/* METHODOLOGY PREVIEW */}
    <section style={{ background: B.white, padding: "120px 0" }}>
      <Wrap>
        <FadeIn>
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 56px" }}>
            <Label>The Co-Action Framework™</Label>
            <H2 style={{ marginBottom: 12 }}>Our methodology is our IP.</H2>
            <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.6, color: B.dark }}>A proven, five-phase approach from discovery through sustained value — designed to build the process foundations today that enable intelligent automation tomorrow.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }}>
            {[
              { n: "01", name: "Discover", desc: "Assess current state, data quality & readiness", color: B.accent },
              { n: "02", name: "Align", desc: "Map objectives to platform capabilities", color: B.blue },
              { n: "03", name: "Co-Design", desc: "Architect solutions with your team", color: B.purple },
              { n: "04", name: "Deliver", desc: "Implement with embedded knowledge transfer", color: B.green },
              { n: "05", name: "Evolve", desc: "Optimize, automate & advance AI maturity", color: B.amber },
            ].map((p, i) => (
              <div key={i} style={{ background: B.off, borderRadius: 16, padding: "24px 20px", borderTop: `4px solid ${p.color}`, textAlign: "center", transition: "all 0.3s" }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
              >
                <div style={{ fontFamily: f.b, fontSize: 12, fontWeight: 700, color: p.color, letterSpacing: "0.1em", marginBottom: 6 }}>PHASE {p.n}</div>
                <div style={{ fontFamily: f.d, fontSize: 22, color: B.navy, marginBottom: 6 }}>{p.name}</div>
                <div style={{ fontFamily: f.b, fontSize: 12, color: B.dark, lineHeight: 1.5 }}>{p.desc}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}><span onClick={() => go("method")} style={{ fontFamily: f.b, fontSize: 14, fontWeight: 600, color: B.blue, cursor: "pointer" }}>Explore the full methodology →</span></div>
        </FadeIn>
      </Wrap>
    </section>

    {/* SERVICES — AI WOVEN IN NATURALLY */}
    <section style={{ background: B.off, padding: "120px 0" }}>
      <Wrap>
        <FadeIn><div style={{ maxWidth: 640, marginBottom: 56 }}><Label>How We Work</Label><H2 style={{ marginBottom: 12 }}>Three phases. One connected platform. AI-ready from day one.</H2></div></FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
          {[
            { title: "Transform", desc: "Advisory, AI readiness assessment, and training that align your business goals to the ServiceNow platform — with intelligent automation built into every roadmap.", items: ["Strategic Advisory", "AI Readiness Assessment", "Roadmap & Governance", "Training & Enablement"], color: B.accent, page: "advisory" },
            { title: "Innovate", desc: "From SPM to ITSM to GenAI-powered automation — we connect domains into one governed ecosystem. Not siloed modules, but integrated capability.", items: ["SPM", "ITOM", "ITAM", "ITSM", "GenAI & Automation"], color: B.purple, page: "spm" },
            { title: "Deliver", desc: "Senior architects lead every engagement. We build the process and data foundations today that enable intelligent automation tomorrow.", items: ["Implementation", "Managed Services", "Consulting", "Optimization"], color: B.green, page: "implementation" },
          ].map((s, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div style={{ background: "#fff", borderRadius: 18, padding: 36, border: `1px solid ${B.light}`, height: "100%", transition: "all 0.3s" }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.06)"}
                onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
              >
                <div style={{ fontFamily: f.d, fontSize: 28, color: B.navy, marginBottom: 12 }}>{s.title}</div>
                <p style={{ fontFamily: f.b, fontSize: 14, lineHeight: 1.65, color: B.dark, marginBottom: 20 }}>{s.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
                  {s.items.map((item, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: f.b, fontSize: 14, fontWeight: 500, color: B.navy }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: s.color, flexShrink: 0 }} />{item}
                    </div>
                  ))}
                </div>
                <span onClick={() => go(s.page)} style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: s.color, cursor: "pointer" }}>Explore →</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </Wrap>
    </section>

    {/* WHY COAXXION — PROCESS-FIRST AS AI ENABLER */}
    <section style={{ background: B.white, padding: "120px 0" }}>
      <Wrap>
        <FadeIn>
          <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 64px" }}>
            <Label>Why Coaxxion</Label>
            <H2>Not another implementation shop.</H2>
          </div>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {[
            { title: "Process Before Platform", desc: "Technology only creates value when anchored in process clarity. We design the workflow first, then configure the platform — creating the governed foundations that intelligent automation demands.", icon: "⬡" },
            { title: "Senior-Led Delivery", desc: "No bait-and-switch. Every engagement is led by experienced ServiceNow architects who stay through the full lifecycle — from advisory through go-live and beyond.", icon: "△" },
            { title: "AI-Ready Architecture", desc: "Every implementation we deliver builds the data quality, process maturity, and governance frameworks needed for GenAI, Predictive Intelligence, and the agentic workflows ahead.", icon: "◇" },
            { title: "Connected Ecosystem", desc: "ITSM, ITOM, ITAM, SPM — we don't implement modules in isolation. We connect domains into one governed operating model with a unified data foundation.", icon: "○" },
          ].map((c, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div style={{ background: B.off, borderRadius: 16, padding: 40, border: `1px solid ${B.light}`, transition: "all 0.3s", height: "100%" }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.06)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ width: 48, height: 48, borderRadius: 12, background: `${B.accent}10`, color: B.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 20 }}>{c.icon}</div>
                <h3 style={{ fontFamily: f.b, fontSize: 20, fontWeight: 700, color: B.navy, marginBottom: 12 }}>{c.title}</h3>
                <p style={{ fontFamily: f.b, fontSize: 15, lineHeight: 1.65, color: B.dark }}>{c.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Wrap>
    </section>

    {/* AI MATURITY — EDUCATION NOT SELLING */}
    <section style={{ background: B.navy, padding: "100px 0", position: "relative", overflow: "hidden" }}>
      <DotBg opacity={0.03} />
      <Wrap style={{ position: "relative", zIndex: 1 }}>
        <FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
            <div>
              <div style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.purple, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Where the Platform is Heading</div>
              <H2 style={{ color: "#fff", fontSize: 40, marginBottom: 20 }}>The enterprise is going agentic. Are your foundations ready?</H2>
              <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: B.mid, marginBottom: 20 }}>
                ServiceNow is rapidly evolving from workflow automation to an AI platform — with autonomous agents, multi-agent orchestration, and an AI Control Tower for enterprise governance. The organizations that will lead this shift are the ones investing in clean data, governed processes, and platform maturity today.
              </p>
              <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: B.mid, marginBottom: 28 }}>
                That's the work we do. Every Coaxxion engagement builds the foundations that make intelligent automation possible — so when you're ready to deploy Now Assist, Predictive Intelligence, or agentic workflows, the platform is ready too.
              </p>
              <span onClick={() => go("genai")} style={{ fontFamily: f.b, fontSize: 14, fontWeight: 600, color: B.purple, cursor: "pointer" }}>Explore our GenAI & Automation capabilities →</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { phase: "Phase 1-2", name: "Scripted & Predictive", desc: "Rule-based workflows, ML categorization and routing. Where most organizations are today.", color: B.mid, status: "most orgs" },
                { phase: "Phase 3", name: "Generative AI", desc: "Now Assist, case summarization, Virtual Agent, code assist, knowledge generation.", color: B.accent, status: "early adopters" },
                { phase: "Phase 4", name: "Agentic Workflows", desc: "Autonomous AI specialists, multi-agent orchestration, AI Control Tower governance.", color: B.purple, status: "emerging" },
              ].map((p, i) => (
                <div key={i} style={{ padding: "18px 22px", borderRadius: 14, background: "rgba(255,255,255,0.04)", border: `1px solid ${p.color}20`, borderLeft: `4px solid ${p.color}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                    <span style={{ fontFamily: f.b, fontSize: 14, fontWeight: 700, color: p.color }}>{p.phase}: {p.name}</span>
                    <span style={{ fontFamily: f.b, fontSize: 11, fontWeight: 600, color: p.color, background: p.color + "15", padding: "2px 8px", borderRadius: 4 }}>{p.status}</span>
                  </div>
                  <div style={{ fontFamily: f.b, fontSize: 13, color: B.mid, lineHeight: 1.5 }}>{p.desc}</div>
                </div>
              ))}
              <div style={{ padding: "16px 22px", borderRadius: 14, background: `${B.purple}08`, border: `1px dashed ${B.purple}30`, marginTop: 4 }}>
                <p style={{ fontFamily: f.b, fontSize: 13, color: B.mid, lineHeight: 1.5 }}>
                  <strong style={{ color: "#fff" }}>Our role:</strong> We help you assess where you are honestly, build the foundations for each phase, and advance your AI maturity at a pace that matches your organizational readiness.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </Wrap>
    </section>


    {/* INDUSTRIES */}
    <section style={{ background: B.white, padding: "100px 0" }}>
      <Wrap>
        <FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
            <div>
              <Label>Industries</Label>
              <H2 style={{ marginBottom: 16 }}>Built for your reality.</H2>
              <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.65, color: B.dark }}>We tailor the Now Platform to match your sector's DNA — regulations, standards, and expectations included.</p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignContent: "start" }}>
              {["Public Sector", "Energy & Utilities", "Financial Services", "Healthcare", "Transportation", "Education", "Manufacturing", "Media & Telecom", "Retail", "Legal"].map((ind, i) => (
                <span key={i} onClick={() => go("industries")} style={{ fontFamily: f.b, fontSize: 14, fontWeight: 500, color: B.navy, background: B.off, border: `1px solid ${B.light}`, padding: "10px 20px", borderRadius: 100, cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.target.style.background = B.navy; e.target.style.color = "#fff"; e.target.style.borderColor = B.navy; }}
                  onMouseLeave={e => { e.target.style.background = B.off; e.target.style.color = B.navy; e.target.style.borderColor = B.light; }}
                >{ind}</span>
              ))}
            </div>
          </div>
        </FadeIn>
      </Wrap>
    </section>

    {/* SERVICENOW PARTNERSHIP */}
    <section style={{ background: B.white, padding: "60px 0", borderTop: `1px solid ${B.light}` }}>
      <Wrap>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48 }}>
            <img src={BADGE_SN} alt="ServiceNow Specialist Partner - Consulting & Implementation" style={{ width: 100, height: 100, objectFit: "contain" }} />
            <div>
              <div style={{ fontFamily: f.b, fontSize: 18, fontWeight: 700, color: B.navy, marginBottom: 4 }}>ServiceNow Specialist Partner</div>
              <div style={{ fontFamily: f.b, fontSize: 14, color: B.dark }}>Consulting & Implementation — 30+ team certifications including CSA, CIS-ITSM, CIS-SPM, CIS-ITOM, and CAD</div>
            </div>
          </div>
        </FadeIn>
      </Wrap>
    </section>

    {/* CLIENTS */}
    <section style={{ background: B.off, padding: "72px 0", borderTop: `1px solid ${B.light}` }}>
      <Wrap><FadeIn>
        <div style={{ textAlign: "center", marginBottom: 36 }}><span style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.mid, letterSpacing: "0.08em", textTransform: "uppercase" }}>Trusted by leading Canadian organizations</span></div>
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 20 }}>
          {["Via Rail", "Deloitte", "Raymond Chabot", "SAIT", "Hydro-Québec", "CN Rail", "BDC", "NAV Canada", "PSP Investments", "Bombardier", "CBC/Radio-Canada"].map((c, i) => (
            <div key={i} style={{ padding: "14px 24px", background: "#fff", borderRadius: 10, border: `1px solid ${B.light}`, fontFamily: f.b, fontSize: 14, fontWeight: 600, color: B.mid, transition: "all 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.color = B.navy}
              onMouseLeave={e => e.currentTarget.style.color = B.mid}
            >{c}</div>
          ))}
        </div>
      </FadeIn></Wrap>
    </section>

    <CTASection setPage={setPage} />
  </>;
}

/* ═══════════════════════════════════════════
   GENAI & INTELLIGENT AUTOMATION PAGE
   Positioned as current capability + forward vision
   ═══════════════════════════════════════════ */
function GenAIPage({ setPage }) {
  const go = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return <>
    <PageHero label="GenAI & Intelligent Automation" title="Smarter automation. Governed intelligence. Built on process." desc="We help organizations deploy ServiceNow's AI capabilities — from Predictive Intelligence and Now Assist to AI-powered workflows — on the process-first foundations that make them work." accent={B.purple} />

    {/* WHAT WE DELIVER TODAY */}
    <section style={{ background: B.off, padding: "100px 0" }}>
      <Wrap><FadeIn>
        <Label>What We Deliver</Label>
        <H2 style={{ marginBottom: 48, maxWidth: 560 }}>AI capabilities we deploy today.</H2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
          {[
            { title: "Predictive Intelligence", desc: "ML-powered auto-categorization, assignment, and priority prediction. Reduce manual triage by up to 80% while improving accuracy and SLA performance.", icon: "🧠" },
            { title: "Now Assist & GenAI", desc: "Case summarization, knowledge article generation, code assist, and conversational AI embedded directly into ITSM, CSM, and HR workflows.", icon: "⚡" },
            { title: "Virtual Agent", desc: "Conversational AI that resolves common requests through natural language. Bilingual. Integrated with your service catalog and knowledge base.", icon: "💬" },
            { title: "AI-Powered Workflows", desc: "Intelligent routing, approval automation, and decision support embedded in Flow Designer — making every workflow smarter without ripping and replacing.", icon: "🔄" },
            { title: "AI Readiness Assessment", desc: "Structured evaluation of your data, process, and platform maturity across six dimensions — so you invest in the right AI capabilities in the right order.", icon: "📊" },
            { title: "Process Mining & Optimization", desc: "Analyze actual process execution data to find bottlenecks, compliance gaps, and automation opportunities before deploying AI on top.", icon: "🔍" },
          ].map((feat, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 16, padding: 36, border: `1px solid ${B.light}`, borderTop: `3px solid ${B.purple}`, height: "100%", transition: "all 0.3s" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.06)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
            >
              <div style={{ fontSize: 28, marginBottom: 16 }}>{feat.icon}</div>
              <h3 style={{ fontFamily: f.b, fontSize: 18, fontWeight: 700, color: B.navy, marginBottom: 10 }}>{feat.title}</h3>
              <p style={{ fontFamily: f.b, fontSize: 14, lineHeight: 1.65, color: B.dark }}>{feat.desc}</p>
            </div>
          ))}
        </div>
      </FadeIn></Wrap>
    </section>

    {/* PHILOSOPHY */}
    <section style={{ background: B.white, padding: "100px 0" }}>
      <Wrap><FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          <div>
            <Label>Our AI Philosophy</Label>
            <H2 style={{ fontSize: 38, marginBottom: 20 }}>Process first. AI second. Always.</H2>
            <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: B.dark, marginBottom: 16 }}>
              We see too many organizations rush to deploy AI on broken processes. The result is faster garbage — not better outcomes. AI models without solid workflows are probabilistic; the enterprise needs deterministic results.
            </p>
            <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: B.dark }}>
              That's why every Coaxxion engagement — whether it's ITSM, ITOM, SPM, or pure advisory — builds the data quality, process governance, and platform architecture that intelligent automation demands. When the AI is ready, the foundation is already there.
            </p>
          </div>
          <div style={{ background: B.off, borderRadius: 20, padding: 40, border: `1px solid ${B.light}` }}>
            <div style={{ fontFamily: f.b, fontSize: 14, fontWeight: 700, color: B.navy, marginBottom: 24 }}>THE COAXXION AI APPROACH</div>
            {[
              { s: "1", t: "Clean the Data", d: "CMDB accuracy, knowledge base quality, incident data hygiene." },
              { s: "2", t: "Fix the Process", d: "Design and enforce target-state workflows." },
              { s: "3", t: "Configure the Platform", d: "Deterministic workflows with governance built in." },
              { s: "4", t: "Layer Intelligence", d: "Predictive Intelligence, Now Assist, Virtual Agent." },
              { s: "5", t: "Advance Maturity", d: "Continuous optimization and readiness for what's next." },
            ].map((step, i) => (
              <div key={i} style={{ display: "flex", gap: 16, alignItems: "start", marginBottom: 16 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: `${B.purple}12`, color: B.purple, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: f.b, fontSize: 14, fontWeight: 700, flexShrink: 0 }}>{step.s}</div>
                <div><div style={{ fontFamily: f.b, fontSize: 15, fontWeight: 600, color: B.navy, marginBottom: 2 }}>{step.t}</div><div style={{ fontFamily: f.b, fontSize: 13, color: B.dark, lineHeight: 1.5 }}>{step.d}</div></div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn></Wrap>
    </section>

    {/* WHERE IT'S HEADING — FORWARD VISION */}
    <section style={{ background: B.navy, padding: "80px 0", position: "relative", overflow: "hidden" }}>
      <DotBg opacity={0.03} />
      <Wrap style={{ position: "relative", zIndex: 1 }}>
        <FadeIn>
          <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
            <div style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.purple, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>What's Coming</div>
            <H2 style={{ color: "#fff", fontSize: 36, marginBottom: 20 }}>The platform is going agentic. We're preparing our clients.</H2>
            <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: B.mid, marginBottom: 32 }}>
              ServiceNow has launched its Autonomous Workforce — role-based AI specialists that execute work end-to-end, coordinated by the AI Agent Orchestrator and governed by the AI Control Tower. This is the future of enterprise operations: AI that doesn't just recommend, but acts.
            </p>
            <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: B.mid, marginBottom: 32 }}>
              The organizations that will succeed with agentic AI are the ones building clean data foundations, governed processes, and platform maturity today. That's exactly the work we do — and it's why our clients will be ready when they are.
            </p>
            <div style={{ display: "flex", gap: 32, justifyContent: "center", marginTop: 40 }}>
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
        </FadeIn>
      </Wrap>
    </section>

    <CTASection setPage={setPage} headline="Ready to start your AI journey the right way?" sub="Whether you're deploying Now Assist today or preparing for agentic workflows tomorrow — the foundations matter most." />
  </>;
}

/* ═══════════════════════════════════════════
   SERVICE PAGE TEMPLATE
   ═══════════════════════════════════════════ */
function ServicePage({ label, title, desc, accent, features, approach, outcomes, aiNote, testimonial, setPage }) {
  return <>
    <PageHero label={label} title={title} desc={desc} accent={accent} />
    <section style={{ background: B.off, padding: "100px 0" }}>
      <Wrap><FadeIn><Label>What We Deliver</Label><H2 style={{ marginBottom: 56, maxWidth: 560 }}>Capabilities</H2></FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
          {features.map((feat, i) => (
            <FadeIn key={i} delay={i * 0.05}><div style={{ background: "#fff", borderRadius: 16, padding: 36, border: `1px solid ${B.light}`, borderTop: `3px solid ${accent}`, height: "100%", transition: "all 0.3s" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.06)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
            >
              <h3 style={{ fontFamily: f.b, fontSize: 18, fontWeight: 700, color: B.navy, marginBottom: 10 }}>{feat.t}</h3>
              <p style={{ fontFamily: f.b, fontSize: 14, lineHeight: 1.65, color: B.dark }}>{feat.d}</p>
            </div></FadeIn>
          ))}
        </div>
      </Wrap>
    </section>
    {/* AI note woven into each service page */}
    {aiNote && <section style={{ background: B.white, padding: "60px 0" }}>
      <Wrap style={{ maxWidth: 800 }}><FadeIn>
        <div style={{ padding: "28px 36px", borderRadius: 16, background: `${B.purple}05`, border: `1px solid ${B.purple}15`, display: "flex", gap: 20, alignItems: "start" }}>
          <span style={{ fontSize: 24, flexShrink: 0 }}>🧠</span>
          <div><div style={{ fontFamily: f.b, fontSize: 15, fontWeight: 700, color: B.navy, marginBottom: 4 }}>AI & Automation Angle</div>
            <p style={{ fontFamily: f.b, fontSize: 14, lineHeight: 1.6, color: B.dark }}>{aiNote}</p></div>
        </div>
      </FadeIn></Wrap>
    </section>}
    {testimonial && <section style={{ background: B.off, padding: "60px 0" }}><Wrap style={{ maxWidth: 800 }}><FadeIn><Quote {...testimonial} /></FadeIn></Wrap></section>}
    <section style={{ background: B.white, padding: "100px 0" }}>
      <Wrap><FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
          <div><Label>Our Approach</Label><H2 style={{ marginBottom: 20 }}>How we get there.</H2><p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: B.dark }}>{approach.desc}</p></div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {approach.steps.map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 20, alignItems: "start" }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: `${accent}12`, color: accent, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: f.b, fontSize: 14, fontWeight: 700, flexShrink: 0 }}>{String(i + 1).padStart(2, "0")}</div>
                <div><div style={{ fontFamily: f.b, fontSize: 16, fontWeight: 600, color: B.navy, marginBottom: 4 }}>{s.t}</div><div style={{ fontFamily: f.b, fontSize: 14, lineHeight: 1.6, color: B.dark }}>{s.d}</div></div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn></Wrap>
    </section>
    <section style={{ background: B.navy, padding: "80px 0", position: "relative", overflow: "hidden" }}>
      <DotBg /><Wrap style={{ position: "relative", zIndex: 1 }}><FadeIn>
        <div style={{ textAlign: "center", marginBottom: 48 }}><div style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Expected Outcomes</div><H2 style={{ color: "#fff", fontSize: 36 }}>What you walk away with.</H2></div>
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
    <CTASection setPage={setPage} />
  </>;
}

/* ═══════════════════════════════════════════
   ALL SERVICE PAGES DATA
   ═══════════════════════════════════════════ */
const SVC = {
  advisory: { label: "Transform → Advisory", title: "Strategic clarity before a single line is configured.", desc: "We align your business objectives, governance model, and ServiceNow roadmap — with AI readiness woven into every assessment.", accent: B.accent,
    aiNote: "Every advisory engagement now includes an AI readiness dimension — assessing your data quality, process maturity, and platform architecture against what's needed for Predictive Intelligence, Now Assist, and the agentic capabilities ahead.",
    features: [{ t: "Platform Strategy", d: "Multi-year ServiceNow roadmap anchored to business outcomes and AI maturity." }, { t: "AI Readiness Integration", d: "Every advisory engagement connects to our standalone AI Readiness Assessment — ensuring your roadmap accounts for intelligent automation." }, { t: "Governance Design", d: "Decision frameworks and demand management processes that scale — and that AI agents will eventually operate within." }, { t: "Business Case Development", d: "Defensible ROI models that account for both immediate value and AI-driven efficiency gains." }, { t: "Process Architecture", d: "Map end-to-end processes before configuring — building the governed workflows AI needs to run on." }, { t: "Change Readiness", d: "Organizational readiness assessment including AI adoption strategy and skills planning." }],
    approach: { desc: "Advisory should produce decisions, not decks. We start with your strategic intent and end with a clear, actionable path that includes your AI maturity trajectory.", steps: [{ t: "Discovery", d: "Deep-dive into current state — process, platform, people, data quality." }, { t: "Strategic Alignment", d: "Map business objectives to platform and AI capabilities." }, { t: "Roadmap & Governance", d: "Prioritized roadmap with AI readiness milestones." }, { t: "Executive Alignment", d: "Present findings for rapid decision-making." }] },
    outcomes: [{ m: "360°", l: "Platform + AI assessment" }, { m: "12-24mo", l: "Actionable roadmap" }, { m: "ROI", l: "Defensible business case" }, { m: "AI", l: "Readiness score" }],
  },
  training: { label: "Transform → Training", title: "Build internal capability — including AI skills.", desc: "We train your people to own, evolve, and leverage AI on your ServiceNow platform.", accent: B.accent,
    aiNote: "Training programs now include AI-specific modules: Predictive Intelligence configuration, Now Assist adoption, Virtual Agent design, and preparing your team for the platform's AI-powered future.",
    features: [{ t: "Admin & Developer Training", d: "Hands-on ServiceNow administration, configuration, scripting, and AI feature enablement." }, { t: "Process Owner Enablement", d: "Equip owners to manage workflows, reporting, and AI-assisted continuous improvement." }, { t: "AI & Automation Skills", d: "Training on Predictive Intelligence, Now Assist, Virtual Agent, and Flow Designer with AI actions." }, { t: "Certification Prep", d: "Structured preparation for CSA, CIS, and AI-specific certifications." }, { t: "Custom Curriculum", d: "Training built around your configuration, processes, and AI maturity level." }, { t: "Knowledge Transfer", d: "Embedded throughout every implementation — not a bolt-on at the end." }],
    approach: { desc: "Training isn't a phase — it's woven into everything. The best measure of a good partner is how quickly your team can operate without them.", steps: [{ t: "Skills Assessment", d: "Evaluate proficiency including AI readiness gaps." }, { t: "Curriculum Design", d: "Custom plan mapped to your roles and AI maturity." }, { t: "Hands-On Delivery", d: "Interactive sessions with real-world scenarios." }, { t: "Ongoing Support", d: "Post-training coaching as your platform evolves." }] },
    outcomes: [{ m: "↑", l: "Team self-sufficiency" }, { m: "↓", l: "Consultant dependency" }, { m: "AI", l: "AI skills readiness" }, { m: "∞", l: "Continuous capability" }],
  },
  spm: { label: "Innovate → SPM", title: "Align every project and resource to what matters most.", desc: "Strategic Portfolio Management connects demand, resources, and execution — with AI-assisted decision support.", accent: B.purple,
    aiNote: "SPM is a natural fit for AI-powered intelligence: demand scoring, resource optimization recommendations, and predictive portfolio analytics are increasingly AI-driven on ServiceNow. We build the governed data foundations these capabilities require.",
    features: [{ t: "Demand Management", d: "Capture, score, and prioritize demand with AI-assisted scoring and governance." }, { t: "Resource Management", d: "Allocate people based on capacity, skills, and strategic priority." }, { t: "Project & Agile Management", d: "Waterfall, agile, or hybrid with full visibility and governance." }, { t: "Portfolio Optimization", d: "Model scenarios, balance risk, and align to strategic objectives." }, { t: "Financial Management", d: "Real-time planned vs. actual spend across portfolios." }, { t: "Performance Analytics", d: "Executive dashboards with AI-powered insights connecting execution to outcomes." }],
    approach: { desc: "SPM isn't a tool — it's an operating discipline. We start with governance and investment decisions, then configure the platform.", steps: [{ t: "Governance Assessment", d: "Map current portfolio governance and decision-making." }, { t: "Process Design", d: "Co-design target-state demand and resource processes." }, { t: "Phased Implementation", d: "Deploy incrementally — demand, resources, then optimization." }, { t: "Adoption & Maturity", d: "Training, change management, and AI readiness." }] },
    outcomes: [{ m: "1", l: "Source of truth" }, { m: "↑40%", l: "Resource utilization" }, { m: "Real-time", l: "Portfolio visibility" }, { m: "↓", l: "Shadow IT" }],
  },
  itom: { label: "Innovate → ITOM", title: "See everything. Automate everything. Govern everything.", desc: "IT Operations Management — the visibility and data foundation that makes everything else possible, including AI.", accent: B.accent,
    aiNote: "ITOM is foundational to AI readiness. A clean CMDB, accurate service maps, and reliable event data are prerequisites for AIOps, predictive operations, and every agentic AI use case ServiceNow is building. This is where AI readiness starts.",
    features: [{ t: "Discovery & CMDB", d: "Auto-discover your IT landscape and build the trusted data foundation AI agents need." }, { t: "Service Mapping", d: "Visualize business service dependencies — know the blast radius before changes go live." }, { t: "Event Management", d: "Correlate events from monitoring tools into actionable alerts — reduce noise by up to 90%." }, { t: "AIOps", d: "Predict issues, automate remediation, and reduce MTTR with machine learning." }, { t: "Cloud Management", d: "Govern multi-cloud with cost tracking and policy enforcement." }, { t: "Orchestration", d: "Automate repetitive operational tasks with codeless workflow automation." }],
    approach: { desc: "Visibility without action is a dashboard. Action without visibility is a risk. We build both — starting with a clean CMDB.", steps: [{ t: "Infrastructure Discovery", d: "Deploy patterns and build a baseline CMDB with reconciliation." }, { t: "Service Mapping", d: "Map critical services and validate dependencies." }, { t: "Event Correlation", d: "Integrate monitoring and configure intelligent alerting." }, { t: "Automation & AIOps", d: "Layer predictive analytics on a stable foundation." }] },
    outcomes: [{ m: "↓90%", l: "Alert noise reduction" }, { m: "95%", l: "CMDB accuracy" }, { m: "↓MTTR", l: "Faster resolution" }, { m: "AI", l: "AIOps-ready foundation" }],
  },
  itam: { label: "Innovate → ITAM", title: "Know what you own. Control what you spend.", desc: "Full lifecycle asset governance with AI-powered license optimization and compliance automation.", accent: B.green,
    aiNote: "AI-powered license reclamation, predictive refresh planning, and automated compliance monitoring are available today on ServiceNow. We configure these capabilities on top of clean asset data and governed lifecycle processes.",
    features: [{ t: "Hardware Asset Management", d: "Full lifecycle tracking from procurement through retirement." }, { t: "Software Asset Management", d: "License, entitlement, and compliance management with AI-assisted optimization." }, { t: "License Optimization", d: "AI-powered identification of unused licenses and reclamation opportunities." }, { t: "Contract Management", d: "Centralized contracts with renewal alerts and spend analytics." }, { t: "Lifecycle Automation", d: "Automated procurement, onboarding, refresh, and retirement workflows." }, { t: "CMDB Integration", d: "Connect asset data to your operational CMDB for one source of truth." }],
    approach: { desc: "Asset management is a governance challenge. We establish the data model and accountability framework before configuring.", steps: [{ t: "Asset Inventory", d: "Discover and normalize your current asset landscape." }, { t: "Process & Policy", d: "Define lifecycle processes and governance policies." }, { t: "Configuration", d: "Configure ITAM with integrations to procurement, HR, discovery." }, { t: "Optimization", d: "License reclamation, audit readiness, and AI-powered insights." }] },
    outcomes: [{ m: "↓30%", l: "License spend" }, { m: "100%", l: "Audit readiness" }, { m: "Full", l: "Lifecycle visibility" }, { m: "↑ROI", l: "Asset utilization" }],
  },
  itsm: { label: "Innovate → ITSM", title: "Service management your people actually want to use.", desc: "Modern, intelligent ITSM — from Virtual Agent and Predictive Intelligence to a clear path toward autonomous service delivery.", accent: B.blue,
    aiNote: "ITSM is where AI delivers the most visible value today: Predictive Intelligence for auto-categorization, Now Assist for case summarization, Virtual Agent for self-service, and knowledge generation. We deploy these on every ITSM engagement where the data maturity supports it.",
    features: [{ t: "Incident Management", d: "Intelligent routing with Predictive Intelligence, SLA tracking, and major incident workflows." }, { t: "Service Catalog & Portal", d: "Consumer-grade bilingual portals with AI-enhanced search." }, { t: "Virtual Agent & AI", d: "Conversational AI resolving common requests 24/7 with Now Assist integration." }, { t: "Change Management", d: "Risk-based change with AI-assisted risk scoring." }, { t: "Knowledge Management", d: "AI-generated knowledge articles from resolved incidents." }, { t: "Problem Management", d: "Proactive root cause elimination with predictive analytics." }],
    approach: { desc: "We obsess over the employee experience and operational data equally — both drive adoption and AI effectiveness.", steps: [{ t: "Assessment", d: "Audit processes, pain points, and AI readiness." }, { t: "Process Redesign", d: "Co-design target-state with AI integration points." }, { t: "Platform Build", d: "Configure ITSM with Now Assist, Virtual Agent, and bilingual portal." }, { t: "Adoption", d: "Drive adoption, measure KPIs, enable AI features progressively." }] },
    outcomes: [{ m: "↓40%", l: "Ticket volume" }, { m: "↑", l: "Employee satisfaction" }, { m: "AI", l: "Predictive Intelligence active" }, { m: "SLA", l: "Consistent performance" }],
  },
  appdev: { label: "Innovate → App Dev", title: "Custom apps with AI baked in.", desc: "App Engine, Integration Hub, Flow Designer — with GenAI code assist and AI-powered workflows.", accent: B.purple,
    aiNote: "Now Assist Code Assist accelerates development directly in ServiceNow — generating scripts, suggesting flows, and reducing build time. We use it ourselves and train client teams to leverage it effectively.",
    features: [{ t: "App Engine Studio", d: "Rapid low-code development with Now Assist code generation." }, { t: "Integration Hub", d: "Pre-built and custom integrations connecting ServiceNow to any system." }, { t: "Flow Designer", d: "Visual workflow automation with AI-powered actions and decisions." }, { t: "Custom Portals", d: "Branded, role-specific portals with AI-enhanced search." }, { t: "Mobile Development", d: "Native mobile experiences for field workers and approvals." }, { t: "GenAI Integration", d: "Embed AI capabilities into custom workflows for intelligent automation." }],
    approach: { desc: "Custom doesn't mean uncontrolled. We follow best practices that keep your instance clean and upgradeable.", steps: [{ t: "Requirements", d: "User stories, data model, architecture with AI integration points." }, { t: "Development", d: "Sprints with continuous feedback and AI-assisted coding." }, { t: "Quality", d: "Code review, instance scan, ATF testing." }, { t: "Deployment", d: "Release with docs, training, and support." }] },
    outcomes: [{ m: "↓60%", l: "Dev time" }, { m: "✓", l: "Upgrade-safe" }, { m: "API", l: "Seamless integrations" }, { m: "AI", l: "GenAI-ready" }],
  },
  implementation: { label: "Deliver → Implementation", title: "Architecture-led delivery that ships on time and sticks.", desc: "Every implementation builds the data, process, and governance foundations needed for intelligent automation — not just today's requirements.", accent: B.green,
    aiNote: "Every implementation we deliver is AI-ready by design: clean data models, governed workflows, and platform architecture that supports Predictive Intelligence, Now Assist, and future agentic capabilities without rework.",
    features: [{ t: "Architecture-Led Design", d: "Senior architects designing scalable, AI-ready solutions." }, { t: "Co-Design Workshops", d: "Collaborative sessions ensuring solutions fit your reality." }, { t: "Agile Delivery", d: "Sprint-based with demos, feedback, and AI feature integration." }, { t: "Data Migration", d: "Clean, validated migration — because AI needs clean data." }, { t: "Integration Delivery", d: "Integration Hub and REST API integrations." }, { t: "Go-Live & Hypercare", d: "Structured cutover with 30-day hypercare." }],
    approach: { desc: "We protect quality with senior-led delivery, knowledge transfer, and governance that keeps scope honest.", steps: [{ t: "Mobilization", d: "Team onboarding, environments, planning." }, { t: "Design & Build", d: "Co-design workshops, iterative sprints, AI integration." }, { t: "Test & Validate", d: "System testing, UAT, performance testing." }, { t: "Deploy & Transition", d: "Go-live, hypercare, handover with AI readiness report." }] },
    outcomes: [{ m: "On-time", l: "Predictable delivery" }, { m: "Clean", l: "Upgrade-safe, AI-ready" }, { m: "Owned", l: "Knowledge transferred" }, { m: "Governed", l: "Defensible decisions" }],
  },
  managed: { label: "Deliver → Managed Services", title: "Keep your platform evolving — toward intelligent automation.", desc: "Ongoing optimization that advances your AI maturity while keeping operations running.", accent: B.green,
    aiNote: "Managed services now includes AI maturity progression — deploying Predictive Intelligence features, enabling Now Assist capabilities, optimizing Virtual Agent, and continuously improving the data quality that powers it all.",
    features: [{ t: "Platform Administration", d: "Day-to-day admin, configuration, upgrades, patches." }, { t: "Continuous Improvement", d: "Proactive optimization including AI feature enablement." }, { t: "Incident Support", d: "Defined SLAs and escalation paths." }, { t: "Release Management", d: "Upgrades and patches with AI feature activation." }, { t: "AI Maturity Progression", d: "Progressive deployment of Predictive Intelligence, Now Assist, and automation." }, { t: "Health Checks", d: "Platform and AI readiness assessments." }],
    approach: { desc: "We embed with your team — building internal capability while advancing your AI maturity.", steps: [{ t: "Transition", d: "Document state, define SLAs, establish governance." }, { t: "Absorption", d: "Onboard to your instance and AI maturity baseline." }, { t: "Operations", d: "Execute against SLAs with AI feature enablement." }, { t: "Evolution", d: "Advance AI maturity and manage innovation pipeline." }] },
    outcomes: [{ m: "24/7", l: "Platform support" }, { m: "↑", l: "AI maturity score" }, { m: "SLA", l: "Guaranteed response" }, { m: "↓", l: "Operational overhead" }],
  },
  consulting: { label: "Deliver → Consulting", title: "Embedded expertise — including AI strategy.", desc: "Senior advisors guiding your hardest challenges, from platform governance to AI readiness.", accent: B.green,
    aiNote: "Consulting engagements now include AI strategy guidance: assessing your readiness for GenAI features, planning deployment sequences, and advising on the governance frameworks autonomous AI will require.",
    features: [{ t: "Embedded Architecture", d: "Senior architects guiding decisions and AI strategy." }, { t: "Process Optimization", d: "Redesign processes for both efficiency and AI readiness." }, { t: "Platform Governance", d: "Frameworks for demand, change, release, and AI governance." }, { t: "AI Strategy", d: "Readiness assessment and phased AI deployment planning." }, { t: "Team Augmentation", d: "Certified professionals for specific skill gaps." }, { t: "Second Opinions", d: "Independent assessment of architecture or vendor proposals." }],
    approach: { desc: "We invest in understanding your context deeply so advice is actionable, not theoretical.", steps: [{ t: "Scoping", d: "Define challenge, success criteria, engagement model." }, { t: "Deep Dive", d: "Immerse in your environment — platform, processes, AI state." }, { t: "Recommendations", d: "Prioritized actions with AI readiness integration." }, { t: "Execution Support", d: "Stay engaged through implementation." }] },
    outcomes: [{ m: "Expert", l: "Senior guidance" }, { m: "Flex", l: "Scale up or down" }, { m: "AI", l: "Strategy included" }, { m: "Trust", l: "Independent view" }],
  },
};

/* ═══════════════════════════════════════════
   AI READINESS ASSESSMENT PAGE
   ═══════════════════════════════════════════ */
function AIReadyPage({ setPage }) {
  const go = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return <>
    <PageHero label="Transform → AI Readiness Assessment" title="Know where you actually are. Not where you want to be." desc="A structured assessment of your ServiceNow platform maturity, data foundations, and organizational readiness for GenAI and intelligent automation — so you invest in the right things in the right order." accent={B.purple} />

    <section style={{ background: B.off, padding: "100px 0" }}>
      <Wrap><FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          <div>
            <Label>What We Assess</Label>
            <H2 style={{ fontSize: 36, marginBottom: 24 }}>Six dimensions of AI readiness.</H2>
            {[
              { title: "Data Foundation", desc: "CMDB accuracy, knowledge base quality, incident data hygiene, asset record completeness. AI is only as good as its inputs." },
              { title: "Process Maturity", desc: "Are workflows documented, governed, and enforced in ServiceNow — or tribal knowledge running on spreadsheets and email?" },
              { title: "Platform Architecture", desc: "Instance health, upgrade readiness, integration landscape, customization debt, and performance baseline." },
              { title: "AI Capability Baseline", desc: "What's deployed today? Predictive Intelligence, Now Assist, Virtual Agent? How well is it configured and adopted?" },
              { title: "Governance Readiness", desc: "Do you have the frameworks to govern AI-powered automation? Policy enforcement, audit trails, escalation rules, change management." },
              { title: "Organizational Change", desc: "Is your team ready for AI in their workflows? Skills gaps, cultural readiness, executive sponsorship, and change management capacity." },
            ].map((d, i) => (
              <div key={i} style={{ display: "flex", gap: 16, alignItems: "start", padding: "14px 0", borderBottom: i < 5 ? `1px solid ${B.light}` : "none" }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: `${B.purple}12`, color: B.purple, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: f.b, fontSize: 13, fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                <div><div style={{ fontFamily: f.b, fontSize: 16, fontWeight: 600, color: B.navy, marginBottom: 2 }}>{d.title}</div><div style={{ fontFamily: f.b, fontSize: 14, color: B.dark, lineHeight: 1.5 }}>{d.desc}</div></div>
              </div>
            ))}
          </div>
          <div>
            <div style={{ background: "#fff", borderRadius: 20, padding: 40, border: `1px solid ${B.light}`, marginBottom: 24 }}>
              <h3 style={{ fontFamily: f.b, fontSize: 20, fontWeight: 700, color: B.navy, marginBottom: 20 }}>What You Get</h3>
              {["AI Maturity Score across all six dimensions", "Gap analysis with prioritized recommendations", "Phased roadmap from current state to intelligent automation", "Quick-win identification for immediate value", "Executive presentation with business case", "Go / no-go decision framework for AI feature deployment"].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "start", marginBottom: 12 }}>
                  <span style={{ color: B.purple, fontWeight: 700, fontSize: 14 }}>✓</span>
                  <span style={{ fontFamily: f.b, fontSize: 14, color: B.dark }}>{item}</span>
                </div>
              ))}
            </div>
            <div style={{ background: `${B.purple}06`, borderRadius: 16, padding: 32, border: `1px solid ${B.purple}20`, marginBottom: 24 }}>
              <div style={{ fontFamily: f.b, fontSize: 14, fontWeight: 700, color: B.purple, marginBottom: 8 }}>Typical Timeline</div>
              <div style={{ fontFamily: f.d, fontSize: 32, color: B.navy, marginBottom: 8 }}>4-6 weeks</div>
              <div style={{ fontFamily: f.b, fontSize: 14, color: B.dark, lineHeight: 1.5 }}>Discovery interviews, platform assessment, data quality audit, and executive readout with actionable roadmap.</div>
            </div>
            <div style={{ background: "#fff", borderRadius: 16, padding: 28, border: `1px solid ${B.light}` }}>
              <div style={{ fontFamily: f.b, fontSize: 14, fontWeight: 700, color: B.navy, marginBottom: 12 }}>Who This is For</div>
              {["Organizations considering Now Assist or Predictive Intelligence", "Teams with existing ServiceNow who want to leverage AI features", "CIOs preparing a business case for AI-powered automation", "Organizations that have been told they're 'AI-ready' and want a second opinion"].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "start", marginBottom: 8 }}>
                  <span style={{ color: B.accent, fontSize: 8, marginTop: 6 }}>◆</span>
                  <span style={{ fontFamily: f.b, fontSize: 13, color: B.dark }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FadeIn></Wrap>
    </section>

    {/* APPROACH */}
    <section style={{ background: B.white, padding: "100px 0" }}>
      <Wrap><FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
          <div>
            <Label>Our Approach</Label>
            <H2 style={{ fontSize: 36, marginBottom: 20 }}>Honest assessment. Actionable roadmap.</H2>
            <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: B.dark, marginBottom: 16 }}>
              ServiceNow's AI evolution spans four phases — and most organizations claiming Phase 3 maturity are actually in Phase 2 with aspirations. That's not a criticism; it's the reality of how quickly the platform is moving.
            </p>
            <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: B.dark }}>
              Our assessment gives you an honest baseline and a phased roadmap that respects your organizational pace. We'd rather tell you what you need to hear than what you want to hear — because that's what partnership looks like.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { t: "Platform & Data Deep-Dive", d: "Technical assessment of your instance health, CMDB accuracy, knowledge base quality, and integration landscape." },
              { t: "Process Maturity Mapping", d: "Evaluate whether your workflows are governed, documented, and enforced — or running on institutional memory." },
              { t: "AI Feature Audit", d: "Review what's licensed, what's deployed, and what's actually delivering value. Most organizations have AI features they're paying for but not using." },
              { t: "Roadmap & Executive Readout", d: "Prioritized recommendations, phased deployment plan, and executive presentation with defensible business case." },
            ].map((step, i) => (
              <div key={i} style={{ display: "flex", gap: 20, alignItems: "start" }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: `${B.purple}12`, color: B.purple, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: f.b, fontSize: 14, fontWeight: 700, flexShrink: 0 }}>{String(i + 1).padStart(2, "0")}</div>
                <div><div style={{ fontFamily: f.b, fontSize: 16, fontWeight: 600, color: B.navy, marginBottom: 4 }}>{step.t}</div><div style={{ fontFamily: f.b, fontSize: 14, lineHeight: 1.6, color: B.dark }}>{step.d}</div></div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn></Wrap>
    </section>

    {/* OUTCOMES */}
    <section style={{ background: B.navy, padding: "80px 0", position: "relative", overflow: "hidden" }}>
      <DotBg /><Wrap style={{ position: "relative", zIndex: 1 }}><FadeIn>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Expected Outcomes</div>
          <H2 style={{ color: "#fff", fontSize: 36 }}>What you walk away with.</H2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
          {[{ m: "Score", l: "AI maturity across 6 dimensions" }, { m: "Roadmap", l: "Phased path to intelligent automation" }, { m: "ROI", l: "Business case for AI investment" }, { m: "Clarity", l: "Honest baseline, no hype" }].map((o, i) => (
            <div key={i} style={{ textAlign: "center", padding: 32, borderRadius: 16, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ fontFamily: f.d, fontSize: 36, color: B.purple, marginBottom: 8 }}>{o.m}</div>
              <div style={{ fontFamily: f.b, fontSize: 14, color: B.mid, lineHeight: 1.5 }}>{o.l}</div>
            </div>
          ))}
        </div>
      </FadeIn></Wrap>
    </section>

    <CTASection setPage={setPage} headline="Stop guessing. Start knowing." sub="Most organizations are further from AI-ready than they think — and closer than they fear. Let's find out where you stand." />
  </>;
}

/* ═══════════════════════════════════════════
   CONTACT
   ═══════════════════════════════════════════ */
function ContactPage() {
  return <>
    <PageHero label="Contact" title="Let's start a conversation." desc="Whether you're exploring AI readiness, planning a ServiceNow implementation, or optimizing an existing investment — we'd love to understand your challenges." />
    <section style={{ background: B.off, padding: "100px 0" }}>
      <Wrap><FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
          <div style={{ background: "#fff", borderRadius: 20, padding: 48, border: `1px solid ${B.light}` }}>
            <h3 style={{ fontFamily: f.b, fontSize: 24, fontWeight: 700, color: B.navy, marginBottom: 32 }}>Get in touch</h3>
            {["Your Name", "Email", "Organization", "Phone (optional)"].map((field, i) => (
              <div key={i} style={{ marginBottom: 20 }}><label style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.dark, display: "block", marginBottom: 6 }}>{field}</label>
                <input style={{ width: "100%", padding: "12px 16px", borderRadius: 10, border: `1px solid ${B.light}`, fontFamily: f.b, fontSize: 15, background: B.off, outline: "none", boxSizing: "border-box" }} onFocus={e => e.target.style.borderColor = B.accent} onBlur={e => e.target.style.borderColor = B.light} /></div>
            ))}
            <div style={{ marginBottom: 24 }}><label style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.dark, display: "block", marginBottom: 6 }}>How can we help?</label>
              <textarea rows={4} style={{ width: "100%", padding: "12px 16px", borderRadius: 10, border: `1px solid ${B.light}`, fontFamily: f.b, fontSize: 15, background: B.off, outline: "none", resize: "vertical", boxSizing: "border-box" }} onFocus={e => e.target.style.borderColor = B.accent} onBlur={e => e.target.style.borderColor = B.light} /></div>
            <button style={{ fontFamily: f.b, fontSize: 16, fontWeight: 600, color: "#fff", background: B.navy, padding: "14px 32px", borderRadius: 10, border: "none", cursor: "pointer", width: "100%" }}>Send Message</button>
          </div>
          <div>
            <div style={{ marginBottom: 48 }}><Label>Direct</Label><div style={{ fontFamily: f.b, fontSize: 18, fontWeight: 600, color: B.navy, marginBottom: 8 }}>Info@coaxxion.com</div><div style={{ fontFamily: f.b, fontSize: 18, fontWeight: 600, color: B.navy }}>+1 (514) 360-2080</div></div>
            <div style={{ marginBottom: 48 }}><Label>Office</Label><div style={{ fontFamily: f.b, fontSize: 16, color: B.dark, lineHeight: 1.6 }}>1200 McGill College Ave., Suite 2000<br />Montreal, Quebec H3B 4G7</div></div>
            <div><Label>Connect</Label><div style={{ display: "flex", gap: 12, marginTop: 8 }}>{["LinkedIn", "Facebook", "YouTube"].map((s, i) => (<span key={i} style={{ fontFamily: f.b, fontSize: 14, fontWeight: 600, color: B.blue, padding: "8px 16px", background: `${B.blue}08`, borderRadius: 8, cursor: "pointer" }}>{s}</span>))}</div></div>
          </div>
        </div>
      </FadeIn></Wrap>
    </section>
  </>;
}

/* PLACEHOLDER for pages that exist in full version */
function PlaceholderPage({ label, title, desc, setPage }) {
  return <><PageHero label={label} title={title} desc={desc} />
    <section style={{ background: B.off, padding: "80px 0" }}><Wrap><FadeIn><p style={{ fontFamily: f.b, fontSize: 16, color: B.dark, textAlign: "center" }}>Full page content from previous version — all sections preserved.</p></FadeIn></Wrap></section>
    <CTASection setPage={setPage} /></>;
}

/* FOOTER */
function Footer({ setPage }) {
  const go = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return <footer style={{ background: B.navy, borderTop: "1px solid rgba(255,255,255,0.06)", padding: "64px 0 40px" }}>
    <Wrap>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: 40, marginBottom: 56 }}>
        <div>
          <div style={{ marginBottom: 16, cursor: "pointer" }} onClick={() => go("home")}>
            <img src={LOGO_FOOTER} alt="Coaxxion" style={{ height: 32 }} />
          </div>
          <p style={{ fontFamily: f.b, fontSize: 13, lineHeight: 1.6, color: B.mid, maxWidth: 280 }}>Pure-play ServiceNow partner. Process-first. AI-ready. Helping organizations turn strategic ambition into operational reality.</p>
          <p style={{ fontFamily: f.b, fontSize: 13, color: B.mid, marginTop: 16 }}>1200 McGill College Ave., Suite 2000<br />Montreal, QC H3B 4G7</p>
        </div>
        {[
          { t: "Transform", links: [{ n: "Advisory", p: "advisory" }, { n: "AI Readiness", p: "aiready" }, { n: "Training", p: "training" }] },
          { t: "Innovate", links: [{ n: "SPM", p: "spm" }, { n: "ITSM", p: "itsm" }, { n: "ITOM", p: "itom" }, { n: "ITAM", p: "itam" }, { n: "GenAI", p: "genai" }] },
          { t: "Deliver", links: [{ n: "Implementation", p: "implementation" }, { n: "Managed Services", p: "managed" }, { n: "Consulting", p: "consulting" }] },
          { t: "Company", links: [{ n: "About", p: "about" }, { n: "Team", p: "team" }, { n: "Methodology", p: "method" }, { n: "Careers", p: "careers" }, { n: "Blog", p: "blog" }, { n: "Contact", p: "contact" }] },
        ].map((col, i) => (
          <div key={i}>
            <div style={{ fontFamily: f.b, fontSize: 12, fontWeight: 600, color: B.mid, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>{col.t}</div>
            {col.links.map((l, j) => <div key={j} onClick={() => go(l.p)} style={{ fontFamily: f.b, fontSize: 14, color: "rgba(255,255,255,0.5)", marginBottom: 12, cursor: "pointer", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = "#fff"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.5)"}>{l.n}</div>)}
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: f.b, fontSize: 13, color: B.mid }}>© 2026 Coaxxion Business Solutions Inc.</span>
        <div style={{ display: "flex", gap: 20 }}>{["LinkedIn", "Facebook", "YouTube"].map((s, i) => <span key={i} style={{ fontFamily: f.b, fontSize: 13, color: "rgba(255,255,255,0.4)", cursor: "pointer" }} onMouseEnter={e => e.target.style.color = "#fff"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.4)"}>{s}</span>)}</div>
      </div>
    </Wrap>
  </footer>;
}

/* ═══════════════════════════════════════════
   APP ROOT
   ═══════════════════════════════════════════ */
export default function Home() {
  const [page, setPage] = useState("home");
  const render = () => {
    if (page === "home") return <HomePage setPage={setPage} />;
    if (page === "genai") return <GenAIPage setPage={setPage} />;
    if (page === "aiready") return <AIReadyPage setPage={setPage} />;
    if (page === "contact") return <ContactPage />;
    const svc = SVC[page];
    if (svc) return <ServicePage {...svc} setPage={setPage} />;
    const placeholders = {
      industries: { l: "Industries", t: "One size does not fit all.", d: "We tailor the Now Platform to match your sector's DNA — regulations, standards, and AI readiness requirements included." },
      cases: { l: "Case Studies", t: "Proof, not promises.", d: "Real outcomes from real engagements — with AI readiness woven into every result." },
      blog: { l: "Blog", t: "Perspectives from the field.", d: "Insights on ServiceNow strategy, AI readiness, and operational excellence." },
      resources: { l: "Resources", t: "Tools, guides, and thinking.", d: "Practical resources for IT leaders navigating ServiceNow and AI." },
      about: { l: "About Us", t: "Built by practitioners. Driven by conviction.", d: "Process-first, AI-ready, architecture-led. A pure-play ServiceNow partner preparing enterprises for what's next." },
      team: { l: "Our Team", t: "Senior people. Real names. No bait-and-switch.", d: "Architects and consultants with deep ServiceNow and emerging AI expertise." },
      method: { l: "The Co-Action Framework™", t: "Our methodology is our IP.", d: "Five phases from discovery through sustained value — with AI readiness milestones at every stage." },
      partners: { l: "Partnerships", t: "Certified confidence.", d: "ServiceNow partnership, team certifications, and the technical depth your organization requires." },
      careers: { l: "Careers", t: "Build something that matters.", d: "Senior practitioners working at the intersection of process design and intelligent automation." },
      faq: { l: "FAQ", t: "Questions we hear most.", d: "Straight answers about our approach, AI readiness, and what makes Coaxxion different." },
    };
    const ph = placeholders[page];
    if (ph) return <PlaceholderPage {...ph} setPage={setPage} />;
    return <HomePage setPage={setPage} />;
  };

  return <div style={{ fontFamily: f.b, background: B.white, minHeight: "100vh" }}>
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&family=Instrument+Serif:ital@0;1&display=swap');
      @keyframes fadeIn { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { overflow-x: hidden; }
    `}</style>
    <Nav setPage={setPage} />
    {render()}
    <Footer setPage={setPage} />
  </div>;
}
