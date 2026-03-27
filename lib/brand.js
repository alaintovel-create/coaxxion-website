'use client';
import { useState, useEffect, useRef } from 'react';

export const B = {
  navy: "#0A1628", deepBlue: "#0F2341", blue: "#1B4F8A",
  accent: "#00B4D8", teal: "#0891B2",
  white: "#FFFFFF", off: "#F7F9FC", light: "#E8EDF3",
  mid: "#94A3B8", dark: "#475569", text: "#1E293B",
  purple: "#6366F1", green: "#059669", amber: "#D97706", red: "#DC2626",
};

export const f = {
  d: "var(--font-display)",
  b: "var(--font-body)",
};

export function FadeIn({ children, delay = 0 }) {
  const [v, setV] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(28px)", transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>{children}</div>;
}

export function Counter({ end, suffix = "" }) {
  const [c, setC] = useState(0);
  const [go, setGo] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setGo(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (!go) return;
    const step = end / 125; let cur = 0;
    const t = setInterval(() => { cur += step; if (cur >= end) { setC(end); clearInterval(t); } else setC(Math.floor(cur)); }, 16);
    return () => clearInterval(t);
  }, [go, end]);
  return <span ref={ref}>{c}{suffix}</span>;
}

export const Label = ({ children }) => <div style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>{children}</div>;

export const H2 = ({ children, style: s = {} }) => <h2 style={{ fontFamily: f.d, fontSize: 48, fontWeight: 400, color: B.navy, lineHeight: 1.12, letterSpacing: "-0.025em", margin: 0, ...s }}>{children}</h2>;

export const Wrap = ({ children, style: s = {} }) => <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", ...s }}>{children}</div>;

export const DotBg = ({ opacity = 0.04 }) => <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none", backgroundImage: `radial-gradient(circle at 2px 2px, ${B.accent} 1px, transparent 0)`, backgroundSize: "28px 28px" }} />;

export const GridBg = ({ opacity = 0.03 }) => <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none", backgroundImage: `linear-gradient(${B.navy} 1px, transparent 1px), linear-gradient(90deg, ${B.navy} 1px, transparent 1px)`, backgroundSize: "60px 60px" }} />;

export function Quote({ text, name, role, org }) {
  return <div style={{ background: B.off, borderRadius: 16, padding: "36px 40px", borderLeft: `4px solid ${B.accent}`, margin: "40px 0" }}>
    <p style={{ fontFamily: f.d, fontSize: 22, fontWeight: 400, color: B.navy, lineHeight: 1.45, fontStyle: "italic", marginBottom: 16 }}>"{text}"</p>
    <div style={{ fontFamily: f.b, fontSize: 14, fontWeight: 600, color: B.dark }}>{name}</div>
    <div style={{ fontFamily: f.b, fontSize: 13, color: B.mid }}>{role}{role && org ? ", " : ""}{org}</div>
  </div>;
}

export function PageHero({ label, title, desc, accent = B.accent }) {
  return <section style={{ background: B.white, paddingTop: 160, paddingBottom: 80, position: "relative", overflow: "hidden" }}>
    <GridBg /><div style={{ position: "absolute", top: "20%", right: "10%", width: 400, height: 400, borderRadius: "50%", filter: "blur(100px)", opacity: 0.06, background: `radial-gradient(circle, ${accent}, transparent)` }} />
    <Wrap style={{ position: "relative", zIndex: 1 }}><div style={{ maxWidth: 720 }}><Label>{label}</Label><h1 style={{ fontFamily: f.d, fontSize: 56, fontWeight: 400, lineHeight: 1.1, color: B.navy, letterSpacing: "-0.03em", margin: "0 0 20px" }}>{title}</h1><p style={{ fontFamily: f.b, fontSize: 19, lineHeight: 1.65, color: B.dark, maxWidth: 580 }}>{desc}</p></div></Wrap>
  </section>;
}

export function CTASection({ headline, sub }) {
  return <section style={{ background: B.navy, padding: "120px 0", position: "relative", overflow: "hidden" }}>
    <DotBg /><Wrap style={{ textAlign: "center", position: "relative", zIndex: 1, maxWidth: 800 }}>
      <FadeIn><H2 style={{ color: "#fff", fontSize: 50, marginBottom: 20 }}>{headline || "Ready to accelerate your transformation?"}</H2>
        <p style={{ fontFamily: f.b, fontSize: 18, lineHeight: 1.6, color: B.mid, marginBottom: 40, maxWidth: 540, margin: "0 auto 40px" }}>{sub || "Let's talk about what's possible when process clarity meets platform power — and intelligent automation."}</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="/contact" style={{ fontFamily: f.b, fontSize: 16, fontWeight: 600, color: B.navy, background: "#fff", padding: "16px 36px", borderRadius: 10, textDecoration: "none" }}>Start a Conversation</a>
          <a href="tel:+15143602080" style={{ fontFamily: f.b, fontSize: 16, fontWeight: 500, color: "#fff", border: "1px solid rgba(255,255,255,0.2)", padding: "16px 36px", borderRadius: 10, textDecoration: "none" }}>+1 (514) 360-2080</a>
        </div></FadeIn></Wrap></section>;
}
