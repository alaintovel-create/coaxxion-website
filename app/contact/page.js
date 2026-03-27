'use client';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { B, f, FadeIn, Label, PageHero, Wrap } from '@/lib/brand';

export default function ContactPage() {
  return (
    <div style={{ fontFamily: f.b, background: B.white, minHeight: "100vh" }}>
      <Nav />
      <PageHero label="Contact" title="Let's start a conversation." desc="Whether you're exploring AI readiness, planning a ServiceNow implementation, or optimizing an existing investment — we'd love to understand your challenges." />
      <section style={{ background: B.off, padding: "100px 0" }}>
        <Wrap>
          <FadeIn>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
              <div style={{ background: "#fff", borderRadius: 20, padding: 48, border: `1px solid ${B.light}` }}>
                <h3 style={{ fontFamily: f.b, fontSize: 24, fontWeight: 700, color: B.navy, marginBottom: 32 }}>Get in touch</h3>
                {["Your Name", "Email", "Organization", "Phone (optional)"].map((field, i) => (
                  <div key={i} style={{ marginBottom: 20 }}>
                    <label style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.dark, display: "block", marginBottom: 6 }}>{field}</label>
                    <input style={{ width: "100%", padding: "12px 16px", borderRadius: 10, border: `1px solid ${B.light}`, fontFamily: f.b, fontSize: 15, background: B.off, outline: "none", boxSizing: "border-box" }} />
                  </div>
                ))}
                <div style={{ marginBottom: 24 }}>
                  <label style={{ fontFamily: f.b, fontSize: 13, fontWeight: 600, color: B.dark, display: "block", marginBottom: 6 }}>How can we help?</label>
                  <textarea rows={4} style={{ width: "100%", padding: "12px 16px", borderRadius: 10, border: `1px solid ${B.light}`, fontFamily: f.b, fontSize: 15, background: B.off, outline: "none", resize: "vertical", boxSizing: "border-box" }} />
                </div>
                <button style={{ fontFamily: f.b, fontSize: 16, fontWeight: 600, color: "#fff", background: B.navy, padding: "14px 32px", borderRadius: 10, border: "none", cursor: "pointer", width: "100%" }}>Send Message</button>
              </div>
              <div>
                <div style={{ marginBottom: 48 }}><Label>Direct</Label><div style={{ fontFamily: f.b, fontSize: 18, fontWeight: 600, color: B.navy, marginBottom: 8 }}>Info@coaxxion.com</div><div style={{ fontFamily: f.b, fontSize: 18, fontWeight: 600, color: B.navy }}>+1 (514) 360-2080</div></div>
                <div style={{ marginBottom: 48 }}><Label>Office</Label><div style={{ fontFamily: f.b, fontSize: 16, color: B.dark, lineHeight: 1.6 }}>1200 McGill College Ave., Suite 2000<br />Montreal, Quebec H3B 4G7</div></div>
                <div><Label>Connect</Label><div style={{ display: "flex", gap: 12, marginTop: 8 }}>{["LinkedIn", "Facebook", "YouTube"].map((s, i) => (<span key={i} style={{ fontFamily: f.b, fontSize: 14, fontWeight: 600, color: B.blue, padding: "8px 16px", background: `${B.blue}08`, borderRadius: 8, cursor: "pointer" }}>{s}</span>))}</div></div>
              </div>
            </div>
          </FadeIn>
        </Wrap>
      </section>
      <Footer />
    </div>
  );
}
